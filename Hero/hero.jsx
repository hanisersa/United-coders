'use client';

import Navbar from "../NavBar/nav";
import Image from 'next/image';
import bgHero from '../Frames/bg-hero.jpg';

export default function hero() {
  return (
    <>
      <section className="w-full h-screen relative overflow-hidden">
        <Image
          src={bgHero}
          alt="Background"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Top Left Blur - Above Navbar */}
        <div className="absolute left-0 top-0 w-1/2 h-32 backdrop-blur-3xl z-10"></div>

        {/* Bottom Left Blur - Below Navbar */}
        <div className="absolute right-0 top-32 w-1/2 h-[calc(100%-128px)] backdrop-blur-3xl z-10"></div>

        <div className="absolute inset-0 mt-10">
          <Navbar />
        </div>
      </section>
    </>
  );
}