import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { FaInstagram, FaXTwitter, FaSpotify, FaYoutube } from "react-icons/fa6"
import { twMerge } from "tailwind-merge"

const socialLinks = [
  {
    name: 'Instagram',
    icon: FaInstagram,
    href: 'https://instagram.com/geniekg',
    hoverColor: 'hover:text-pink-500'
  },
  {
    name: 'X (Twitter)',
    icon: FaXTwitter,
    href: 'https://x.com/geniekg',
    hoverColor: 'hover:text-blue-400'
  },
  {
    name: 'Spotify',
    icon: FaSpotify,
    href: 'https://open.spotify.com/artist/geniekg',
    hoverColor: 'hover:text-green-500'
  },
  {
    name: 'YouTube',
    icon: FaYoutube,
    href: 'https://youtube.com/@geniekg',
    hoverColor: 'hover:text-red-500'
  }
]

const quickLinks = [
  { name: 'Privacy Policy', href: '/privacy' },
  { name: 'Terms of Service', href: '/terms' },
  { name: 'Contact', href: '/contact' }
]

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false)
  const currentYear = new Date().getFullYear()

  // Intersection Observer for fade-in effect
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    )

    const footer = document.getElementById('footer')
    if (footer) observer.observe(footer)

    return () => observer.disconnect()
  }, [])

  return (
    <footer 
      id="footer"
      className="relative bg-gradient-to-b from-black/90 to-black 
                 backdrop-blur-xl border-t border-white/10"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[length:32px_32px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      <div className="container mx-auto px-4 py-12 relative">
        <AnimatePresence>
          {isVisible && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-12"
            >
              {/* Brand Section */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold bg-gradient-to-r from-red-500 to-red-600 
                             bg-clip-text text-transparent">
                  SCARFACE REPUBLIC
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                  Join the movement. Experience the revolution in sound. 
                  Scarface Republic - where music meets innovation.
                </p>
              </div>

              {/* Quick Links */}
              <div className="space-y-4">
                <h4 className="text-white font-medium">Quick Links</h4>
                <ul className="space-y-2">
                  {quickLinks.map((link) => (
                    <motion.li 
                      key={link.name}
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Link 
                        href={link.href}
                        className="text-gray-400 hover:text-white text-sm 
                                 transition-colors duration-200"
                      >
                        {link.name}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>

              {/* Social Links */}
              <div className="space-y-4">
                <h4 className="text-white font-medium">Connect</h4>
                <div className="flex flex-wrap gap-4">
                  {socialLinks.map((social) => (
                    <motion.div
                      key={social.name}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Link 
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={twMerge(
                          "social-link-footer group",
                          social.hoverColor
                        )}
                        aria-label={`Follow on ${social.name}`}
                      >
                        <social.icon className="w-5 h-5 transition-transform 
                                              group-hover:scale-110" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-12 pt-8 border-t border-white/10"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              &copy; {currentYear} Genie KG. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-gray-400 text-sm">
                Currently Online
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer