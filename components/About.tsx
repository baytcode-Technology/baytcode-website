"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Building2, Shield, Target } from "lucide-react";
import { ABOUT_FEATURES } from "@/lib/constants";
import { FadeIn } from "@/components/ui/FadeIn";

const featureIcons = [Building2, Target, Shield, CheckCircle2];

export function About() {
  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden bg-gradient-to-b from-white via-very-light-blue/40 to-white"
    >
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-navy via-brand-sky to-primary shadow-card">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.2),transparent_50%)]" />
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full border border-white/10"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-white">
                <Building2 className="mb-4 h-16 w-16 opacity-90" strokeWidth={1.25} />
                <p className="text-2xl font-bold">BaytCode</p>
                <p className="mt-2 max-w-xs text-sm text-white/80">
                  Innovating digital experiences for forward-thinking businesses
                </p>
                <div className="mt-8 flex gap-3">
                  {["Web", "Mobile", "Cloud"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/15 px-4 py-1.5 text-xs font-medium backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="order-1 lg:order-2">
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              About Us
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-dark-gray sm:text-4xl">
              Who We Are
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-medium-gray">
              BaytCode Technologies Pvt Ltd is an IT service provider focused on
              delivering innovative digital products and scalable business
              solutions. We specialize in creating modern web platforms, mobile
              applications, and custom software tailored to client needs.
            </p>

            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {ABOUT_FEATURES.map((feature, i) => {
                const Icon = featureIcons[i] ?? CheckCircle2;
                return (
                  <li
                    key={feature}
                    className="flex items-center gap-3 rounded-2xl border border-primary/10 bg-white/80 px-4 py-3 shadow-soft"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-very-light-blue text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-dark-gray">
                      {feature}
                    </span>
                  </li>
                );
              })}
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
