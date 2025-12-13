'use client';

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const topBarItems = [
    "Private Tours",
    "Group Tours",
    "Cultural Experiences",
    "Accommodation Booking",
    "Airport Transfers",
    "Travel Insurance",
    "Local Tour Guides",
    "Custom Itineraries",
  ];

  return (
    <footer className="w-full font-['Montserrat'] dark:bg-black dark:text-white transition-colors">
      {/* Top Bar */}
      <div className="w-full bg-[#F0F6FA] dark:bg-[#0a0a0a] py-3 overflow-hidden font-['Playfair_Display']">
        <div className="flex w-max animate-scroll">
          {/* First copy */}
          <div className="flex items-center gap-8 text-[16px] leading-[24px] tracking-normal font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap px-4">
            {topBarItems.map((item, index) => (
              <span key={index} className="flex items-center gap-8">
                {item} <span className="text-black dark:text-white">•</span>
              </span>
            ))}
          </div>
          {/* Second copy for seamless loop */}
          <div className="flex items-center gap-8 text-[16px] leading-[24px] tracking-normal font-semibold text-gray-700 dark:text-gray-300 whitespace-nowrap px-4">
            {topBarItems.map((item, index) => (
              <span key={`dup-${index}`} className="flex items-center gap-8">
                {item} <span className="text-black dark:text-white">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col lg:flex-row justify-between gap-10 lg:gap-20">
        {/* Left Side: Logo & Info */}
        <div className="flex flex-col gap-6 max-w-sm">
          <div className="flex items-center gap-2">
            <div className="relative w-8 h-8">
              <Image
                src="/log.svg"
                alt="Logo Icon"
                fill
                className="object-contain dark:brightness-0 dark:invert"
              />
            </div>
            <div className="relative w-[120px] h-[30px]">
              <Image
                src="/globexp.svg"
                alt="GLOBEXP"
                fill
                className="object-contain object-left dark:brightness-0 dark:invert"
              />
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-[16px] leading-[24px] font-['DM_Sans'] font-normal tracking-normal">
            There are many variations of passages of Lorem <br />
            Ipsum available, but the majority have suffered <br />
            alteration in some form.
          </p>
          <div className="flex flex-col gap-2 mt-2 font-['DM_Sans'] text-[18px] font-medium leading-[22.5px] tracking-normal dark:text-gray-300">
            <p>E. hello@yoursite.com</p>
            <p>P. (00) 238 9836</p>
          </div>
        </div>

        {/* Right Side: Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16 w-full lg:w-auto">
          {/* Column 2: Company */}
          <div className="flex flex-col gap-6">
            <h3 className="text-[18px] font-medium font-['Outfit'] leading-[22.5px] tracking-normal dark:text-white">Company</h3>
            <ul className="flex flex-col gap-4 text-gray-700 dark:text-gray-300 font-['DM_Sans'] font-medium text-[16px] leading-[24px] tracking-normal">
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">About us</Link></li>
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Carrer</Link></li>
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Partner</Link></li>
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="flex flex-col gap-6">
            <h3 className="text-[18px] font-medium font-['Outfit'] leading-[22.5px] tracking-normal dark:text-white">Services</h3>
            <ul className="flex flex-col gap-4 text-gray-700 dark:text-gray-300 font-['DM_Sans'] font-medium text-[16px] leading-[24px] tracking-normal">
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Tour booking</Link></li>
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Visa online</Link></li>
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Travel guide</Link></li>
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Car service</Link></li>
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Sim and card</Link></li>
            </ul>
          </div>

          {/* Column 4: Need help? */}
          <div className="flex flex-col gap-6">
            <h3 className="text-[18px] font-medium font-['Outfit'] leading-[22.5px] tracking-normal dark:text-white">Need help?</h3>
            <ul className="flex flex-col gap-4 text-gray-700 dark:text-gray-300 font-['DM_Sans'] font-medium text-[16px] leading-[24px] tracking-normal">
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">FAQs</Link></li>
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Customer care</Link></li>
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Safety trip</Link></li>
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacy policy</Link></li>
              <li><Link href="#" className="hover:text-black dark:hover:text-white transition-colors">Terms of use</Link></li>
            </ul>
          </div>

          {/* Column 5: Connect */}
          <div className="flex flex-col gap-6">
            <h3 className="text-[18px] font-medium font-['Outfit'] leading-[22.5px] tracking-normal dark:text-white">Connect</h3>
            <div className="relative w-[140px] h-[180px]">
              <Image
                src="/fram.svg"
                alt="Social Links"
                fill
                className="object-contain object-left-top dark:brightness-0 dark:invert"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
            {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 py-8 border-t border-gray-100 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-600 dark:text-gray-400 text-[16px] font-['DM_Sans'] font-normal leading-[24px] tracking-normal">© 2025 BRThemes. All right reserved.</p>
        
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-full text-sm hover:bg-gray-50 dark:hover:bg-[#1a1a1a] transition-colors dark:text-gray-300">
          <span>EN / USD</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
