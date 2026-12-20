"use client";

import Link from "next/link";
import CompliantFooter from "@/app/components/CompliantFooter";

export default function LpuOnlineBcaThankYou() {
  return (
    <div className="min-h-screen bg-slate-50 text-[#1b2430] font-sans flex flex-col justify-between">
      <header className="bg-[#1b2430] shadow-md">
        <div className="w-[min(1160px,92%)] mx-auto h-[68px] flex items-center justify-between">
          <Link href="/" className="text-lg sm:text-xl font-black text-white">
            LPU <span className="text-[#f58220]">Online BCA</span>
          </Link>
          <Link href="/" className="text-xs sm:text-sm font-bold text-white/85 hover:text-white">
            ← Back to Programme
          </Link>
        </div>
      </header>
      <main className="w-[min(880px,92%)] mx-auto py-12 sm:py-16 my-auto">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-6 sm:p-10 text-center">
          <div className="w-16 h-16 rounded-full bg-orange-100 text-[#f58220] flex items-center justify-center mx-auto mb-5 text-3xl font-black">
            ✓
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-[#1b2430] mb-3">
            Thank You for Your Enquiry!
          </h1>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto mb-8">
            We have received your details for <strong>LPU Online BCA</strong>. An independent
            counsellor will reach out shortly.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:+919266585858"
              className="bg-[#f58220] text-white font-extrabold px-6 py-3 rounded-lg text-sm"
            >
              Call +91 92665 85858
            </a>
            <Link
              href="/"
              className="border border-slate-200 text-[#1b2430] font-bold px-6 py-3 rounded-lg text-sm"
            >
              Back to Page
            </Link>
          </div>
        </div>
      </main>
      <CompliantFooter
        universityName="LPU Online"
        universityShortName="LPU Online"
        programName="Online BCA Programme"
        partnershipType="general"
        theme="dark"
      />
    </div>
  );
}
