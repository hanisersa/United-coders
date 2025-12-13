'use client';

import { useState } from 'react';
import Image from "next/image";

export default function TravelCard() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const cards = [
  {
    img: "/offer card images/1.png",
    imghov: "/image with width/1w.png",
    title: "Jamayka",
    rating: 4.5,
    price: 542.2,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    img: "/offer card images/2.png",
    imghov: "/image with width/2w.png",
    title: "Jamayka",
    rating: 4.5,
    price: 542.2,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    img: "/offer card images/3.png",
    title: "Jamayka",
    rating: 4.5,
    price: 542.2,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    img: "/offer card images/4.png",
    title: "Jamayka",
    rating: 4.5,
    price: 542.2,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    img: "/offer card images/5.png",
    title: "Jamayka",
    rating: 4.5,
    price: 542.2,
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
];

  return (
    <section id="offers" className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:gap-6 gap-6">
      {cards.map((card, index) => (
        <div 
          key={index} 
          className={`flex flex-col gap-3 transition-all duration-500 ease-in-out ${hoveredIndex === index ? 'lg:flex-[0_0_340px]' : 'lg:flex-1'}`}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <div className={`relative rounded-3xl overflow-hidden transition-all duration-500 ease-in-out mx-auto w-full ${hoveredIndex === index ? 'h-[240px]' : 'h-80'}`}>
            <Image
              src={card.img}
              alt={card.title}
              fill
              className="object-cover"
            />
          </div>

          <div className="flex items-center justify-between">
            <p className="text-[20px] font-normal text-black dark:text-white font-['Montserrat'] leading-none tracking-normal">{card.title}</p>
            <span className="flex items-center gap-1 text-[20px] font-normal text-black dark:text-white font-['Montserrat'] leading-none tracking-normal">
              ★ {card.rating}
            </span>
          </div>

          <p className="text-[16px] font-semibold text-black dark:text-white font-['Montserrat'] leading-none tracking-normal">{card.price}$</p>

          {hoveredIndex === index && (
            <div className="flex items-center justify-between gap-4 animate-fadeIn">
              <p className="text-[14px] font-semibold text-[#484C4F] dark:text-gray-300 font-['Montserrat'] leading-tight tracking-normal line-clamp-2 flex-1">{card.description}</p>
              <button className="px-8 py-3 bg-black dark:bg-white text-white dark:text-black rounded-full font-semibold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors text-[16px] font-['Montserrat'] shrink-0">
                Book
              </button>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}
