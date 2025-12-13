"use client";

import { useState } from 'react';
import DestinationCard from './OneCard';
import NavButtons from './ArrowsButtons';

const CardsContainer = () => {
  const cardsData = [
    { imageSrc: '/bd0c31d224c65d5f3c889169b0a9bd7eabe3f04c.jpg', title: 'Maya, France', views: '18K' },
    { imageSrc: '/ed4402a5ec077af30224ec3d8551e6907586871e.jpg', title: 'Maya, France', views: '18K' },
    { imageSrc: '/c37ac0babc9d1763bf8e78f4d2978bfb35a5e86b.jpg', title: 'Maya, France', views: '18K' },
    { imageSrc: '/60e0e1df604b27c9c6e655e4c50bd91ca2cbceb7.jpg', title: 'Maya, France', views: '18K' },
    { imageSrc: '/c775ba72c52cb641933982bcf6c36dc2233d5f35.jpg', title: 'Maya, France', views: '18K' },
    { imageSrc: '/bd0c31d224c65d5f3c889169b0a9bd7eabe3f04c.jpg', title: 'Maya, France', views: '18K' },
  ];

  const [currentIndex, setCurrentIndex] = useState(2);

  const onPrev = () => {
    setCurrentIndex((prev) => (prev > 2 ? prev - 1 : 2));
  };

  const onNext = () => {
    setCurrentIndex((prev) => (prev < cardsData.length - 3 ? prev + 1 : prev));
  };

  return (
    <div className="flex flex-col items-center justify-center w-full mb-[20px]">
      
      {/* Container */}
      <div className="relative h-[360px] w-full max-w-[1142px] flex items-center justify-center" style={{ perspective: '1000px' }}>
        {cardsData.map((card, index) => {
          const offset = index - currentIndex;
          const absOffset = Math.abs(offset);

          // Only show center + 2 on each side
          if (absOffset > 2) return null;

          let scale = 1;
          let translateX = 0;
          let blur = 0;
          let opacity = 1;
          let zIndex = 50;
          let translateY = 25;

          if (offset === 0) {
            // --- CENTER CARD ---
            scale = 1;
            translateX = 0;
            blur = 0;
            opacity = 1;
            zIndex = 50;
          } else if (absOffset === 1) {
            // --- IMMEDIATE NEIGHBORS ---
            scale = 0.85; 
            // Increased spacing (was 180)
            translateX = offset * 240; 
            // Less blur (was 4)
            blur = 2; 
            
            zIndex = 40;
          } else if (absOffset === 2) {
             // --- FAR NEIGHBORS ---
            scale = 0.75; 
            // Increased spacing (was 150 multiplier)
            translateX = offset * 220; 
            // Less blur (was 8)
            blur = 4; 
           
            zIndex = 30;
          }

          return (
            <div
              key={index}
              
              className={`
                absolute top-0 bottom-0 my-auto
                w-[211px] h-[318px]
                transition-all duration-500 ease-out
                cursor-pointer
              `}
              style={{
                zIndex: zIndex,
                opacity: opacity,
                filter: `blur(${blur}px)`, 
                transform: `translateX(${translateX}px) scale(${scale})`,
              }}
            >
              <DestinationCard
                imageSrc={card.imageSrc}
                title={card.title}
                views={card.views}
              />
            </div>
          );
        })}
      </div>

      <NavButtons onPrev={onNext} onNext={onPrev} />
    </div>
  );
};

export default CardsContainer;