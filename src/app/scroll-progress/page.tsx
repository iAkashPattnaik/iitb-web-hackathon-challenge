"use client";

import { useEffect, useState, useMemo } from "react";

export default function ScrollProgressPage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [previousDigits, setPreviousDigits] = useState([0, 0, 0]);

  // Convert progress to 3-digit format (000-100)
  const progressValue = Math.round(scrollProgress);
  const digits = useMemo(() => [
    Math.floor(progressValue / 100),
    Math.floor((progressValue % 100) / 10),
    progressValue % 10,
  ], [progressValue]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(
        Math.max((scrollTop / docHeight) * 100, 0),
        100
      );
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    // Only update if digits actually changed to prevent infinite loop
    if (JSON.stringify(digits) !== JSON.stringify(previousDigits)) {
      setPreviousDigits([...digits]);
    }
  }, [digits, previousDigits]);

  return (
    <div className="min-h-[500vh] bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-700">
      {/* Fixed Progress Bar */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-2xl border border-slate-200 dark:border-slate-700">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Scroll Progress
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Keep scrolling to see the magic happen
            </p>
          </div>

          {/* Progress Bar Container */}
          <div className="w-80 h-4 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${scrollProgress}%` }}
            />
          </div>

          {/* Progress Text */}
          <div className="text-center mt-4">
            <span className="text-3xl font-bold text-slate-900 dark:text-slate-100">
              {progressValue}%
            </span>
          </div>
        </div>
      </div>

      {/* Animated Counter in Bottom Left */}
      <div className="fixed bottom-8 left-8 z-50">
        <div className="bg-white dark:bg-slate-800 rounded-xl p-4 shadow-xl border border-slate-200 dark:border-slate-700">
          <div className="text-xs text-slate-500 dark:text-slate-400 mb-2 text-center">
            SCROLL PROGRESS
          </div>
          <div className="flex items-center space-x-1">
            {digits.map((digit, index) => (
              <ScrollingDigit
                key={index}
                digit={digit}
                previousDigit={previousDigits[index]}
              />
            ))}
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100 ml-1">
              %
            </span>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-32">
        </div>
      </div>
    </div>
  );
}

// Scrolling Digit Component with vertical slide animation
function ScrollingDigit({
  digit,
  previousDigit,
}: {
  digit: number;
  previousDigit: number;
}) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (digit !== previousDigit) {
      setIsAnimating(true);

      // Reset animation state after animation completes
      const timer = setTimeout(() => {
        setIsAnimating(false);
      }, 400);

      return () => clearTimeout(timer);
    }
  }, [digit, previousDigit]);

  return (
    <div className="relative w-8 h-10 overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
      <div
        className={`transition-transform duration-400 ease-out ${
          isAnimating ? "-translate-y-10" : "translate-y-0"
        }`}
      >
        {/* Current digit */}
        <div className="w-8 h-10 flex items-center justify-center text-xl font-bold text-white">
          {digit}
        </div>
        
        {/* Next digit (slides up from bottom) */}
        <div className="w-8 h-10 flex items-center justify-center text-xl font-bold text-white">
          {digit}
        </div>
      </div>
      
      {/* Previous digit (slides out to top) */}
      {isAnimating && (
        <div 
          className="absolute top-0 left-0 w-8 h-10 flex items-center justify-center text-xl font-bold text-white transition-transform duration-400 ease-out translate-y-0"
          style={{ transform: isAnimating ? "translateY(-100%)" : "translateY(0)" }}
        >
          {previousDigit}
        </div>
      )}
    </div>
  );
}
