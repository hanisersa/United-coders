'use client';

import Nav from "@/components/navbar2";
import SearchBar from '@/components/SearchBar';
import Offer from '@/components/OfferCard';
import Dest from '@/components/DestinationCard';

export default function OffersPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-black pt-24 transition-colors">
      <Nav/>
      <SearchBar />
      <Offer/>
      <Dest/>
    </main>
  );
}
