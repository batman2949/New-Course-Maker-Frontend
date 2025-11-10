"use client";

import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";

export default function HomePage() {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(()=>{
      toast.loading("Getting Started..",{duration:2000});
    },1000)
  };

  return (
    <div className="flex flex-col min-h-screen items-center bg-gradient-to-b from-blue-50 to-white font-sans">
      {/* Navbar */}
      <nav className="flex w-full justify-between items-center md:py-4 py-3 px-6 bg-white/70 backdrop-blur-lg shadow-md rounded-2xl">
        <img
          src="https://cdn.pixabay.com/photo/2018/08/04/11/30/draw-3583548_1280.png"
          className="rounded-xl shadow-md size-12 cursor-pointer"
        />

        <Link
          href="/dashboard"
          onClick={handleClick}
          className={`${
            clicked ? "opacity-70 pointer-events-none" : ""
          } bg-blue-600 text-white rounded-xl shadow-lg px-6 py-2 text-lg font-semibold 
          transition-transform duration-200 ease-in-out hover:scale-105 active:scale-95`}
        >
          {clicked ? "Getting Started..." : "Get Started"}
        </Link>
      </nav>

      {/* Main Section */}
      <section className="mt-20 text-center max-w-2xl bg-white/80 backdrop-blur-lg p-10 rounded-3xl shadow-2xl transition-opacity duration-500">
        <h1 className="text-4xl font-extrabold text-blue-700 mb-4 transition-all duration-500">
          AI Course Generator
        </h1>

        <p className="text-2xl font-semibold text-gray-800 mb-3 transition-all duration-500">
          Custom Learning Paths, Powered by AI
        </p>

        <p className="text-gray-600 mb-8 leading-relaxed transition-all duration-500">
          Unlock personalized education with AI-driven course creation. Tailor
          your learning journey to fit your unique goals and pace.
        </p>

        <Link
          href="/dashboard"
          onClick={handleClick}
          className={`${
            clicked ? "opacity-70 pointer-events-none" : ""
          } bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-lg font-bold px-10 py-4 rounded-2xl shadow-xl 
          transition-transform duration-200 ease-in-out hover:scale-110 active:scale-95`}
        >
          {clicked ? "Getting Started..." : "Get Started"}
        </Link>
      </section>
    </div>
  );
}
