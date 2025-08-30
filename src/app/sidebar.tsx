"use client"

import { HomeIcon, TrendingUpIcon, SubscriptionsIcon, LibraryIcon, HistoryIcon, WatchLaterIcon, LikedVideosIcon, ChevronDownIcon } from 'lucide-react'

interface SidebarProps {
  categories: string[]
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

export function Sidebar({ categories, selectedCategory, onCategoryChange }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200 overflow-y-auto">
      <div className="p-4">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-6 bg-red-600 rounded flex items-center justify-center">
            <div className="w-4 h-3 bg-white rounded-sm"></div>
          </div>
          <span className="text-xl font-bold">YouTube</span>
        </div>

        <nav className="space-y-1 mb-6">
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-900 bg-gray-100 rounded-lg">
            <HomeIcon className="w-5 h-5" />
            Home
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">
            <TrendingUpIcon className="w-5 h-5" />
            Trending
          </a>
          <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">
            <SubscriptionsIcon className="w-5 h-5" />
            Subscriptions
          </a>
        </nav>

        <div className="border-t border-gray-200 pt-4 mb-6">
          <nav className="space-y-1">
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">
              <LibraryIcon className="w-5 h-5" />
              Library
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">
              <HistoryIcon className="w-5 h-5" />
              History
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">
              <WatchLaterIcon className="w-5 h-5" />
              Watch Later
            </a>
            <a href="#" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg">
              <LikedVideosIcon className="w-5 h-5" />
              Liked Videos
            </a>
          </nav>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <h3 className="px-3 mb-3 text-sm font-semibold text-gray-900">Categories</h3>
          <div className="space-y-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`w-full text-left px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  selectedCategory === category
                    ? 'bg-gray-900 text-white'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4 mt-6">
          <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg w-full">
            <ChevronDownIcon className="w-4 h-4" />
            Show more
          </button>
        </div>
      </div>
    </aside>
  )
}