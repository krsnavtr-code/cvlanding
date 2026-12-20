"use client";

import Link from "next/link";
import CompliantFooter from "@/app/components/CompliantFooter";

export default function GlaOnlineBcaThankYou() {
  return (
    <div className="min-h-screen bg-[#f4f7f2] text-[#101820] font-sans flex flex-col justify-between">
      <header className="bg-[#174b2a] shadow-md">
        <div className="w-[min(1160px,92%)] mx-auto h-[68px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="text-lg sm:text-xl font-black text-white">
              GLA <span className="text-[#ffe08a]">Online BCA</span>
            </Link>
            <div className="h-6 w-px bg-white/20 hidden sm:block" />
            <div className="hidden sm:flex flex-col">
              <span className="text-xs font-black text-white leading-tight">
                College<span className="text-[#ffe08a]">Vihar</span>
              </span>
              <span className="text-[10px] text-[#ffe08a] font-bold">
                Independent Counselling Platform
              </span>
            </div>
          </div>
          <Link
            href="/"
            className="text-xs sm:text-sm font-bold text-white/85 hover:text-white"
          >
            ← Back to Programme
          </Link>
        </div>
      </header>

      <main className="w-[min(880px,92%)] mx-auto py-12 sm:py-16 my-auto">
        <div className="bg-white rounded-3xl border border-[#dfe8dc] shadow-xl p-6 sm:p-10 md:p-12 text-center">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-[#28683c] flex items-center justify-center mx-auto mb-5 text-3xl font-black">
            ✓
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-[#174b2a] mb-3">
            Thank You for Your Enquiry!
          </h1>
          <p className="text-sm sm:text-base text-[#45515f] max-w-xl mx-auto mb-8">
            We have received your details for <strong>GLA Online BCA</strong>. An independent
            counsellor will reach out shortly with eligibility, fee structure, and admission
            guidance.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:+919266585858"
              className="bg-[#f5bd2e] hover:bg-[#e5bb43] text-[#102719] font-extrabold px-6 py-3 rounded-lg text-sm"
            >
              Call +91 92665 85858
            </a>
            <a
              href="https://wa.me/919266585858?text=Hi%2C%20I%20submitted%20an%20enquiry%20for%20GLA%20Online%20BCA"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#16a765] hover:bg-[#128f55] text-white font-extrabold px-6 py-3 rounded-lg text-sm"
            >
              Chat on WhatsApp
            </a>
            <Link
              href="/"
              className="border border-[#dfe8dc] text-[#174b2a] font-bold px-6 py-3 rounded-lg text-sm hover:bg-[#f4f7f2]"
            >
              Back to Page
            </Link>
          </div>
        </div>
      </main>

      <CompliantFooter
        universityName="GLA University Online"
        universityShortName="GLA Online"
        programName="Online BCA Programme"
        partnershipType="general"
        theme="dark"
      />
    </div>
  );
}
