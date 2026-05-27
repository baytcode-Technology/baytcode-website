"use client";

import { motion } from "framer-motion";
import { WHY_CHOOSE_US } from "@/lib/constants";
import { FadeIn } from "@/components/ui/FadeIn";
import { ServiceIcon } from "@/components/icons/ServiceIcon";

export function WhyChooseUs() {
  return (
    <section className="section-padding relative">
      <div className="container-wide">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Our Advantage
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-dark-gray sm:text-4xl">
            Why Choose Us
          </h2>
          <p className="mt-4 text-lg text-medium-gray">
            We combine enterprise-grade reliability with startup agility to
            deliver exceptional results.
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US.map((item, index) => (
            <FadeIn key={item.title} delay={index * 0.08}>
              <motion.div
                whileHover={{ scale: 1.02, y: -4 }}
                className="flex h-full gap-5 rounded-3xl border border-white/80 bg-gradient-to-br from-white to-very-light-blue/50 p-6 shadow-card transition-shadow hover:shadow-glow"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <ServiceIcon name={item.icon} className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-dark-gray">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-medium-gray">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
