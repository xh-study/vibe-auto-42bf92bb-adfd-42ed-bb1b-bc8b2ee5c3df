"use client"

import { useState } from 'react'
import { Sidebar } from './sidebar'
import { VideoGrid } from './video-grid'
import { VideoModal } from './video-modal'
import { Video } from './types'

const mockVideos: Video[] = [
  {
    id: '1',
    title: 'Building Modern Web Apps with Next.js 15',
    description: 'Learn how to build scalable, production-ready web applications using the latest features in Next.js 15. We cover App Router, Server Components, and more.',
    channel: 'Tech Tutorials',
    views: '2.3M',
    uploadedAt: '2 days ago',
    duration: '15:42',
    thumbnail: 'nextjs-tutorial'
  },
  {
    id: '2',
    title: 'Complete TypeScript Course for Beginners',
    description: 'Master TypeScript from scratch with this comprehensive tutorial. Covers types, interfaces, generics, and real-world examples.',
    channel: 'Code Academy',
    views: '1.8M',
    uploadedAt: '1 week ago',
    duration: '45:30',
    thumbnail: 'typescript-course'
  },
  {
    id: '3',
    title: 'React Server Components Explained',
    description: 'Deep dive into React Server Components, how they work, and when to use them. Includes performance comparisons and best practices.',
    channel: 'React Dev',
    views: '890K',
    uploadedAt: '3 days ago',
    duration: '22:15',
    thumbnail: 'rsc-explained'
  },
  {
    id: '4',
    title: 'Tailwind CSS Masterclass 2024',
    description: 'Everything you need to know about Tailwind CSS in 2024. From basics to advanced patterns, custom configurations, and performance optimization.',
    channel: 'Design Systems',
    views: '567K',
    uploadedAt: '5 days ago',
    duration: '38:20',
    thumbnail: 'tailwind-masterclass'
  },
  {
    id: '5',
    title: 'Building Design Systems with Shadcn/UI',
    description: 'Create consistent, accessible, and beautiful UIs by building a design system using Shadcn/UI components and Tailwind CSS.',
    channel: 'UI Engineering',
    views: '234K',
    uploadedAt: '1 day ago',
    duration: '28:45',
    thumbnail: 'design-systems'
  },
  {
    id: '6',
    title: 'Advanced React Patterns You Should Know',
    description: 'Explore advanced React patterns including compound components, render props, hooks composition, and more for building scalable applications.',
    channel: 'React Patterns',
    views: '445K',
    uploadedAt: '4 days ago',
    duration: '31:12',
    thumbnail: 'react-patterns'
  },
  {
    id: '7',
    title: 'Next.js Performance Optimization Guide',
    description: 'Learn how to optimize your Next.js applications for maximum performance. Covers caching, image optimization, bundle analysis, and more.',
    channel: 'Performance Pro',
    views: '123K',
    uploadedAt: '6 days ago',
    duration: '25:30',
    thumbnail: 'performance-guide'
  },
  {
    id: '8',
    title: 'Modern State Management in React',
    description: 'Compare different state management solutions in React including Zustand, Jotai, and built-in hooks. When to use each and why.',
    channel: 'State Management',
    views: '678K',
    uploadedAt: '2 weeks ago',
    duration: '19:55',
    thumbnail: 'state-management'
  }
]

const categories = [
  'All',
  'Web Development',
  'TypeScript',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Design Systems',
  'Performance',
  'Tutorials',
  'Live Coding',
  'News',
  'Community'
]

export default function YouTubeHomepage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleVideoClick = (video: Video) => {
    setSelectedVideo(video)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedVideo(null)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar 
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
        <main className="flex-1 ml-64">
          <div className="p-6">
            <VideoGrid 
              videos={mockVideos}
              onVideoClick={handleVideoClick}
            />
          </div>
        </main>
      </div>
      
      {selectedVideo && (
        <VideoModal
          video={selectedVideo}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </div>
  )
}