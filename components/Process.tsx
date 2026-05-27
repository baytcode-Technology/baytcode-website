"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import { FadeIn } from "@/components/ui/FadeIn";

export function Process() {
  return (
    <section
      id="process"
      className="section-padding relative overflow-hidden bg-very-light-blue/50"
    >
      <div className="container-wide">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            How We Work
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-dark-gray sm:text-4xl">
            Our Process
          </h2>
          <p className="mt-4 text-lg text-medium-gray">
            A proven workflow that transforms your vision into a polished
            digital product.
          </p>
        </FadeIn>

        <div className="relative mt-16">
          <div
            className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-brand-sky to-primary/30 lg:left-1/2 lg:block lg:-translate-x-px"
            aria-hidden
          />

          <div className="space-y-8 lg:space-y-12">
            {PROCESS_STEPS.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <FadeIn key={step.title} delay={index * 0.1}>
                  <div
                    className={`relative hidden gap-6 lg:flex lg:items-center ${
                      isEven ? "lg:flex-row" : "lg:flex-row-reverse"
                    }`}
                  >
                    <div className="lg:w-1/2" />
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className={`relative z-10 w-[calc(50%-2rem)] rounded-3xl border border-white/80 bg-white/95 p-6 shadow-card backdrop-blur-sm ${
                        isEven ? "lg:mr-auto" : "lg:ml-auto"
                      }`}
                    >
                      <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-brand-accent">
                        Step {step.step}
                      </span>
                      <h3 className="mt-3 text-xl font-semibold text-dark-gray">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-medium-gray">
                        {step.description}
                      </p>
                    </motion.div>

                    <div
                      className="absolute left-1/2 top-8 z-20 hidden h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-primary shadow-glow lg:block"
                      aria-hidden
                    />
                  </div>

                    <div className="relative flex items-start gap-4 lg:hidden">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-white shadow-glow">
                        {step.step}
                      </div>
                      <div className="flex-1 rounded-3xl border border-white/80 bg-white p-5 shadow-card">
                        <h3 className="font-semibold text-dark-gray">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm text-medium-gray">
                          {step.description}
                        </p>
                      </div>
                    </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
