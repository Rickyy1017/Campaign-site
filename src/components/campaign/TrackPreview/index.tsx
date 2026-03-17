"use client"

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MAX_SHUFFLES } from '@/constants'
import { FaPlay, FaPause, FaRandom } from 'react-icons/fa'

interface AudioTimeDisplay {
  currentTime: string;
  duration: string;
  progress: number;
}

const TrackPreview = () => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [shufflesLeft, setShufflesLeft] = useState(MAX_SHUFFLES)
  const [audioTime, setAudioTime] = useState<AudioTimeDisplay>({
    currentTime: '0:00',
    duration: '0:00',
    progress: 0
  })
  const [isHovered, setIsHovered] = useState(false)
  
  const progressBarRef = useRef<HTMLDivElement>(null)

  // Simulated audio progress
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isPlaying) {
      interval = setInterval(() => {
        setAudioTime(prev => {
          const newProgress = prev.progress + 0.5
          if (newProgress >= 100) {
            setIsPlaying(false)
            return { ...prev, progress: 0 }
          }
          return { ...prev, progress: newProgress }
        })
      }, 100)
    }
    return () => clearInterval(interval)
  }, [isPlaying])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current) return
    
    const rect = progressBarRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const width = rect.width
    const percentage = (x / width) * 100
    
    setAudioTime(prev => ({
      ...prev,
      progress: Math.min(Math.max(percentage, 0), 100)
    }))
  }

  const handleShuffle = () => {
    if (shufflesLeft > 0) {
      setShufflesLeft(prev => prev - 1)
      // Add shuffle logic here
    }
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="glass rounded-2xl p-8 hover:shadow-xl hover:shadow-red-500/5 
                 transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-8">
        {/* Play Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsPlaying(!isPlaying)}
          className="relative w-20 h-20 bg-gradient-to-br from-red-500 to-red-600 
                     rounded-full flex items-center justify-center shadow-lg 
                     hover:shadow-red-500/30 transition-all duration-300 group"
        >
          <motion.div
            animate={{ rotate: isPlaying ? 360 : 0 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-t-2 border-white/20"
          />
          <AnimatePresence mode="wait">
            <motion.div
              key={isPlaying ? 'pause' : 'play'}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ duration: 0.3 }}
              className="text-2xl"
            >
              {isPlaying ? <FaPause /> : <FaPlay className="ml-1" />}
            </motion.div>
          </AnimatePresence>
        </motion.button>

        <div className="flex-1 space-y-4">
          {/* Track Info */}
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h3 className="font-medium text-lg">Preview Track</h3>
              <p className="text-sm text-neutral-400">
                {formatTime(audioTime.progress * 0.3)} / 0:30
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleShuffle}
              disabled={shufflesLeft === 0}
              className="flex items-center gap-2 px-4 py-2 rounded-full 
                         bg-white/5 hover:bg-white/10 transition-all
                         disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <FaRandom className="w-4 h-4" />
              <span className="text-sm">{shufflesLeft}</span>
            </motion.button>
          </div>
          
          {/* Progress Bar */}
          <div 
            ref={progressBarRef}
            onClick={handleProgressClick}
            className="relative h-2 bg-neutral-800 rounded-full overflow-hidden 
                       cursor-pointer group"
          >
            <motion.div 
              className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600"
              style={{ width: `${audioTime.progress}%` }}
              animate={isHovered ? { scale: [1, 1.02, 1] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <motion.div 
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 
                         bg-white rounded-full shadow-lg"
              style={{ left: `${audioTime.progress}%` }}
              animate={isHovered ? { scale: 1.2 } : { scale: 0 }}
            />
          </div>

          {/* Waveform Visualization */}
          <div className="h-8 flex items-center gap-0.5">
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={i}
                className="w-0.5 bg-red-500/50 rounded-full"
                animate={{ 
                  height: isPlaying 
                    ? [8, Math.random() * 24 + 4, 8] 
                    : 8 
                }}
                transition={{
                  duration: 0.4,
                  repeat: isPlaying ? Infinity : 0,
                  delay: i * 0.02
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default TrackPreview