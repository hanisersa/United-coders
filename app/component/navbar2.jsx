'use client'

import Image from "next/image"

export default function SecNevb() {
  return (
    <nav className="max-w-6xl mx-auto h-20 my-5 border-0.5 border-dashed border-black-400 rounded-lg bg-white">
      <div className="w-full h-full flex justify-between items-center px-8">
        <div className="flex items-center gap-3">
          <Image
            src="/globe1.svg"
            alt="Globe icon"
            width={40}
            height={40}
          />
          <p className="text-2xl font-bold tracking-widest text-gray-800 m-0">GLOBEXP</p>
        </div>
        <button className="bg-transparent border-2 border-gray-200 rounded-full w-11 h-11 cursor-pointer flex items-center justify-center transition-all hover:bg-gray-100 hover:scale-110">
          <Image
            src="/dark_mode.svg"
            alt="Dark mode"
            width={24}
            height={24}
          />
        </button>
      </div>
    </nav>
  )
}