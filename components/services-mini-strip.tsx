"use client"

import { motion } from "framer-motion"
import { siteServices } from "@/lib/site-services"
import { useServiceDialog } from "@/components/service-dialog-provider"

export function ServicesMiniStrip() {
  const { openService } = useServiceDialog()

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.15 }}
      className="mb-10 md:mb-12 lg:mb-14"
    >
      <p className="typo-3 mb-3 text-center font-bold text-white/75 md:mb-4">خدماتنا</p>
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-white/[0.07] p-3 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.45)] backdrop-blur-xl md:rounded-3xl before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-[linear-gradient(145deg,rgba(255,255,255,0.16)_0%,transparent_42%,rgba(255,255,255,0.03)_100%)]">
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-9">
          {siteServices.map((service, index) => (
            <motion.button
              type="button"
              key={service.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 + index * 0.04, duration: 0.35 }}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => openService(service)}
              className="group relative flex min-h-[6.35rem] w-full cursor-pointer flex-col items-center justify-center gap-0 overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-white/[0.12] to-white/[0.03] px-3 pb-4 pt-4 text-center shadow-inner shadow-white/[0.06] transition-[box-shadow,border-color] duration-300 hover:border-white/25 hover:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/70 sm:min-h-[6.75rem] md:min-h-[7.25rem] lg:min-h-[7.5rem]"
            >
              <span
                aria-hidden
                className={`pointer-events-none absolute inset-y-3 start-0 w-[3px] rounded-full bg-gradient-to-b ${service.accent} opacity-90 transition-opacity duration-300 group-hover:opacity-100`}
              />
              <span className="pointer-events-none absolute -end-6 -top-6 h-16 w-16 rounded-full bg-white/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-40" />
              <span className="relative mb-2.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/20 transition-all duration-300 group-hover:bg-white/20 group-hover:ring-white/35 sm:mb-3 sm:h-10 sm:w-10 md:mb-3.5">
                <service.icon className="h-4 w-4 sm:h-[18px] sm:w-[18px] text-white drop-shadow-sm" strokeWidth={2.2} />
              </span>
              <span className="typo-3 relative z-[1] mb-1.5 line-clamp-1 w-full px-0.5 font-bold leading-tight text-white sm:mb-2 md:mb-2.5">
                {service.shortLabel}
              </span>
              <span className="typo-4 relative z-[1] line-clamp-1 w-full max-w-full px-0.5 font-medium leading-tight text-white/75">
                {service.tagline}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
