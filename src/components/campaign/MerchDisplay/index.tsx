"use client"

import Image from "next/image"
import { motion } from 'framer-motion'

const MerchDisplay = () => {
  return (
    <section className="space-y-16"> {/* Increased spacing */}
      <h2 className="text-4xl font-bold text-center"> {/* Increased text size */}
        ENTER FOR
        <br />
        <span className="bg-gradient-to-r from-red-500 to-red-600 
                        text-transparent bg-clip-text">
          RAFFLES AND GIVEAWAYS
        </span>
      </h2>

      <div className="merch-grid">
        {MERCH_ITEMS.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 1.02 }}
            className="merch-image-container"
          >
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="merch-image"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center 
                          opacity-0 hover:opacity-100 transition-opacity duration-300">
              <span className="text-4xl font-medium text-white">{item.name}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

const MERCH_ITEMS = [
  {
    id: 'tshirt',
    name: 'T-Shirt',
    image: '/images/tshirt.png'
  },
  {
    id: 'hoodie',
    name: 'Hoodie',
    image: '/images/hoodie.png'
  }
]

export default MerchDisplay