"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";
import { GradientBlob } from "@/components/ui/GradientBlob";
import { FadeIn } from "@/components/ui/FadeIn";
import { CONTACT_INFO } from "@/lib/constants";

/**
 * RFC 6068–friendly mailto: use encodeURIComponent (spaces as %20), not
 * application/x-www-form-urlencoded (+), so subjects/bodies show correctly
 * in mobile mail apps and Windows default handlers.
 */
function buildMailto(subject: string, body?: string) {
  const q = `subject=${encodeURIComponent(subject)}${
    body ? `&body=${encodeURIComponent(body)}` : ""
  }`;
  return `mailto:${CONTACT_INFO.email}?${q}`;
}

export function CTA() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked or unavailable */
    }
  };

  return (
    <section id="contact" className="section-padding relative">
      <div className="container-wide">
        <FadeIn>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/60 bg-gradient-to-br from-very-light-blue via-white to-primary/10 px-6 py-16 text-center shadow-card sm:px-12 sm:py-20 lg:px-16">
            <GradientBlob className="left-[10%] top-[20%] h-48  w-48 bg-primary/20" />
            <GradientBlob
              className="right-[15%] bottom-[10%] h-56 w-56 bg-brand-sky/15"
              delay={3}
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-3xl font-bold tracking-tight text-dark-gray sm:text-4xl lg:text-5xl"
              >
                Let&apos;s Build Your Next Digital Product
              </motion.h2>
              <p className="mx-auto mt-6 max-w-xl text-lg text-medium-gray">
                We help startups and businesses transform ideas into modern
                digital experiences.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href={buildMailto(
                    "New Project Inquiry - BaytCode",
                    "Hi BaytCode team,\r\n\r\nI would like to start a new project. Please share the next steps.\r\n\r\n"
                  )}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-accent px-8 py-4 text-sm font-semibold text-white shadow-glow transition-all hover:scale-[1.03] hover:bg-brand-navy sm:w-auto"
                >
                  Start Project
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={buildMailto(
                    "Contact BaytCode Team",
                    "Hi BaytCode team,\r\n\r\nI would like to get in touch regarding your services.\r\n\r\n"
                  )}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-semibold text-brand-navy transition-all hover:scale-[1.03] sm:w-auto"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  Contact Team
                </a>
              </div>

              <p className="mt-8 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm text-medium-gray">
                <span>
                  No mail app opens on this device? Email{" "}
                  <a
                    href={buildMailto("BaytCode inquiry")}
                    className="font-medium text-brand-accent underline-offset-2 hover:underline"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </span>
                <span className="hidden sm:inline" aria-hidden>
                  ·
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-primary/25 bg-white/80 px-3 py-1 text-xs font-medium text-brand-navy transition-colors hover:bg-very-light-blue"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-green-600" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy address
                    </>
                  )}
                </button>
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
