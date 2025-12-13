"use client";
import Image from 'next/image';
import Heading from './Heading';
import FanCards from './FanCards';


// components/SectionContainer.tsx
export default function SectionContainer() {
    
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center mt-[60px] mb-[60px]">
            <FanCards  />
        </div>
       
    </section>
  );
}