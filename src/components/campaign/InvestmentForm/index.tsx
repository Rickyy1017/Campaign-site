"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaLock, FaSpotify, FaApple, FaYoutube, FaGift } from 'react-icons/fa'

const INVESTMENT_TIERS = [
  { amount: '1K', currency: 'NGN', bonus: '+ Early Access' },
  { amount: '1', currency: 'USD', bonus: '+ Exclusive Content' },
  { amount: '1', currency: 'EUR', bonus: '+ Special Edition' },
]

const PLATFORMS = [
  { icon: FaSpotify, name: 'Spotify', color: 'hover:text-green-500' },
  { icon: FaApple, name: 'Apple Music', color: 'hover:text-pink-500' },
  { icon: FaYoutube, name: 'YouTube Music', color: 'hover:text-red-500' },
]

const InvestmentForm = () => {
  const [selectedTier, setSelectedTier] = useState<number | null>(null)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="space-y-8"
    >
      {/* Main CTA Button */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="w-full relative overflow-hidden group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-green-600 
                      group-hover:from-green-600 group-hover:to-green-700 
                      transition-all duration-300 rounded-xl" />
        
        <div className="relative py-4 px-6 flex items-center justify-center gap-3">
          <FaLock className="w-5 h-5" />
          <span className="text-xl font-bold">GET FULL E.P HERE</span>
        </div>

        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute inset-0 bg-black/20 backdrop-blur-sm 
                        flex items-center justify-center"
            >
              <span className="text-lg font-medium">Click to Unlock</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Investment Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {INVESTMENT_TIERS.map((tier, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedTier(index)}
            className={`
              p-4 rounded-xl cursor-pointer transition-all duration-300
              ${selectedTier === index 
                ? 'bg-green-500/20 border-2 border-green-500' 
                : 'bg-white/5 border-2 border-transparent hover:border-white/20'
              }
            `}
          >
            <div className="text-center space-y-2">
              <div className="text-2xl font-bold">
                {tier.currency} {tier.amount}
              </div>
              <div className="text-sm text-green-500">{tier.bonus}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Features List */}
      <div className="space-y-4">
        <div className="flex items-center justify-center gap-6">
          {PLATFORMS.map((platform, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className={`${platform.color} transition-colors duration-300`}
            >
              <platform.icon className="w-6 h-6" />
            </motion.div>
          ))}
        </div>

        <div className="text-center space-y-3">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-2"
          >
            <FaGift className="w-5 h-5 text-green-500" />
            <p className="text-lg font-medium">
              Complete 7 Tracks <span className="text-green-500">(+1 Bonus)</span>
            </p>
          </motion.div>

          <motion.p 
            className="text-neutral-200"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Instant delivery to your Email
          </motion.p>

          <motion.p 
            className="text-sm text-neutral-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Including exclusive raffles and giveaways
          </motion.p>
        </div>
      </div>

      {/* Benefits Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
        {['Early Access', 'Exclusive Content', 'Special Edition', 'Lifetime Updates'].map((benefit, index) => (
          <motion.div
            key={benefit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="text-center p-3 rounded-lg bg-white/5 
                       hover:bg-white/10 transition-all duration-300"
          >
            <span className="text-sm font-medium">{benefit}</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}

export default InvestmentForm