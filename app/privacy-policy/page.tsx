import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PrivacyPolicyContent } from "@/components/PrivacyPolicyContent";

export const metadata: Metadata = {
  title: "Privacy Policy | BaytCode Technologies",
  description:
    "Privacy Policy for BaytCode Technologies Pvt Ltd. Learn how we collect, use, and protect your personal information.",
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-b from-very-light-blue/50 via-white to-white pt-28 pb-16">
        <div className="container-wide section-padding !py-12">
          <div className="glass mx-auto max-w-3xl rounded-3xl border border-white/80 p-8 shadow-card sm:p-12">
            <PrivacyPolicyContent />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
