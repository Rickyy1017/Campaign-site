import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { FaInstagram, FaXTwitter } from "react-icons/fa6"
import { twMerge } from "tailwind-merge"

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [prevScrollPos, setPrevScrollPos] = useState(0)
  const [visible, setVisible] = useState(true)

  // Handle scroll behavior
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY
      setIsScrolled(currentScrollPos > 20)
      setVisible(prevScrollPos > currentScrollPos || currentScrollPos < 10)
      setPrevScrollPos(currentScrollPos)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [prevScrollPos])

  return (
    <AnimatePresence>
      <motion.header
        initial={{ y: 0 }}
        animate={{ y: visible ? 0 : -100 }}
        transition={{ duration: 0.3 }}
        className={twMerge(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          isScrolled ? "bg-black/90 backdrop-blur-md shadow-lg shadow-black/20" : "bg-transparent"
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Link href="/" className="flex items-center">
                <Image
                  src="/images/logo.png"
                  alt="Genie KG"
                  width={140}
                  height={46}
                  className="h-auto transform hover:brightness-110 transition-all"
                  priority
                />
              </Link>
            </motion.div>

            {/* Navigation Links - Optional */}
            <nav className="hidden md:flex items-center gap-8">
              {['Music', 'Merch', 'About'].map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Link 
                    href={`#${item.toLowerCase()}`}
                    className="text-white/80 hover:text-white text-sm font-medium
                             transition-colors relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 
                                   bg-red-500 group-hover:w-full transition-all 
                                   duration-300" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Social Links */}
            <div className="flex items-center gap-6">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-4"
              >
                <Link 
                  href="https://instagram.com/geniekg" 
                  target="_blank"
                  className="social-link"
                  aria-label="Follow on Instagram"
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaInstagram className="w-5 h-5 text-white hover:text-red-500 
                                          transition-colors" />
                  </motion.div>
                </Link>
                <Link 
                  href="https://x.com/geniekg" 
                  target="_blank"
                  className="social-link"
                  aria-label="Follow on X (Twitter)"
                >
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: -10 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaXTwitter className="w-5 h-5 text-white hover:text-red-500 
                                         transition-colors" />
                  </motion.div>
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.header>
    </AnimatePresence>
  )
}

export default Header

// Add these styles to your globals.css
/*

*/