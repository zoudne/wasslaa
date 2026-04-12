"use client"

import type { SiteService } from "@/lib/site-services"
import { CONTACT_PHONE_E164, CONTACT_TEL_HREF, getWhatsAppInquiryUrl } from "@/lib/contact"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { MessageCircle, Phone } from "lucide-react"

type ServiceDetailDialogProps = {
  service: SiteService | null
  onOpenChange: (open: boolean) => void
}

export function ServiceDetailDialog({ service, onOpenChange }: ServiceDetailDialogProps) {
  const open = Boolean(service)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {service ? (
        <DialogContent
          showCloseButton
          className={cn(
            "max-h-[min(90vh,720px)] w-[calc(100%-1.5rem)] gap-0 overflow-y-auto overflow-x-hidden border-0 p-0 sm:max-w-xl",
            "rounded-2xl shadow-2xl",
            "[&>[data-slot=dialog-close]]:end-3 [&>[data-slot=dialog-close]]:start-auto [&>[data-slot=dialog-close]]:top-3 [&>[data-slot=dialog-close]]:text-white [&>[data-slot=dialog-close]]:opacity-90 hover:[&>[data-slot=dialog-close]]:opacity-100",
          )}
        >
          <div
            className={cn(
              "relative px-6 pb-10 pt-9 text-center text-white",
              "bg-gradient-to-br from-[#7B2553] via-[#942059] to-[#A50E64]",
            )}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(255,255,255,0.22),transparent)]"
            />
            <div className="relative mx-auto flex max-w-md flex-col items-center gap-3">
              <div className="flex h-[4.25rem] w-[4.25rem] items-center justify-center rounded-2xl bg-white/15 ring-2 ring-white/25 shadow-lg backdrop-blur-sm">
                <service.icon className="h-9 w-9 text-white" strokeWidth={2} />
              </div>
              <DialogTitle className="typo-2 text-balance font-black text-white">
                {service.title}
              </DialogTitle>
              <p className="typo-3 text-center font-semibold text-white/90">{service.tagline}</p>
            </div>
          </div>

          <div className="bg-background px-6 py-6">
            <DialogDescription className="typo-3 text-right text-foreground/90">
              {service.longDescription}
            </DialogDescription>
          </div>

          <div className="border-t border-border/80 bg-muted/30 px-6 py-5">
            <p className="typo-2 mb-4 text-center font-black text-foreground">اطلب الخدمة</p>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={getWhatsAppInquiryUrl(service.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="typo-3 inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#25D366] px-3.5 py-2.5 font-bold text-white shadow-md transition hover:bg-[#20bd5a] hover:shadow-lg sm:flex-initial sm:min-w-[8rem]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                واتساب
              </a>
              <a
                href={CONTACT_TEL_HREF}
                className="typo-3 inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-primary bg-primary px-3.5 py-2.5 font-bold text-primary-foreground shadow-md transition hover:bg-primary/90 sm:flex-initial sm:min-w-[8rem]"
              >
                <Phone className="h-4 w-4 shrink-0" strokeWidth={2.2} />
                اتصال
              </a>
            </div>
            <p className="typo-4 mt-3 text-center text-muted-foreground" dir="ltr">
              {CONTACT_PHONE_E164}
            </p>
          </div>
        </DialogContent>
      ) : null}
    </Dialog>
  )
}
