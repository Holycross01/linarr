"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface VideoItem {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
}

export default function YouTubeSlideShowClient({ videos }: { videos: VideoItem[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // guard: if no videos, render nothing or a placeholder
  if (!videos || videos.length === 0) {
    return <div className="w-full h-[500px] bg-black flex items-center justify-center text-white">No videos available</div>;
  }

  const prevSlide = () =>
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  const nextSlide = () =>
    setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));

  const prevIndex = (currentIndex - 1 + videos.length) % videos.length;
  const nextIndex = (currentIndex + 1) % videos.length;

  return (
    <div className="relative w-full h-[500px] flex items-center justify-center bg-black overflow-hidden">
      {/* Left preview */}
      {videos[prevIndex] && (
        <div
          onClick={prevSlide}
          className="absolute left-0 top-0 bottom-0 w-1/4 hidden md:flex items-center justify-center opacity-80 scale-90 cursor-pointer hover:opacity-100 transition"
        >
          <img
            src={videos[prevIndex].thumbnail}
            alt={videos[prevIndex].title}
            className="h-full w-full object-cover rounded-lg blur-sm"
          />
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

            {/* Description overlay */}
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
          className="absolute right-0 top-0 bottom-0 w-1/4 hidden md:flex items-center justify-center opacity-80 scale-90 cursor-pointer hover:opacity-100 transition"
        >
          <img
            src={videos[nextIndex].thumbnail}
            alt={videos[nextIndex].title}
            className="h-full w-full object-cover rounded-lg blur-sm"
          />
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

      {/* Slide toggles (pills) */}
      <div className="absolute bottom-2 w-full flex justify-center gap-2 z-20">
        {videos.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-1.5 w-6 rounded-full transition ${
              i === currentIndex ? "bg-white" : "bg-gray-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
