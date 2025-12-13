'use client';

import Offers from "@/components/offers";
import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 flex flex-col items-center gap-6">
            <p className="text-black font-['Montserrat'] text-[16px] font-normal leading-[129%] tracking-[0.08em] uppercase">STORIES</p>
            <h1 className="text-black font-['Bebas_Neue'] text-[48px] font-normal leading-none tracking-normal uppercase">Check Our Offers</h1>
          </div>
          <Offers />
          <div className="flex justify-center mt-12">
            <button 
              className="w-[175px] h-[48px] rounded-[30px] bg-[#EDF3FF] hover:bg-[#1E1E1E] border border-[#1E1E1E] px-6 py-3 flex items-center justify-center gap-[10px] text-[#1E1E1E] hover:text-white font-['Montserrat'] text-[20px] font-bold leading-none tracking-normal text-center transition-colors cursor-pointer"
            >
              Check offers
            </button>
          </div>
        </div>
      </section>
    </main>

  );
}
