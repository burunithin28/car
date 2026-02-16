"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

interface Slide {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  bgColor: string;
}

interface CarouselProps {
  slides?: Slide[];
  onAction?: () => void;
  buttonText?: string;
  redirectTo?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
  className?: string;
}

const defaultSlides: Slide[] = [
  {
    id: 1,
    title: "Your Companion in Care",
    subtitle: "India's Most Trusted Healthcare Platform",
    description:
      "Experience AI-powered emergency response, verified home care, and 24/7 emotional support.",
    image: "/placeholder1.jpg",
    bgColor: "from-blue-500 to-purple-600",
  },
  {
    id: 2,
    title: "Expert Mental Wellness",
    subtitle: "Professional Support When You Need It",
    description:
      "Connect with certified mentors and counselors for personalized guidance.",
    image: "/placeholder2.jpg",
    bgColor: "from-purple-500 to-pink-600",
  },
  {
    id: 3,
    title: "Second Medical Opinion",
    subtitle: "Consult Verified Doctors",
    description:
      "Upload your reports and receive expert medical advice from trusted specialists.",
    image: "/placeholder3.jpg",
    bgColor: "from-green-500 to-teal-600",
  },
];

const Carousel: React.FC<CarouselProps> = ({
  slides = defaultSlides,
  onAction,
  buttonText = "📅 Book Session",
  redirectTo = "/signup",
  autoPlay = true,
  autoPlayInterval = 5000,
  className = "",
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  /* ---------------- AUTO PLAY ---------------- */

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [autoPlay, autoPlayInterval, slides.length]);

  /* ---------------- NAVIGATION ---------------- */

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  /* ---------------- BUTTON ACTION ---------------- */

  const handleClick = () => {
    if (onAction) {
      onAction();
    } else {
      window.location.href = redirectTo;
    }
  };

  /* ---------------- UI ---------------- */

  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      <div className="relative h-[500px] md:h-[600px]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* Background Gradient */}
            <div
              className={`absolute inset-0 bg-gradient-to-r ${slide.bgColor}`}
            />

            {/* Content */}
            <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-12 flex items-center">
              <div className="w-full lg:w-1/2 text-white space-y-6">
                <p className="text-sm md:text-base font-semibold uppercase tracking-wider opacity-90">
                  {slide.subtitle}
                </p>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  {slide.title}
                </h1>

                <p className="text-base md:text-lg opacity-90 max-w-xl">
                  {slide.description}
                </p>

                {/* Dynamic Button */}
                <button
                  onClick={handleClick}
                  className="bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  {buttonText}
                </button>
              </div>

              {/* Right Side Illustration */}
              <div className="hidden lg:block w-1/2">
                <div className="relative w-full h-96 flex items-center justify-center">
                  <div className="w-80 h-80 bg-white/10 rounded-full backdrop-blur-sm flex items-center justify-center">
                    <span className="text-8xl">🏥</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 hover:bg-white/50 backdrop-blur-sm text-white p-3 rounded-full transition-all duration-300"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? "w-12 h-3 bg-white"
                : "w-3 h-3 bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
