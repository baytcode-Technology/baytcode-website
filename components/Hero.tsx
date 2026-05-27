"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Code2,
  Layout,
  Smartphone,
  Sparkles,
  Globe,
  Database,
} from "lucide-react";
import { GradientBlob } from "@/components/ui/GradientBlob";

const floatingBadges = [
  { icon: Globe, label: "Web Apps", className: "left-[8%] top-[28%]" },
  { icon: Smartphone, label: "Mobile", className: "right-[6%] top-[32%]" },
  { icon: Database, label: "Cloud", className: "left-[12%] bottom-[22%]" },
  { icon: Code2, label: "APIs", className: "right-[10%] bottom-[26%]" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36"
    >
      <GradientBlob className="left-[-10%] top-[10%] h-72 w-72 bg-primary/25 sm:h-96 sm:w-96" />
      <GradientBlob
        className="right-[-5%] top-[20%] h-64 w-64 bg-brand-sky/20 sm:h-80 sm:w-80"
        delay={2}
      />
      <GradientBlob
        className="bottom-[5%] left-[30%] h-56 w-56 bg-very-light-blue"
        delay={4}
      />

      <div className="absolute inset-0 bg-gradient-to-b from-very-light-blue/80 via-white to-white" />

      <div className="container-wide relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 text-center lg:text-left"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-4 py-1.5 text-sm font-medium text-brand-navy shadow-soft backdrop-blur-sm"
            >
              <Sparkles className="h-4 w-4 text-primary" />
              Premium IT Solutions
            </motion.span>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-dark-gray sm:text-5xl lg:text-6xl">
              Building Modern Digital Solutions for{" "}
              <span className="text-gradient">Businesses</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-medium-gray lg:mx-0">
              BaytCode Technologies Pvt Ltd delivers scalable web, mobile, and IT
              solutions that help businesses grow faster in the digital world.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <a
                href="#services"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-accent px-8 py-4 text-sm font-semibold text-white shadow-glow transition-all hover:scale-[1.03] hover:bg-brand-navy sm:w-auto"
              >
                Our Services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex w-full items-center justify-center rounded-full border border-primary/30 bg-white/90 px-8 py-4 text-sm font-semibold text-brand-navy shadow-soft backdrop-blur-sm transition-all hover:scale-[1.03] hover:border-primary/50 sm:w-auto"
              >
                Contact Us
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto hidden h-[480px] w-full max-w-lg lg:block lg:max-w-none"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-primary/10 via-very-light-blue to-brand-sky/10" />

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/2 top-8 z-20 w-[85%] -translate-x-1/2"
            >
              <div className="glass-strong overflow-hidden rounded-3xl shadow-card">
                <div className="flex items-center gap-2 border-b border-white/60 bg-white/50 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-primary/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-brand-sky/50" />
                  <span className="h-2.5 w-2.5 rounded-full bg-very-light-blue" />
                  <span className="ml-2 text-xs text-medium-gray">
                    dashboard.baytcode.app
                  </span>
                </div>
                <div className="space-y-3 p-5">
                  <div className="h-3 w-3/4 rounded-full bg-brand-navy/10" />
                  <div className="grid grid-cols-3 gap-2">
                    {[1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className="h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-brand-sky/10"
                      />
                    ))}
                  </div>
                  <div className="h-24 rounded-2xl bg-gradient-to-r from-very-light-blue to-primary/10" />
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute -left-4 bottom-24 z-30 w-36"
            >
              <div className="glass rounded-3xl p-4 shadow-glow">
                <Layout className="mb-2 h-8 w-8 text-primary" />
                <p className="text-xs font-semibold text-brand-navy">Web Platform</p>
                <p className="mt-1 text-[10px] text-medium-gray">Modern stack</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-2 bottom-32 z-30 w-32"
            >
              <div className="rounded-[1.75rem] border-4 border-white bg-gradient-to-b from-brand-navy to-brand-sky p-3 shadow-card">
                <div className="aspect-[9/16] rounded-2xl bg-white/20 p-2">
                  <div className="h-full rounded-xl bg-white/30" />
                </div>
                <p className="mt-2 text-center text-[10px] font-medium text-white">
                  Mobile App
                </p>
              </div>
            </motion.div>

            {floatingBadges.map((badge, i) => (
              <motion.div
                key={badge.label}
                className={`absolute z-10 hidden sm:block ${badge.className}`}
                animate={{ y: [0, i % 2 === 0 ? -8 : 8, 0] }}
                transition={{
                  duration: 4 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-brand-navy shadow-soft">
                  <badge.icon className="h-3.5 w-3.5 text-primary" />
                  {badge.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:hidden"
        >
          {["Web Apps", "Mobile", "Cloud", "APIs"].map((label) => (
            <div
              key={label}
              className="glass rounded-2xl px-4 py-3 text-center text-xs font-medium text-brand-navy"
            >
              {label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
