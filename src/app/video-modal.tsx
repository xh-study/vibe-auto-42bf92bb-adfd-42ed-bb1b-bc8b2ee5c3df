"use client"

import { Video } from './types'
import { XIcon, PlayIcon, ThumbsUpIcon, ThumbsDownIcon, ShareIcon, PlusIcon, MoreHorizontalIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface VideoModalProps {
  video: Video
  isOpen: boolean
  onClose: () => void
}

export function VideoModal({ video, isOpen, onClose }: VideoModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        <div className="relative">
          <div className="aspect-video bg-gray-900 flex items-center justify-center">
            <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <PlayIcon className="w-10 h-10 text-white ml-1" />
            </div>
          </div>
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-black bg-opacity-50 text-white rounded-full hover:bg-opacity-75 transition-colors"
          >
            <XIcon className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{video.title}</h2>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>{video.views} views</span>
                <span>•</span>
                <span>{video.uploadedAt}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
              <div>
                <p className="font-semibold text-gray-900">{video.channel}</p>
                <p className="text-sm text-gray-600">2.3M subscribers</p>
              </div>
            </div>
            
            <Button className="bg-gray-900 text-white hover:bg-gray-800">
              Subscribe
            </Button>
            
            <div className="flex items-center ml-auto gap-2">
              <div className="flex items-center bg-gray-100 rounded-full">
                <Button variant="ghost" className="px-4 py-2 rounded-l-full hover:bg-gray-200">
                  <ThumbsUpIcon className="w-4 h-4 mr-2" />
                  15K
                </Button>
                <div className="w-px h-6 bg-gray-300"></div>
                <Button variant="ghost" className="px-4 py-2 rounded-r-full hover:bg-gray-200">
                  <ThumbsDownIcon className="w-4 h-4" />
                </Button>
              </div>
              
              <Button variant="outline" className="gap-2">
                <ShareIcon className="w-4 h-4" />
                Share
              </Button>
              
              <Button variant="outline" className="gap-2">
                <PlusIcon className="w-4 h-4" />
                Save
              </Button>
              
              <Button variant="ghost" size="icon">
                <MoreHorizontalIcon className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-4">
            <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-700 whitespace-pre-line leading-relaxed">
              {video.description}
            </p>
            
            <div className="mt-4 flex gap-2 flex-wrap">
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">#webdev</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">#tutorial</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">#coding</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}