"use client"

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react"
import type { SiteService } from "@/lib/site-services"
import { ServiceDetailDialog } from "@/components/service-detail-dialog"

type ServiceDialogContextValue = {
  openService: (service: SiteService) => void
}

const ServiceDialogContext = createContext<ServiceDialogContextValue | undefined>(undefined)

export function ServiceDialogProvider({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<SiteService | null>(null)

  const openService = useCallback((service: SiteService) => {
    setSelected(service)
  }, [])

  const handleOpenChange = useCallback((next: boolean) => {
    if (!next) setSelected(null)
  }, [])

  const value = useMemo(() => ({ openService }), [openService])

  return (
    <ServiceDialogContext.Provider value={value}>
      {children}
      <ServiceDetailDialog service={selected} onOpenChange={handleOpenChange} />
    </ServiceDialogContext.Provider>
  )
}

export function useServiceDialog() {
  const ctx = useContext(ServiceDialogContext)
  if (!ctx) {
    throw new Error("useServiceDialog يجب استخدامه داخل ServiceDialogProvider")
  }
  return ctx
}
