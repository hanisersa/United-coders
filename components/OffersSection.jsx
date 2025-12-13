import Offers from "@/components/offers";
import Link from "next/link";

export default function OffersSection() {
  return (
    <section className="py-16 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 flex flex-col items-center gap-6">
          <p className="text-black dark:text-white font-montserrat font-normal text-[16px] leading-[129%] tracking-[0.08em] text-center uppercase">
            STORIES
          </p>
          <h1 className="text-black dark:text-white font-['Bebas_Neue'] text-[48px] font-normal leading-none tracking-normal uppercase">
            Check Our Offers
          </h1>
        </div>
        <Offers />
        <div className="flex justify-center mt-12">
          <Link href="/offers">
            <button 
              className="w-[175px] h-[48px] rounded-[30px] bg-[#EDF3FF] dark:bg-gray-800 hover:bg-[#1E1E1E] dark:hover:bg-white border border-[#1E1E1E] dark:border-white px-6 py-3 flex items-center justify-center gap-[10px] text-[#1E1E1E] dark:text-white hover:text-white dark:hover:text-black font-['Montserrat'] text-[20px] font-bold leading-none tracking-normal text-center transition-colors cursor-pointer"
            >
              Check offers
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
