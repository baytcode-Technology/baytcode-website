"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { staggerContainer } from "@/lib/motion";
import { FadeIn } from "@/components/ui/FadeIn";
import { ServiceIcon } from "@/components/icons/ServiceIcon";
import { GradientBlob } from "@/components/ui/GradientBlob";

export function Services() {
  return (
    <section id="services" className="section-padding relative overflow-hidden">
      <GradientBlob className="right-[-8%] top-1/4 h-80 w-80 bg-primary/15" />

      <div className="container-wide relative">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            What We Offer
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-dark-gray sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-medium-gray">
            End-to-end digital services crafted with precision, scalability, and
            your business goals in mind.
          </p>
        </FadeIn>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service, index) => (
            <motion.article
              key={service.title}
              variants={{
                hidden: { opacity: 0, y: 24 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { delay: index * 0.06, duration: 0.5 },
                },
              }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group relative overflow-hidden rounded-3xl border border-white/80 bg-white/90 p-6 shadow-card transition-shadow hover:shadow-glow"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 transition-opacity group-hover:opacity-100" />
              <div className="relative">
                <div className="mb-5 inline-flex rounded-2xl bg-very-light-blue p-3 text-primary transition-colors group-hover:bg-primary/10 group-hover:shadow-glow">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-dark-gray">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-medium-gray">
                  {service.description}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
