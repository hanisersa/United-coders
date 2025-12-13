'use client'

import Image from 'next/image'
import { useState } from 'react'
import Filter from './filter'

export default function SearchBar() {
  const [showFilter, setShowFilter] = useState(false)

  return (
    <>
      <div className="max-w-6xl mx-auto my-10 flex items-center justify-between gap-10">

        {/* Left side - OFFERS + line */}
        <div className="flex items-center gap-5">
          <h1
            className="text-[48px] font-normal text-[#1E1E1E] leading-[96%] tracking-[8%]"
            style={{ fontFamily: 'Bebas Neue' }}
          >
            OFFERS
          </h1>
          <div className="w-[307px] h-0 border-t border-gray-300"></div>
        </div>

        {/* Right side - Search + Filters */}
        <div className="flex gap-4 items-center">

          {/* Search input */}
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Search a destination"
              className="w-[648px] h-11 px-6 border border-[#B1B1B1] rounded-full text-sm text-gray-400 outline-none focus:border-black transition-all placeholder:text-gray-300"
            />

            <button className="absolute right-6">
              <Image src="/Search.svg" alt="Search" width={16} height={16} />
            </button>
          </div>

          {/* Filters button */}
          <button
            className="flex items-center gap-2.5 w-[140px] h-11 px-6 bg-white border border-gray-200 rounded-[40px] text-sm text-gray-400 hover:bg-gray-50 hover:border-black transition"
            onClick={() => setShowFilter(!showFilter)}
          >
            <Image src="/filter.svg" alt="Filter" width={20} height={20} />
            Filters
          </button>

        </div>
      </div>

      {/* Filter component */}
      {showFilter && <Filter />}
    </>
  )
}
