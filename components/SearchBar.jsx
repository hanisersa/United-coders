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
            className="text-[48px] font-normal text-[#1E1E1E] dark:text-white leading-[96%] tracking-[8%]"
            style={{ fontFamily: 'Bebas Neue' }}
          >
            OFFERS
          </h1>
          <div className="w-[307px] h-0 border-t border-gray-300 dark:border-gray-700"></div>
        </div>

        {/* Right side - Search + Filters */}
        <div className="flex gap-4 items-center">

          {/* Search input */}
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Search a destination"
              className="w-[648px] h-11 px-6 border border-[#B1B1B1] dark:border-gray-700 rounded-full text-sm text-gray-400 dark:text-gray-300 dark:bg-[#0a0a0a] outline-none focus:border-black dark:focus:border-white transition-all placeholder:text-gray-300 dark:placeholder:text-gray-500"
            />

            <button className="absolute right-6">
              <Image src="/Search.svg" alt="Search" width={16} height={16} className="dark:invert" />
            </button>
          </div>

          {/* Filters button */}
          <button
            className="flex items-center gap-2.5 w-[140px] h-11 px-6 bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-gray-700 rounded-[40px] text-sm text-gray-400 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-[#1a1a1a] hover:border-black dark:hover:border-white transition"
            onClick={() => setShowFilter(!showFilter)}
          >
            <Image src="/filter.svg" alt="Filter" width={20} height={20} className="dark:invert" />
            Filters
          </button>

        </div>
      </div>

      {/* Filter component */}
      {showFilter && <Filter />}
    </>
  )
}
