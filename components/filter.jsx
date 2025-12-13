'use client'

export default function Filter() {
  return (
    <div className="max-w-7xl mx-auto p-6  bg-white dark:bg-[#0a0a0a] shadow-lg">
      <div className="flex items-center gap-8">
        {/* Minimum & Maximum */}
        <div className="flex items-center gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Minimum
            </label>
            <input
              type="text"
              placeholder="145"
              className="w-36 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-full bg-white dark:bg-[#0a0a0a] dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Maximum
            </label>
            <input
              type="text"
              placeholder="76"
              className="w-36 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-full bg-white dark:bg-[#0a0a0a] dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>
        </div>

        {/* Separator */}
        <div className="w-px h-16 bg-gray-300 dark:bg-gray-700"></div>

        {/* Traveler Rate */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Traveler rate
          </label>
          <div className="flex gap-6">
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 border-2 border-gray-300 dark:border-gray-600 rounded"
              />
              <span className="text-xl">⭐</span>
              <span className="text-sm text-gray-700 dark:text-gray-300">0-2</span>
            </label>
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 border-2 border-gray-300 dark:border-gray-600 rounded"
              />
              <span className="text-xl">⭐</span>
              <span className="text-sm text-gray-700 dark:text-gray-300">3-4</span>
            </label>
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 border-2 border-gray-300 dark:border-gray-600 rounded"
              />
              <span className="text-xl">⭐</span>
              <span className="text-sm text-gray-700 dark:text-gray-300">5</span>
            </label>
          </div>
        </div>

        {/* Separator */}
        <div className="w-px h-16 bg-gray-300 dark:bg-gray-700"></div>

        {/* Trip Duration */}
        <div className="flex flex-col gap-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Trip duration
          </label>
          <div className="flex gap-6">
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 border-2 border-gray-300 dark:border-gray-600 rounded"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">&lt; 1j</span>
            </label>
            <label className="inline-flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 border-2 border-gray-300 dark:border-gray-600 rounded"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">&gt; 2j</span>
            </label>
          </div>
        </div>

        {/* Search Button */}
        <button className="ml-auto px-14 py-3 bg-white dark:bg-[#0a0a0a] text-black dark:text-white font-semibold rounded-full border-2 border-black dark:border-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition duration-200">
          Search
        </button>
      </div>
    </div>
  )
}