"use client";
import { useState } from "react";

export default function FanCards() {
    const images = [
        { 
            src: '/im1.jpg',
            title:'WEAVE STUDIOS - KAI TAK',
            quote:"A real sense of community, nurtured",
            body:"Really appreciate the help and support from the staff during these tough times. Shoutout to Katie for helping me always, even when I was out of the country. And always available when needed." 
        },
        { 
            src: '/im2.jpg',
            title:'GREAT BARRIER REEF, AUSTRALIA',
            quote:"A real sense of community, nurtured",
            body:"Really appreciate the help and support from the staff during these tough times. Shoutout to Katie for helping me always, even when I was out of the country. And always available when needed." 
        },
        { 
            src: '/im3.jpg', 
            title: 'PLITVICE LAKES, CROATIA',
            quote:"A real sense of community, nurtured",
            body:"Really appreciate the help and support from the staff during these tough times. Shoutout to Katie for helping me always, even when I was out of the country. And always available when needed." 
        },
        { 
            src: '/im4.jpg', 
            title: 'SAHARA DESERT, ALGERIA',
            quote:"A real sense of community, nurtured",
            body:"Really appreciate the help and support from the staff during these tough times. Shoutout to Katie for helping me always, even when I was out of the country. And always available when needed." 
        },
        { 
            src: '/im5.jpg', 
            title: 'MILFORD SOUND, NEW ZEALAND',
            quote:"A real sense of community, nurtured",
            body:"Really appreciate the help and support from the staff during these tough times. Shoutout to Katie for helping me always, even when I was out of the country. And always available when needed." 
        },
    ];
    
    const [selectedIndex, setSelectedIndex] = useState(2);

    const baseAngles = [-55, -27, 0, 27, 55];

    const handleCardClick = (index) => {
        setSelectedIndex(index);
    };

    const handleNext = () => {
        setSelectedIndex(prev => prev < images.length - 1 ? prev + 1 : 0);
    };

    const handlePrev = () => {
        setSelectedIndex(prev => prev > 0 ? prev - 1 : images.length - 1);
    };

    return (
        <div className="relative w-full min-h-[900px] flex flex-col items-center justify-center py-10 bg-gray-50 dark:bg-black">
            {/* Title */}
            <div className="mb-20">
                <h1 className="font-bebas text-[48px] font-semibold leading-[96%] tracking-[0.08em] text-center text-black dark:text-white">
                    TOP DESTINATIONS
                    <div className="w-40 h-[3px] bg-black dark:bg-white mx-auto mt-2"></div>
                </h1>
            </div>

            {/* Circular card arrangement */}
            <div className="relative w-full h-[450px] flex items-center justify-center mb-[-150px] transition-all duration-700">
                {images.map((image, index) => {
                    const offset = index - selectedIndex;
                    const angle = baseAngles[2] + (offset * 28);
                    const radius = 480;
                    const x = Math.sin((angle * Math.PI) / 180) * radius;
                    const y = -Math.cos((angle * Math.PI) / 180) * radius * 0.4 + 80;
                    const rotation = angle * 1.3;
                    const scale = index === selectedIndex ? 1.05 : 0.88;
                    const zIndex = index === selectedIndex ? 50 : 10 - Math.abs(offset);

                    return (
                        <div
                            key={index}
                            className="absolute w-[220px] h-[280px] cursor-pointer transition-all duration-700 ease-out"
                            style={{
                                transform: `translate(${x}px, ${y}px) rotate(${rotation}deg) scale(${scale})`,
                                zIndex: zIndex,
                            }}
                            onClick={() => handleCardClick(index)}
                        >
                            <div className="w-full h-full rounded-[30px] overflow-hidden shadow-2xl">
                                <img
                                    src={image.src}
                                    alt={image.title}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Large image with overlay */}
            <div 
                className="relative w-[1400px] h-[600px] shadow-2xl z-[100]" 
                style={{ borderRadius: '28px', overflow: 'hidden' }}
            >
                {images.map((image, index) => (
                    <img 
                        key={index}
                        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out"
                        style={{
                            opacity: selectedIndex === index ? 1 : 0,
                            pointerEvents: selectedIndex === index ? 'auto' : 'none'
                        }}
                        src={image.src} 
                        alt={image.title} 
                    />
                ))}
                
                {/* Text overlay card */}
                <div className="absolute bottom-8 left-8 bg-white/95 dark:bg-black/95 backdrop-blur-sm rounded-[24px] p-10 max-w-[700px] shadow-xl">
                    <h2 className="font-bebas text-[40px] font-semibold leading-[100%] tracking-[0em] uppercase text-black dark:text-white">
                        {images[selectedIndex].title}
                    </h2>
                    <p className="text-[20px] font-bold mb-4 text-gray-900 dark:text-gray-100">
                        "{images[selectedIndex].quote}"
                    </p>
                    <p className="text-[15px] text-gray-700 dark:text-gray-300 leading-relaxed">
                        {images[selectedIndex].body}
                    </p>
                </div>
            </div>
        </div>
    );
}