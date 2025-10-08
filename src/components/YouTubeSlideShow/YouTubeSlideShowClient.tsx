"use client";

import React, { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import dynamic from "next/dynamic";

const TypeAnimation = dynamic(
  () => import("react-type-animation").then((mod) => mod.TypeAnimation),
  { ssr: false }
);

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
  const SLIDE_DURATION = 10000; // 10s per slide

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
      setProgress(0);

      progressRef.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) return 100;
          return prev + 100 / (SLIDE_DURATION / 100);
        });
      }, 100);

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
  className="relative w-full min-h-[380px] flex flex-col items-center justify-center overflow-hidden py-8 px-6"
  style={{
    backgroundImage: `url(${videos[currentIndex]?.thumbnail})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
  onMouseEnter={() => setIsHovered(true)}
  onMouseLeave={() => setIsHovered(false)}
>
  {/* Full frosted backdrop */}
  <div className="absolute inset-0 bg-black/40 backdrop-blur-2xl"></div>

  {/* Inner glassy frame */}
  <div className="relative z-10 w-full max-w-7xl flex flex-col items-center space-y-5 p-4 md:p-8">
    {/* Video grid */}
    <div className="relative grid grid-cols-1 md:grid-cols-3 gap-5 w-full">
      {/* Left preview */}
      {videos[prevIndex] && (
        <div
          onClick={prevSlide}
          className="hidden md:block cursor-pointer group transition-transform duration-300 hover:scale-105 overflow-hidden h-[280px]"
        >
          <img
            src={videos[prevIndex].thumbnail}
            alt={videos[prevIndex].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition"></div>
        </div>
      )}

      {/* Main video (rectangular, taller, play button unobstructed) */}
      {videos[currentIndex] && (
        <div className="relative w-full h-[280px] overflow-hidden shadow-2xl border border-white/10">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube.com/embed/${videos[currentIndex].id}?rel=0&autoplay=0`}
            title={videos[currentIndex].title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>

          {/* Shifted overlay info bar slightly lower */}
          <div className="absolute bottom-[-4px] left-0 right-0 bg-black/60 backdrop-blur-md px-3 py-4 space-y-2 pointer-events-auto">
            <h3 className="text-white text-sm md:text-base font-semibold leading-snug">
              {videos[currentIndex].title}
            </h3>
            <p className="text-gray-300 text-xs md:text-sm line-clamp-1">
              {videos[currentIndex].description}
            </p>

            {/* Slide toggles */}
            <div className="flex justify-center gap-2 pt-1">
              {videos.map((_, i) => (
                <div
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`relative h-1 w-8 bg-gray-500/60 rounded-full overflow-hidden cursor-pointer transition-all duration-300 ${
                    i === currentIndex ? "scale-110" : "opacity-60"
                  }`}
                >
                  <div
                    className="absolute left-0 top-0 h-full bg-white transition-all duration-200"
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
        </div>
      )}

      {/* Right preview */}
      {videos[nextIndex] && (
        <div
          onClick={nextSlide}
          className="hidden md:block cursor-pointer group transition-transform duration-300 hover:scale-105 overflow-hidden h-[280px]"
        >
          <img
            src={videos[nextIndex].thumbnail}
            alt={videos[nextIndex].title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition"></div>
        </div>
      )}
    </div>

    {/* Typewriter text BELOW the video frame */}
    <div className="text-center mt-4 pointer-events-none">
      <TypeAnimation
        sequence={[
          "Africa’s 3D Animation Giant",
          2000,
          "Authentic African Storytelling",
          2000,
          "World-Class Creativity",
          2000,
        ]}
        wrapper="span"
        speed={50}
        repeat={Infinity}
        className="text-white font-semibold text-sm md:text-base drop-shadow-lg"
      />
    </div>
  </div>

  {/* Navigation arrows */}
  <button
    onClick={prevSlide}
    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 p-3 rounded-full text-white z-20 cursor-pointer hover:bg-black/80 transition"
  >
    <ChevronLeft size={22} />
  </button>
  <button
    onClick={nextSlide}
    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 p-3 rounded-full text-white z-20 cursor-pointer hover:bg-black/80 transition"
  >
    <ChevronRight size={22} />
  </button>
</div>



  );
}
