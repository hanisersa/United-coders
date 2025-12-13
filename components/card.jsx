// ============================================
// app/TestimonialCards/TestimonialCards.jsx
// ============================================
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Women from '../app/Frames/Women.jpg';

// --------------------------------------------
// Styles data
// --------------------------------------------
const cardColors = [
  'bg-black',
  'bg-indigo-400',
  'bg-gray-50 dark:bg-gray-800',
  'bg-indigo-100 dark:bg-indigo-900',
  'bg-gray-50 dark:bg-gray-800',
  'bg-lime-300 dark:bg-lime-700',
];

const textColors = [
  'text-white',
  'text-white',
  'text-black dark:text-white',
  'text-blue-600 dark:text-blue-300',
  'text-black dark:text-white',
  'text-black dark:text-white',
];

const starColors = [
  'text-indigo-400',
  'text-white',
  'text-indigo-400',
  'text-indigo-400',
  'text-indigo-400',
  'text-black dark:text-yellow-400',
];

// --------------------------------------------
// Cards
// --------------------------------------------
const cardsData = [
  { id: 1, rating: 5 },
  { id: 2, rating: 5 },
  { id: 3, rating: 5 },
  { id: 4, rating: 5 },
  { id: 5, rating: 5 },
  { id: 6, rating: 5 },
];

// --------------------------------------------
// Scatter transform controller
// --------------------------------------------
const getScatterTransform = (id, isHovered) => {
  const index = id - 1;

  // INITIAL scatter (DO NOT CHANGE)
  const INITIAL = [
    { x: -470, y: -250, r: -18 },
    { x: -215, y: -280, r: 2 },
    { x: 10,  y: -230, r: -5 },
    { x: -400, y: -80, r: 7 },
    { x: -235, y: -70, r: -6 },
    { x: 30,  y: -110, r: 16 },
  ];

  // HOVER scatter (CHANGE THESE VALUES)
  const HOVER = [
    { x: -530, y: -300, r: 0 },
    { x: -175,  y: -300, r: 0 },
    { x: 180,  y: -300, r: 0 },
    { x: -530, y: -35,   r: 0 },
    { x: -175,  y: -35,   r: 0 },
    { x: 180,  y: -35,   r: 0 },
  ];

  const pos = isHovered ? HOVER[index] : INITIAL[index];

  return `
    translate(
      calc(-50% + ${pos.x}px + 50vw),
      calc(-50% + ${pos.y}px + 50vh)
    )
    rotate(${pos.r}deg)
    scale(0.9)
  `;
};

export default function Card() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="min-h-screen bg-white dark:bg-black py-20 flex justify-center items-center">
      {/* CONTAINER (hover here) */}
      <div
        className="relative w-full max-w-6xl h-screen"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {cardsData.map((card, index) => (
          <div
            key={card.id}
            className="absolute transition-transform duration-700 ease-in-out"
            style={{
              transform: getScatterTransform(card.id, isHovered),
              left: 0,
              top: 0,
              zIndex: index,
            }}
          >
            {/* CARD */}
            <div
              className={`w-95 rounded-3xl p-8 shadow-lg cursor-pointer
              ${cardColors[index]} ${textColors[index]}`}
            >
              {/* Stars */}
              <div className="flex">
                {[...Array(card.rating)].map((_, i) => (
                  <span key={i} className={`text-5xl ${starColors[index]}`}>
                    ★
                  </span>
                ))}
              </div>

              {/* Text */}
              <p className="font-light tracking-wide rounded-lg font-montserrat my-4">
                Lorem ipsum dolor sit amet consectetur. Vitae sem elementum donec augue in rhoncus.
              </p>

              {/* Separator line (half-width, dynamic color) */}
              <div
                className={`border-b mb-4 w-1/2 mx-0 ${
                  textColors[index].includes('text-white')
                    ? 'border-white'
                    : 'border-black dark:border-white'
                }`}
              />

              {/* Author */}
              <div className="flex items-center gap-2">
                <Image
                  src={Women}
                  alt="MAYA"
                  width={35}
                  height={35}
                  className="rounded-full"
                  style={{ 
                    border: 'none',
                    outline: 'none',
                    boxShadow: 'none'
                  }}
                />
                <p className="font-light tracking-wide rounded-lg font-montserrat my-4">
                  MAYA, FRANCE
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
