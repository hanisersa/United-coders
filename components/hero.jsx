'use client';

import { useState, useEffect } from 'react';
import Image from "next/image";

const phrases = [
  "DREAM GETWAY",
  "PERFECT WEEKEND",
  "MOMENT TO WANDER",
  "NEXT ESCAPE",
  "HIDDEN GEM"
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen min-h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/Frames/bg-hero.jpg"
          alt="Hero Background"
          fill
          className="object-cover"
          priority
        />
      </div>



      {/* Right Side - Opacity Overlay */}
      <div className="absolute right-0 top-0 w-1/2 h-8 bg-white/10 backdrop-blur-[8px] z-0"></div>
      <div className="absolute right-0 top-24 w-1/2 h-full bg-white/10 backdrop-blur-[8px] z-0"></div>

      {/* Center Vertical Text Overlay */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Layer 1: Right Side - Text with background image clipped */}
        <div className="absolute inset-0 flex flex-col items-center justify-start pt-24 md:pt-32 leading-none select-none">
          <div className="flex flex-col items-start translate-x-[21px] md:translate-x-[69px]">
            <span className="font-['Bebas_Neue'] text-[60px] md:text-[100px] tracking-[0.2em] bg-[url('/Frames/bg-hero.jpg')] bg-cover bg-center [-webkit-background-clip:text] [background-clip:text] text-transparent">GLOB</span>
            <span className="font-['Bebas_Neue'] text-[60px] md:text-[100px] tracking-[0.2em] mt-2 md:mt-4 bg-[url('/Frames/bg-hero.jpg')] bg-cover bg-center [-webkit-background-clip:text] [background-clip:text] text-transparent">EXP</span>
          </div>
        </div>

        {/* Layer 2: Left Side (White) - Clipped to left half */}
        <div className="absolute inset-0 flex flex-col items-center justify-start pt-24 md:pt-32 leading-none select-none" style={{ clipPath: 'polygon(0 0, 50% 0, 50% 100%, 0 100%)' }}>
          <div className="flex flex-col items-start translate-x-[21px] md:translate-x-[69px]">
            <span className="font-['Bebas_Neue'] text-[60px] md:text-[100px] tracking-[0.2em] text-white">GLOB</span>
            <span className="font-['Bebas_Neue'] text-[60px] md:text-[100px] tracking-[0.2em] mt-2 md:mt-4 text-white">EXP</span>
          </div>
        </div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-16 flex items-center mr-70 mt-25">
        <div className="max-w-2xl text-white flex flex-col gap-6">
          
          {/* Subtitle with line */}
          <div className="flex flex-col gap-4">
            <div className="w-12 h-1 bg-white"></div>
            <p className="font-['Montserrat'] text-[18px] font-medium tracking-wide">
              Switzerland Alps
            </p>
          </div>

          {/* Main Title */}
          <h1 className="font-['Bebas_Neue'] text-[80px] md:text-[100px] leading-[0.9] tracking-normal uppercase flex flex-wrap gap-x-4">
            <span>Find Your</span>
            <div className="relative h-[0.9em] w-[9em] overflow-hidden text-white">
              {phrases.map((phrase, i) => {
                let className = "absolute left-0 top-0 w-full transition-all duration-500 ease-in-out";
                if (i === index) {
                  className += " translate-y-0 opacity-100";
                } else if (i === (index - 1 + phrases.length) % phrases.length) {
                  className += " -translate-y-full opacity-0";
                } else {
                  className += " translate-y-full opacity-0 transition-none";
                }
                
                return (
                  <span key={i} className={className}>
                    {phrase}
                  </span>
                );
              })}
            </div>
          </h1>
          
          {/* Description */}
          <p className="font-['Montserrat'] text-[16px] font-medium leading-relaxed max-w-lg text-white line-clamp-2">
            Lorem ipsum dolor sit amet consectetur. Sed vitae amet massa sit rhoncus. Vitae viverra amet ornare ullamcorper tellus
          </p>

          {/* CTA Button */}
          <button className="w-fit mt-4 group flex items-center gap-3 font-['Inter'] text-[16px] font-medium leading-none tracking-normal text-white hover:text-gray-200 transition-colors">
            <span className="relative pb-1">
              Get Started
              <span className="absolute left-0 -bottom-3 w-full h-[1px] bg-white transition-all duration-300 group-hover:w-0"></span>
            </span>
            <div className="flex items-center justify-center">
              <div className="w-1.5 h-1.5 bg-white rounded-full transition-all duration-300 ease-in-out group-hover:w-10 group-hover:h-10 flex items-center justify-center">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  strokeWidth={2} 
                  stroke="currentColor" 
                  className="w-5 h-5 text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </div>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}