'use client';

import { useEffect, useState } from 'react';

// Helper function to get the current time string (used for initial render)
const getInitialTimeString = () => {
  if (typeof window === 'undefined') return '';
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return { displayHours, minutes, seconds, ampm };
};

export default function LiveClock() {
  const [isMounted, setIsMounted] = useState(false);
  const [time, setTime] = useState<Date | null>(null);
  const [showColon, setShowColon] = useState(true);

  // Initialize with the same time on server and client
  useEffect(() => {
    setTime(new Date());
    setIsMounted(true);

    // Update time every second
    const timeInterval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Flash colon every 500ms
    const colonInterval = setInterval(() => {
      setShowColon(prev => !prev);
    }, 500);

    return () => {
      clearInterval(timeInterval);
      clearInterval(colonInterval);
    };
  }, []);

  // Don't render anything on the server or during hydration
  if (!isMounted || !time) {
    return (
      <div className="flex items-center justify-center gap-2 bg-white px-6 py-3 rounded-xl shadow-md border-2 border-gray-200">
        <span className="text-sm text-gray-600 font-medium">Current Time:</span>
        <span className="text-2xl font-bold text-gray-900 tabular-nums">
          --:--:--
        </span>
      </div>
    );
  }

  const hours = time.getHours();
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const seconds = time.getSeconds().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;

  return (
    <div className="flex items-center justify-center gap-2 bg-white px-6 py-3 rounded-xl shadow-md border-2 border-gray-200">
      <span className="text-sm text-gray-600 font-medium">Current Time:</span>
      <span className="text-2xl font-bold text-gray-900 tabular-nums">
        {displayHours}
        <span className={`transition-opacity duration-100 ${showColon ? 'opacity-100' : 'opacity-0'}`}>:</span>
        {minutes}
        <span className={`transition-opacity duration-100 ${showColon ? 'opacity-100' : 'opacity-0'}`}>:</span>
        {seconds}
      </span>
      <span className="text-lg font-semibold text-gray-700">{ampm}</span>
    </div>
  );
}