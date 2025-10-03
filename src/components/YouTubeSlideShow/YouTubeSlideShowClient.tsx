"use client";

import React, { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
}

export default function YouTubeSlideShowClient() {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [progress, setProgress] = useState(0);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<NodeJS.Timeout | null>(null);
  const SLIDE_DURATION = 10000; // 5s per slide

  // Fetch playlist
  useEffect(() => {
    async function fetchPlaylist() {
      try {
        const playlistId = "PL1Vp4zNVZRKxAva1v8r6uw6qPtWeOqc8q";
        const apiKey = process.env.NEXT_PUBLIC_LINAR_YOUTUBE;

        const res = await fetch(
          `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=${playlistId}&key=${apiKey}`
        );
        const data = await res.json();

        if (!data.items) {
          console.error("No items in playlist", data);
          return;
        }

        const items: VideoItem[] = data.items.map((item: any) => ({
          id: item.snippet?.resourceId?.videoId ?? "",
          title: item.snippet?.title ?? "",
          description: item.snippet?.description ?? "",
          thumbnail:
            item.snippet?.thumbnails?.maxres?.url ||
            item.snippet?.thumbnails?.high?.url ||
            item.snippet?.thumbnails?.default?.url ||
            "",
        }));

        setVideos(items.filter((v) => v.id));
      } catch (err) {
        console.error("Error fetching playlist:", err);
      }
    }

    fetchPlaylist();
  }, []);

  // Auto slide + progress bar
  useEffect(() => {
    if (!isHovered && videos.length > 0) {
      // Reset progress
      setProgress(0);

      // Progress update every 100ms
      progressRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) return 100;
          return prev + 100 / (SLIDE_DURATION / 100);
        });
      }, 100);

      // Slide change
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
        setProgress(0);
      }, SLIDE_DURATION);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [isHovered, videos.length, currentIndex]);

  if (videos.length === 0) {
    return (
      <div className="w-full h-[500px] bg-black flex items-center justify-center text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-t-transparent border-white"></div>
      </div>
    );
  }

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  const nextSlide = () =>
    setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));

  const prevIndex = (currentIndex - 1 + videos.length) % videos.length;
  const nextIndex = (currentIndex + 1) % videos.length;

  return (
    <div
      className="relative w-full h-[500px] flex items-center justify-center bg-black overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Left preview */}
      {videos[prevIndex] && (
        <div
          onClick={prevSlide}
          className="absolute left-0 top-0 bottom-0 w-1/4 hidden md:flex items-center justify-center cursor-pointer group transition"
        >
          <img
            src={videos[prevIndex].thumbnail}
            alt={videos[prevIndex].title}
            className="h-full w-full object-cover rounded-lg"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 rounded-lg transition"></div>
        </div>
      )}

      {/* Main video */}
      <div className="w-full md:w-2/4 relative z-10">
        {videos[currentIndex] && (
          <>
            <iframe
              className="w-full h-[500px] rounded-lg"
              src={`https://www.youtube.com/embed/${videos[currentIndex].id}?rel=0&autoplay=0`}
              title={videos[currentIndex].title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>

            <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm px-6 py-4">
              <h3 className="text-white text-lg font-bold leading-snug">
                {videos[currentIndex].title}
              </h3>
              <p className="text-gray-300 text-sm mt-1 line-clamp-2">
                {videos[currentIndex].description}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Right preview */}
      {videos[nextIndex] && (
        <div
          onClick={nextSlide}
          className="absolute right-0 top-0 bottom-0 w-1/4 hidden md:flex items-center justify-center cursor-pointer group transition"
        >
          <img
            src={videos[nextIndex].thumbnail}
            alt={videos[nextIndex].title}
            className="h-full w-full object-cover rounded-lg"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 rounded-lg transition"></div>
        </div>
      )}

      {/* Navigation arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 p-2 rounded-full text-white z-20 cursor-pointer"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 p-2 rounded-full text-white z-20 cursor-pointer"
      >
        <ChevronRight size={24} />
      </button>

      {/* Slide toggles with progress */}
      <div className="absolute bottom-2 w-full flex justify-center gap-2 z-20">
        {videos.map((_, i) => (
          <div
            key={i}
            onClick={() => setCurrentIndex(i)}
            className="relative h-1.5 w-10 bg-gray-500 rounded-full overflow-hidden cursor-pointer"
          >
            <div
              className={`absolute left-0 top-0 h-full bg-white transition-all duration-100`}
              style={{
                width:
                  i < currentIndex
                    ? "100%"
                    : i === currentIndex
                    ? `${progress}%`
                    : "0%",
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
