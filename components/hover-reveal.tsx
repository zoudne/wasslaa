"use client"

import { useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"

interface HoverRevealProps {
  beforeImage: string
  afterImage: string
  beforeLabel?: string
  afterLabel?: string
}

export function HoverReveal({ beforeImage, afterImage, beforeLabel = "قبل", afterLabel = "بعد" }: HoverRevealProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      className="relative w-full aspect-square overflow-hidden rounded-2xl shadow-2xl cursor-pointer"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.3 }}
    >
      {/* Before Image */}
      <motion.div className="absolute inset-0" animate={{ opacity: isHovered ? 0 : 1 }} transition={{ duration: 0.6 }}>
        <Image src={beforeImage || "/placeholder.svg"} alt={beforeLabel} fill className="object-cover" />
        <div className="typo-4 absolute right-2 top-2 rounded-full bg-black/60 px-2 py-1 font-semibold text-white sm:right-4 sm:top-4 sm:px-4 sm:py-2">
          {beforeLabel}
        </div>
      </motion.div>

      {/* After Image */}
      <motion.div className="absolute inset-0" animate={{ opacity: isHovered ? 1 : 0 }} transition={{ duration: 0.6 }}>
        <Image src={afterImage || "/placeholder.svg"} alt={afterLabel} fill className="object-cover" />
        <div className="typo-4 absolute right-2 top-2 rounded-full bg-primary px-2 py-1 font-semibold text-white sm:right-4 sm:top-4 sm:px-4 sm:py-2">
          {afterLabel}
        </div>
      </motion.div>

      {/* Hover Instruction */}
      <motion.div
        className="typo-4 absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1.5 text-white sm:px-4 sm:py-2"
        animate={{ opacity: isHovered ? 0 : 1 }}
      >
        مرر للكشف
      </motion.div>
    </motion.div>
  )
}
