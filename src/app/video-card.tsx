"use client"

import { Video } from './types'
import { MoreVerticalIcon } from 'lucide-react'

interface VideoCardProps {
  video: Video
  onClick: () => void
}

export function VideoCard({ video, onClick }: VideoCardProps) {
  const getThumbnailColor = (thumbnail: string) => {
    const colors = {
      'nextjs-tutorial': 'bg-blue-500',
      'typescript-course': 'bg-blue-600',
      'rsc-explained': 'bg-purple-500',
      'tailwind-masterclass': 'bg-teal-500',
      'design-systems': 'bg-indigo-500',
      'react-patterns': 'bg-pink-500',
      'performance-guide': 'bg-orange-500',
      'state-management': 'bg-green-500'
    }
    return colors[thumbnail as keyof typeof colors] || 'bg-gray-400'
  }

  return (
    <div 
      className="cursor-pointer group"
      onClick={onClick}
    >
      <div className="relative">
        <div className={`aspect-video rounded-xl ${getThumbnailColor(video.thumbnail)} flex items-center justify-center text-white font-bold text-lg mb-3 group-hover:opacity-90 transition-opacity`}>
          {video.title.substring(0, 2).toUpperCase()}
        </div>
        <div className="absolute bottom-4 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
          {video.duration}
        </div>
      </div>

      <div className="flex gap-3">
        <div className="w-10 h-10 bg-gray-300 rounded-full flex-shrink-0"></div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
            {video.title}
          </h3>
          <p className="text-sm text-gray-600 mt-1">{video.channel}</p>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <span>{video.views} views</span>
            <span>•</span>
            <span>{video.uploadedAt}</span>
          </div>
        </div>
        <button 
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
          onClick={(e) => {
            e.stopPropagation()
          }}
        >
          <MoreVerticalIcon className="w-4 h-4 text-gray-600" />
        </button>
      </div>
    </div>
  )
}