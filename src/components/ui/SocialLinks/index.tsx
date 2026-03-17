"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { FaInstagram, FaXTwitter } from "react-icons/fa6"
import { SOCIAL_LINKS } from "@/constants"

interface SocialLinkProps {
  href: string
  platform: 'instagram' | 'x'
}

const SocialLink = ({ href, platform }: SocialLinkProps) => {
  const Icon = platform === 'instagram' ? FaInstagram : FaXTwitter

  return (
    <motion.div
      whileHover={{ scale: 1.1, rotate: 5 }}
      whileTap={{ scale: 0.9 }}
    >
      <Link 
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="social-link-footer"
        aria-label={`Follow on ${platform}`}
      >
        <Icon className="w-5 h-5 text-white hover:text-red-500 transition-colors" />
      </Link>
    </motion.div>
  )
}

const SocialLinks = () => {
  return (
    <div className="flex justify-center gap-8">
      <SocialLink 
        href={SOCIAL_LINKS.instagram}
        platform="instagram"
      />
      <SocialLink 
        href={SOCIAL_LINKS.twitter}
        platform="x"
      />
    </div>
  )
}

export default SocialLinks