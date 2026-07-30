"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { AI_AUTOMATION } from "@/lib/constants";
import { staggerContainer } from "@/lib/motion";
import { FadeIn } from "@/components/ui/FadeIn";
import { ServiceIcon } from "@/components/icons/ServiceIcon";
import { GradientBlob } from "@/components/ui/GradientBlob";

export function AiAutomation() {
  return (
    <section
      id="ai-automation"
      className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-very-light-blue/50 to-white"
    >
      <GradientBlob className="left-[-5%] top-1/3 h-72 w-72 bg-primary/15" />
      <GradientBlob
        className="right-[-8%] bottom-1/4 h-64 w-64 bg-brand-sky/15"
        delay={2}
      />

      <div className="container-wide relative">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn className="relative z-10">
            <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="h-4 w-4" />
              {AI_AUTOMATION.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-dark-gray sm:text-4xl">
              {AI_AUTOMATION.title}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-medium-gray">
              {AI_AUTOMATION.description}
            </p>
            <Link
              href="/#contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand-accent px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all hover:scale-[1.03] hover:bg-brand-navy"
            >
              Start Your AI Project
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="mt-10 hidden max-w-sm lg:block"
            >
              <div className="glass-strong overflow-hidden rounded-3xl shadow-card">
                <div className="flex items-center gap-2 border-b border-white/60 bg-white/50 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-sky/50" />
                  <span className="text-xs text-medium-gray">AI Assistant</span>
                </div>
                <div className="space-y-3 p-4">
                  <div className="rounded-2xl bg-very-light-blue px-3 py-2 text-xs text-medium-gray">
                    How can I automate my customer support?
                  </div>
                  <div className="ml-4 rounded-2xl border border-primary/20 bg-white/90 px-3 py-2 text-xs text-dark-gray">
                    I can help you build an AI chatbot with RAG for your docs...
                  </div>
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary/60" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary/40 [animation-delay:150ms]" />
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary/20 [animation-delay:300ms]" />
                  </div>
                </div>
              </div>
            </motion.div>
          </FadeIn>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid gap-4 sm:grid-cols-2"
          >
            {AI_AUTOMATION.capabilities.map((item, index) => (
              <motion.article
                key={item.title}
                variants={{
                  hidden: { opacity: 0, y: 24 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { delay: index * 0.08, duration: 0.5 },
                  },
                }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="group relative overflow-hidden rounded-3xl border border-white/80 bg-white/90 p-5 shadow-card transition-shadow hover:shadow-glow"
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/0 to-primary/5 opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="relative">
                  <div className="mb-4 inline-flex rounded-2xl bg-very-light-blue p-2.5 text-primary transition-colors group-hover:bg-primary/10">
                    <ServiceIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-dark-gray">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-medium-gray">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
