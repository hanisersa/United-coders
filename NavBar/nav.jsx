'use client';

import Link from 'next/link';
import Image from 'next/image';
import GLOBE from '../Frames/GLOBEXP.png';
import Vec from '../Frames/Vector.png';

export default function Navbar() {
  return (
    <>
      <div className="fixed top-0 right-0 w-1/2 h-16 backdrop-blur-sm pointer-events-none z-40"></div>
      <nav className=" top-0 w-full z-50 relative">
        <div className="px-8 lg:px-16 py-6 relative z-10">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <Link href="/" className="flex items-center gap-3 group">
            <Image 
              src={Vec} 
              alt="Vector" 
              className="object-cover object-center" 
              priority 
              sizes="100vw" 
            />
            <Image 
              src={GLOBE} 
              alt="GLOBEXP" 
              className="object-cover object-center" 
              priority 
              sizes="100vw" 
            />
          </Link>

          <div className="hidden md:flex gap-8 lg:gap-12 items-center">
            <Link 
              href="#home" 
              className="text-white font-black text-base tracking-widest hover:text-cyan-400 transition duration-300 relative group font-montserrat"
            >
              HOME
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link 
              href="#holidays" 
              className=" text-base text-white font-extralight tracking-widest  hover:text-cyan-400 transition duration-300 relative group font-montserrat"
            >
              HOLIDAYS
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link 
              href="#packages" 
              className=" text-base text-white font-extralight tracking-widest hover:text-cyan-400 transition duration-300 relative group font-montserrat"
            >
              OUR PACKAGES
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link 
              href="#contacts" 
              className=" text-base text-white font-extralight tracking-widest hover:text-cyan-400 transition duration-300 relative group font-montserrat"
            >
              CONTACTS
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          <button className="text-white text-2xl hover:text-cyan-400 transition duration-300 hover:scale-110">
            🌙
          </button>

          <button className="md:hidden text-white text-2xl hover:text-cyan-400 transition duration-300">
            ☰
          </button>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-px from-transparent via-cyan-400/30 to-transparent"></div>
      </div>
      <div className="fixed top-32 right-0 w-1/2 h-32 backdrop-blur-sm pointer-events-none z-40"></div>
      </nav>
    </>
  );
}