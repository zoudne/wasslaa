"use client"

import { motion } from "framer-motion"
import { siteServices } from "@/lib/site-services"
import { useServiceDialog } from "@/components/service-dialog-provider"

export function ServicesSection() {
  const { openService } = useServiceDialog()

  return (
    <section id="services" className="py-24 px-4 bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="typo-1 text-foreground mb-6">خدماتنا</h2>
          <p className="typo-3 mx-auto max-w-2xl text-muted-foreground">
            نخلي منتجك نجم السوشيال ميديا
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteServices.map((service, index) => (
            <motion.div
              key={service.title}
              role="button"
              tabIndex={0}
              aria-label={`تفاصيل خدمة ${service.title}`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => openService(service)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault()
                  openService(service)
                }
              }}
              className="group w-full cursor-pointer rounded-2xl border border-border bg-card p-8 text-start shadow-lg transition-all duration-300 hover:border-primary hover:shadow-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <motion.div
                className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary group-hover:scale-110 transition-all duration-300"
                whileHover={{ rotate: 5 }}
              >
                <service.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
              </motion.div>
              <h3 className="typo-2 text-foreground mb-4 md:mb-5">{service.title}</h3>
              <p className="typo-3 mb-3 font-semibold text-primary">{service.tagline}</p>
              <p className="typo-3 text-muted-foreground">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
