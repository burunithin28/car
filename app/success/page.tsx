'use client';

import { useEffect } from 'react';

export default function SuccessPage() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = '/mental-wellness/postbooking';
    }, 2000); // 2 seconds delay (UX friendly)

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold text-green-600">
        Booking Confirmed 🎉
      </h1>
      <p className="text-gray-600">
        Redirecting you to your dashboard…
      </p>
    </div>
  );
}
