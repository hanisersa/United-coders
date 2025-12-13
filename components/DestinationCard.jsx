'use client'

import Image from "next/image"

const destinations = [
  { id: 1, image: "/img1.svg", title: "Elephant Jungle Sanctuary Half-Day Visit with Meal" },
  { id: 2, image: "/img2.svg", title: "Elephant Jungle Sanctuary Half-Day Visit with Meal" },
  { id: 3, image: "/img3.svg", title: "Elephant Jungle Sanctuary Half-Day Visit with Meal" },
  { id: 4, image: "/img4.svg", title: "Elephant Jungle Sanctuary Half-Day Visit with Meal" },
  { id: 5, image: "/img5.svg", title: "Elephant Jungle Sanctuary Half-Day Visit with Meal" },
  { id: 6, image: "/img6.svg", title: "Elephant Jungle Sanctuary Half-Day Visit with Meal" },
  { id: 7, image: "/img7.svg", title: "Elephant Jungle Sanctuary Half-Day Visit with Meal" },
  { id: 8, image: "/img7.svg", title: "Elephant Jungle Sanctuary Half-Day Visit with Meal" },
]

export default function Destination() {
  return (
    <div className="max-w-6xl mx-auto my-10">
      {/* title + line */}
      <div className="flex items-center gap-5 mb-10">
        <h1 className="text-[48px] dark:text-white" style={{ fontFamily: 'Bebas Neue' }}>
          Other Destinations
        </h1>
        <div className="flex-1 border-t border-gray-300 dark:border-gray-700"></div>
      </div>

      {/* cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {destinations.map((item) => (
          <div key={item.id} className="rounded-[24px] border border-gray-200 dark:border-gray-800 overflow-hidden bg-white dark:bg-[#0a0a0a]">
            <div className="relative h-[220px]">
              <Image src={item.image} alt={item.title} fill className="object-cover" />
            </div>

            <div className="p-5">
              <h2 className="font-semibold dark:text-white">{item.title}</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                Embark on a guided adventure to Elephant Jungle...
              </p>
              <div className="flex justify-between mt-4 dark:text-gray-300">
                <span>⭐ 5 (1)</span>
                <span>from <b>$50</b></span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
