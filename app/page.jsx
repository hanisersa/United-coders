'use client';

import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import OffersSection from "@/components/OffersSection";
import Header from '@/components/header';
import TestimonialCards from '@/components/card';
import SectionContainer from '@/components/Section2Container';
import Cards from '@/components/Section3Container';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-black">
      <Navbar />
      <Hero />
      <SectionContainer />
      <Cards />
      <OffersSection />  
      <Header />
      <TestimonialCards />
    </main>
  );
}
