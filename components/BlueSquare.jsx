"use client";
import StoriesTag from "./StoriesTag";
import OurCommunityHeading from "./OurComunity";
import CommunityDescription from "./text";
import CardsContainer from "./CardsContainers";
// components/BlueSquare.tsx
export default function BlueSquare() {
  return (
   <div className="w-[1142px] h-[685px] flex flex-col items-center justify-center mx-auto relative">
  {/* Blue background div - only 644px wide in the middle */}
  <div className="absolute inset-0 w-[644px] h-full bg-[#EDF3FF] dark:bg-[#1a1a1a] rounded-[38px] opacity-100 z-0 mx-auto left-0 right-0"></div>
  
  {/* Content - centered in the full 1142px */}
  <div className="relative z-10 w-full flex flex-col items-center justify-center pt-[33px] pb-[33px]">
    <StoriesTag />
    <OurCommunityHeading />
    <CommunityDescription />
    <CardsContainer />
    
  </div>
</div>
  );
}