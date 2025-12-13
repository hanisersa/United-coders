'use client'

export default function Filter() {
  return (
    <div className="max-w-6xl mx-auto p-6 border rounded-xl bg-white shadow-lg">
      <div className="space-y-6">
        {/* Prix Range Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Minimum
            </label>
            <input
              type="text"
              placeholder="Prix minimum"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Maximum
            </label>
            <input
              type="text"
              placeholder="Prix maximum"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>
        </div>

        {/* Traveler Rate */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Traveler rate
          </label>
          <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition">
            <option value="">Select rating</option>
            <option value="1">1 star</option>
            <option value="2">2 stars</option>
            <option value="3">3 stars</option>
            <option value="4">4 stars</option>
            <option value="5">5 stars</option>
          </select>
        </div>

        {/* Age Group */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Age Group
          </label>
          <div className="flex flex-wrap gap-4">
            <label className="inline-flex items-center">
              <input
                type="checkbox"
                className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-gray-700">0-2 years</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="checkbox"
                className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
              />
              <span className="ml-2 text-gray-700">3-4 years</span>
            </label>
          </div>
        </div>

        {/* Trip Duration */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Trip Duration
          </label>
          <div className="flex flex-wrap gap-4">
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="duration"
                className="h-5 w-5 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-gray-700">&lt; 1 day</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="radio"
                name="duration"
                className="h-5 w-5 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-2 text-gray-700">&gt; 2 days</span>
            </label>
          </div>
        </div>

        {/* Search Button */}
        <div className="pt-4">
          <button className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200">
            Search
          </button>
        </div>
      </div>
    </div>
  )
}