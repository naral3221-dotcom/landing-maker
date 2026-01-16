'use client'

import { useState, useRef, TouchEvent, MouseEvent, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import HeroStory from '@/components/HeroStory'
import SecretReveal from '@/components/SecretReveal'
import CelebSection from '@/components/CelebSection'
import ProductIntro from '@/components/ProductIntro'
import TrustSection from '@/components/TrustSection'
import BeforeAfterSection from '@/components/BeforeAfterSection'
import InbodySection from '@/components/InbodySection'
import ReviewSection from '@/components/ReviewSection'
import LeadForm from '@/components/LeadForm'

const stories = [
  { id: 0, component: HeroStory },
  { id: 1, component: SecretReveal },
  { id: 2, component: CelebSection },
  { id: 3, component: ProductIntro },
  { id: 4, component: TrustSection },
  { id: 5, component: BeforeAfterSection },
  { id: 6, component: InbodySection },
  { id: 7, component: ReviewSection },
  { id: 8, component: LeadForm },
]

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(0)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const isDragging = useRef(false)

  // Preload images or Heavy components can be handled here

  const goToNext = () => {
    if (currentIndex < stories.length - 1) {
      setDirection(1)
      setCurrentIndex(prev => prev + 1)
    }
  }

  const goToPrev = () => {
    if (currentIndex > 0) {
      setDirection(-1)
      setCurrentIndex(prev => prev - 1)
    }
  }

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e: TouchEvent) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current
    const threshold = 50

    if (diff > threshold) {
      goToNext()
    } else if (diff < -threshold) {
      goToPrev()
    }
  }

  // PC Mouse Drag Support
  const handleMouseDown = (e: MouseEvent) => {
    e.preventDefault() // Prevent native image drag
    isDragging.current = true
    touchStartX.current = e.clientX
    touchEndX.current = e.clientX
  }

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return
    touchEndX.current = e.clientX
  }

  const handleMouseUp = (e: MouseEvent) => {
    if (!isDragging.current) return
    isDragging.current = false

    // Check for swipe first
    const diff = touchStartX.current - touchEndX.current
    const threshold = 50

    if (diff > threshold) {
      goToNext()
      return // Swipe detected, don't trigger tap
    } else if (diff < -threshold) {
      goToPrev()
      return // Swipe detected, don't trigger tap
    }

    // If not a swipe, treat as tap (only if movement was very small)
    if (Math.abs(diff) < 10) {
      handleTap(e)
    }
  }

  const handleMouseLeave = () => {
    if (isDragging.current) {
      isDragging.current = false
    }
  }

  // Handle Tap Navigation (Left 30% -> Prev, Right 70% -> Next)
  const handleTap = (e: MouseEvent) => {
    const width = window.innerWidth
    const clickX = e.clientX

    if (clickX < width * 0.3) {
      goToPrev()
    } else {
      goToNext()
    }
  }

  const CurrentStory = stories[currentIndex].component

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      backgroundColor: '#000', // Avoid white flash
      zIndex: 1,
      opacity: 1 // Full opacity immediately
    }),
    center: {
      x: 0,
      zIndex: 2,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? '-20%' : '100%', // Parallax exit effect
      zIndex: 0,
      opacity: 0.8,
      scale: 0.95, // Slight scale down for depth
    }),
  }

  return (
    <main
      className="h-[100dvh] w-full overflow-hidden bg-black relative select-none cursor-grab active:cursor-grabbing"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
      {/* Instagram Style Progress Bars */}
      <div className="absolute top-0 left-0 right-0 z-[60] pointer-events-none pt-[calc(env(safe-area-inset-top)+12px)] px-2">
        <div className="flex gap-1.5 h-1">
          {stories.map((_, index) => (
            <div key={index} className="flex-1 h-full bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
              <motion.div
                className="h-full bg-white rounded-full"
                initial={{ width: index < currentIndex ? '100%' : '0%' }}
                animate={{ width: index < currentIndex ? '100%' : index === currentIndex ? '100%' : '0%' }}
                transition={{ duration: index === currentIndex ? 5 : 0.3, ease: 'linear' }}
              // Note: The duration 5s is a placeholder for auto-advance if we implement it later. 
              // Currently it just fills up when active.
              />
            </div>
          ))}
        </div>
      </div>

      {/* Story Content */}
      <AnimatePresence mode="popLayout" custom={direction} initial={false}>
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.4, type: "spring", stiffness: 300, damping: 30 }}
          className="h-full w-full absolute top-0 left-0 bg-black"
        >
          <CurrentStory />
        </motion.div>
      </AnimatePresence>

      {/* Mobile Safe Area Bottom Spacer (Optional visuals) */}
      {/* Mobile Safe Area Bottom Spacer (Optional visuals) */}
      <div className="absolute bottom-8 left-0 right-0 z-50 pointer-events-none flex flex-col items-center justify-center gap-2">
        <div className="flex items-center gap-6 opacity-60">
          <motion.div
            animate={{ x: [-10, 5, -10], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.div>

          <span className="text-white text-[11px] font-light tracking-[0.3em] pl-1">SWIPE</span>

          <motion.div
            animate={{ x: [10, -5, 10], opacity: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </motion.div>
        </div>
      </div>
    </main>
  )
}
