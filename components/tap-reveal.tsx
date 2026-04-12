"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

interface TapRevealProps {
  beforeImage: string
  afterImage: string
  beforeLabel?: string
  afterLabel?: string
}

export function TapReveal({ beforeImage, afterImage, beforeLabel = "قبل", afterLabel = "بعد" }: TapRevealProps) {
  const [isRevealed, setIsRevealed] = useState(false)

  return (
    <div className="relative w-full aspect-square">
      <motion.div
        className="relative w-full h-full overflow-hidden rounded-2xl shadow-2xl cursor-pointer"
        onClick={() => setIsRevealed(!isRevealed)}
        whileTap={{ scale: 0.98 }}
      >
        <AnimatePresence mode="wait">
          {!isRevealed ? (
            <motion.div
              key="before"
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
            >
              <Image src={beforeImage || "/placeholder.svg"} alt={beforeLabel} fill className="object-cover" />
              <div className="typo-4 absolute right-2 top-2 rounded-full bg-black/60 px-2 py-1 font-semibold text-white sm:right-4 sm:top-4 sm:px-4 sm:py-2">
                {beforeLabel}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="after"
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
            >
              <Image src={afterImage || "/placeholder.svg"} alt={afterLabel} fill className="object-cover" />
              <div className="typo-4 absolute right-2 top-2 rounded-full bg-primary px-2 py-1 font-semibold text-white sm:right-4 sm:top-4 sm:px-4 sm:py-2">
                {afterLabel}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tap Instruction */}
        <motion.div
          className="typo-4 absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 font-semibold text-white sm:gap-2 sm:px-4 sm:py-2"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
        >
          <span>اضغط للكشف</span>
          <motion.span animate={{ y: [0, -3, 0] }} transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}>
            👆
          </motion.span>
        </motion.div>
      </motion.div>
    </div>
  )
}
