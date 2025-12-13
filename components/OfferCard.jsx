'use client'

import Image from 'next/image'

export default function OfferCard() {
  return (
    <div className="max-w-6xl mx-auto my-10 flex gap-10 bg-white dark:bg-black">
      {/* Left side - Info */}
      <div className="flex-1 flex flex-col gap-5">
        {/* Rating */}
        <div className="flex items-center gap-2">
        <Image
                    src="/Star1.svg"
                    alt="Globe icon"
                    width={36}
                    height={36}
                  />
                  
          <span className="text-xl font-semibold text-gray-800 dark:text-gray-200">4.8</span>
        </div>

        {/* Title */}
        <h2 className="text-[80px] font-normal text-[#1E1E1E] dark:text-white m-0 leading-tight tracking-tight" style={{ fontFamily: 'Bebas Neue' }}>
  PLITVICE LAKES, <br />CROATIA
</h2>

        {/* Description */}
        <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed m-0">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. <br /> 
          Ut et massa mi. Lorem ipsum dolor sit amet, consectetur <br />
          adipiscing elit. Ut et massa mi.
        </p>

        {/* Details */}
     <div className="flex flex-col gap-3 w-[400px] h-24">
  <div className="flex items-center gap-2.5 text-[20px] font-medium text-gray-600 dark:text-gray-400 leading-[100%]" style={{ fontFamily: 'Montserrat', fontWeight: 500, letterSpacing: '0%' }}>
    <span className="text-lg">  <Image
                            src="/clock.svg"
                            alt="Globe icon"
                            width={24}
                            height={24}
                            className="dark:invert"
                          /></span>
    <span>3 Days / 2 Nights</span>
  </div>
  <div className="flex items-center gap-2.5 text-[20px] font-medium text-gray-600 dark:text-gray-400 leading-[100%]" style={{ fontFamily: 'Montserrat', fontWeight: 500, letterSpacing: '0%' }}>
    <span className="text-lg"> <Image
                            src="/location.svg"
                            alt="Globe icon"
                            width={24}
                            height={24}
                            className="dark:invert"></Image></span>
    <span> Plitvice Lakes National roatia </span>
  </div>
  <div className="flex items-center gap-2.5 text-[20px] font-medium text-gray-600 dark:text-gray-400 leading-[100%]" style={{ fontFamily: 'Montserrat', fontWeight: 500, letterSpacing: '0%' }}>
    <span className="text-lg"> <Image
                            src="/location.svg"
                            alt="Globe icon"
                            width={24}
                            height={24}
                            className="dark:invert"></Image></span>
    <span>Breakfast included</span>
  </div>
</div>

        {/* Booking section */}
     <div className="flex items-center justify-between mt-2.5">
  <button className="pt-3 pr-6 pb-3 pl-6 bg-[#1E1E1E] dark:bg-white text-white dark:text-black border-none rounded-[40px] text-base font-semibold cursor-pointer transition-all hover:bg-gray-700 dark:hover:bg-gray-200 hover:-translate-y-0.5">
    Book Now
  </button>

          <span className="text-4xl font-bold text-indigo-500 dark:text-indigo-400">$255.99</span>
        </div>
      </div>

      {/* Right side - Image */}
      <div className="w-96 h-96 rounded-xl overflow-hidden">
        <Image
          src="/Rectangle48.png"
          alt="Plitvice Lakes, Croatia"
          width={450}
          height={400}
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  )
}