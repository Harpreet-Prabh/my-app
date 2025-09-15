"use client";

import { useState } from "react";

export default function Home() {
  const [counter, setCounter] = useState(0);
  function handleIncrement() {
    setCounter(counter + 1);
  }
  function handleDecrement() {
    setCounter(counter - 1);
  }
  function reset() {
    setCounter(0);
  }
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-6">
      {/* Hero Section */}
      <h1 className="text-4xl md:text-6xl font-bold text-blue-600 mb-4 text-center">
        Welcome to My Website
      </h1>
      <p className="text-lg md:text-xl text-gray-600 text-center max-w-2xl mb-8">
        This is a simple homepage built with Next.js and Tailwind CSS. Explore
        the pages using the navigation above.
      </p>

      {/* Call to Action */}
      <div className="space-x-4">
        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
          Get Started
        </button>
        <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition">
          Learn More
        </button>
      </div>
    </div>
  );
}
