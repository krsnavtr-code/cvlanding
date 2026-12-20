"use client";

import React, { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CompliantFooter from "@/app/components/CompliantFooter";

export interface LpuProgramConfig {
  subdomain: string;
  program: string;
  shortCode: string;
  badge: string;
  heroTitlePrefix: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  chips: string[];
  stats: { val: string; label: string }[];
  qualifications: string[];
  interests: string[];
  specialisationsTitle: string;
  specialisations: { title: string; desc: string }[];
  semesters: { sem: string; tag: string; items: string[] }[];
  eligibilityText: string;
  eligibilityPoints: string[];
  fees: [string, string, string, string][];
  faqs: { q: string; a: string }[];
}

export default function LpuOnlineTemplate({ config }: { config: LpuProgramConfig }) {
  const router = useRouter();
  const [popupOpen, setPopupOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [popupStatus, setPopupStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [popupMessage, setPopupMessage] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPopupOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const submitLead = async (
    e: FormEvent<HTMLFormElement>,
    source: string,
    isPopup: boolean
  ) => {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);

    const payload = {
      name: String(form.get("name") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      email: String(form.get("email") || "").trim(),
      qualification: String(form.get("qualification") || "").trim(),
      specialisation: String(form.get("interest") || "").trim(),
      subdomain: config.subdomain,
      university: "LPU Online",
      program: config.program,
      source,
    };

    if (isPopup) {
      setPopupStatus("submitting");
      setPopupMessage("");
    } else {
      setFormStatus("submitting");
      setStatusMessage("");
    }

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error("Submission failed. Please try again.");
      }

      formEl.reset();
      setPopupOpen(false);
      router.push("/thank-you");
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Something went wrong.";
      if (isPopup) {
        setPopupStatus("error");
        setPopupMessage(msg);
      } else {
        setFormStatus("error");
        setStatusMessage(msg);
      }
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#1b2430] font-sans pb-20 sm:pb-0">
      {/* Top Bar */}
      <div className="bg-[#1b2430] border-t-4 border-[#f58220] text-white text-center py-2 px-3 text-xs sm:text-sm">
        LPU ONLINE • <b className="text-[#ffd15c]">Explore {config.program} programme details</b>
      </div>

      {/* Header */}
      <header className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 bg-white border-b border-slate-200">
        <a href="#overview" className="flex items-center min-w-0">
          <span className="text-xl sm:text-2xl font-black tracking-tight text-[#1b2430]">
            LPU <span className="text-[#f58220]">Online</span>{" "}
            <span className="text-xs font-bold text-slate-500 hidden sm:inline">
              | {config.shortCode} Programme
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="tel:+919266585858"
            className="bg-[#f58220] hover:bg-[#e07010] text-white font-extrabold text-xs sm:text-sm px-3 sm:px-4 py-2.5 rounded-md whitespace-nowrap transition-colors"
          >
            ☎ Call +91 92665 85858
          </a>
          <button
            type="button"
            onClick={() => setPopupOpen(true)}
            className="hidden md:inline-flex bg-[#1b2430] hover:bg-slate-800 text-white font-extrabold text-sm px-4 py-2.5 rounded-md whitespace-nowrap transition-colors cursor-pointer"
          >
            Apply Now
          </button>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-13 flex items-center gap-5 sm:gap-7 overflow-x-auto whitespace-nowrap text-xs sm:text-sm font-bold text-[#1b2430]">
          <a href="#overview" className="hover:text-[#f58220] shrink-0">
            Overview
          </a>
          <a href="#specialisations" className="hover:text-[#f58220] shrink-0">
            Specialisations
          </a>
          <a href="#curriculum" className="hover:text-[#f58220] shrink-0">
            Curriculum
          </a>
          <a href="#eligibility" className="hover:text-[#f58220] shrink-0">
            Eligibility
          </a>
          <a href="#fees" className="hover:text-[#f58220] shrink-0">
            Fees
          </a>
          <a href="#faq" className="hover:text-[#f58220] shrink-0">
            FAQs
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="overview"
        className="relative overflow-hidden bg-gradient-to-br from-[#1b2430] via-[#263242] to-[#3a2a1d] text-white py-12 sm:py-16"
      >
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-11 items-center relative z-10">
          <div>
            <div className="inline-block bg-white/10 border border-white/30 text-[#ffd15c] px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase">
              {config.badge}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.08] tracking-tight my-4 text-white">
              {config.heroTitlePrefix}{" "}
              <span className="text-[#f58220]">{config.heroTitleHighlight}</span>
            </h1>
            <p className="text-slate-200 text-base sm:text-lg max-w-[640px] leading-relaxed">
              {config.heroSubtitle}
            </p>

            <div className="flex flex-wrap gap-2.5 my-6">
              {config.chips.map((chip) => (
                <span
                  key={chip}
                  className="border border-white/25 bg-white/10 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium"
                >
                  {chip}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setPopupOpen(true)}
                className="bg-[#f58220] hover:bg-[#e07010] text-white px-5 py-3.5 rounded-lg font-extrabold text-sm sm:text-base cursor-pointer transition-colors"
              >
                Get Free Counselling →
              </button>
              <a
                href="#curriculum"
                className="bg-white/10 hover:bg-white/20 text-white px-5 py-3.5 rounded-lg font-extrabold text-sm sm:text-base border border-white/20 transition-colors"
              >
                Explore Curriculum
              </a>
            </div>
            <p className="text-xs text-white/80 mt-3">
              Free independent counselling • University fees are separate.
            </p>
          </div>

          {/* Hero Lead Form */}
          <div
            id="enquiry"
            className="bg-white text-[#1b2430] border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xl"
          >
            <h2 className="text-2xl font-black text-[#1b2430] mb-1">
              Get {config.shortCode} Admission Details
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              Share your details to receive information about eligibility, fees and admission.
            </p>

            <form
              onSubmit={(e) => submitLead(e, `Hero Form - ${config.program}`, false)}
              className="space-y-3"
            >
              <input
                name="name"
                placeholder="Full Name"
                required
                className="w-full px-3.5 py-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#f58220]"
              />
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="10-digit Mobile Number"
                required
                className="w-full px-3.5 py-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#f58220]"
              />
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                required
                className="w-full px-3.5 py-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#f58220]"
              />
              <select
                name="qualification"
                required
                className="w-full px-3.5 py-3 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#f58220]"
              >
                <option value="">Highest Qualification</option>
                {config.qualifications.map((q) => (
                  <option key={q}>{q}</option>
                ))}
              </select>
              <select
                name="interest"
                className="w-full px-3.5 py-3 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#f58220]"
              >
                <option value="">Area of Interest</option>
                {config.interests.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>

              {formStatus === "error" && (
                <p className="text-xs text-red-600 font-semibold">{statusMessage}</p>
              )}

              <button
                type="submit"
                disabled={formStatus === "submitting"}
                className="w-full bg-[#f58220] hover:bg-[#e07010] text-white font-extrabold py-3.5 rounded-lg text-base cursor-pointer transition-colors disabled:opacity-60"
              >
                {formStatus === "submitting" ? "Submitting..." : "Request a Call Back →"}
              </button>
              <p className="text-[11px] text-slate-500 pt-1">
                By submitting, you agree to be contacted regarding programme information.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="w-[min(1160px,92%)] mx-auto -mt-7 relative z-20">
        <div className="bg-white rounded-xl shadow-lg border border-slate-200 grid grid-cols-2 md:grid-cols-4 p-4 sm:p-5 gap-4">
          {config.stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center ${i < 3 ? "md:border-r md:border-slate-200" : ""}`}
            >
              <b className="block text-xl sm:text-2xl font-black text-[#f58220]">{stat.val}</b>
              <span className="text-xs text-slate-500">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Specialisations */}
      <section id="specialisations" className="py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-10">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#f58220]">
              Focus Areas
            </div>
            <h2 className="text-3xl font-black text-[#1b2430] mt-2">
              {config.specialisationsTitle}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {config.specialisations.map((sp) => (
              <div
                key={sp.title}
                className="bg-white border border-slate-200 rounded-xl p-5 text-center shadow-xs"
              >
                <b className="block text-[#1b2430] text-base mb-1">{sp.title}</b>
                <span className="text-xs text-slate-600">{sp.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="bg-slate-50 py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-10">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#f58220]">
              Semester Structure
            </div>
            <h2 className="text-3xl font-black text-[#1b2430] mt-2">
              {config.program} Curriculum Overview
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {config.semesters.map((s) => (
              <div
                key={s.sem}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <div className="bg-[#1b2430] text-white px-4 py-3 flex justify-between items-center text-sm font-extrabold">
                  <span>{s.sem}</span>
                  <span className="text-xs font-semibold text-[#ffd15c]">{s.tag}</span>
                </div>
                <ul className="p-4 space-y-1.5 text-xs sm:text-sm text-slate-600 list-disc pl-5">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section id="eligibility" className="py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#f58220]">
              Who can apply?
            </div>
            <h2 className="text-3xl font-black text-[#1b2430] mt-2 mb-3">
              {config.program} Eligibility
            </h2>
            <p className="text-sm text-slate-700 mb-4">{config.eligibilityText}</p>
            <ul className="space-y-2 text-sm text-slate-700">
              {config.eligibilityPoints.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-[#f58220] font-black">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
            <h3 className="text-lg font-bold text-[#1b2430] mb-1">
              Documents generally required
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Keep these documents ready for application and verification.
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              {[
                "Class 10 marksheet / certificate",
                "Class 12 marksheet / certificate",
                "Graduation marksheets (for PG programmes)",
                "Government-issued photo identity proof",
                "Recent passport-size photograph",
              ].map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <span className="text-[#f58220] font-black">✓</span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section id="fees" className="bg-slate-50 py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-8">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#f58220]">
              Fees &amp; Payment Options
            </div>
            <h2 className="text-3xl font-black text-[#1b2430] mt-2 mb-2">
              {config.program} Fee Structure
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl border border-slate-200">
            <table className="w-full border-collapse bg-white text-sm">
              <thead>
                <tr className="bg-[#1b2430] text-white text-left">
                  <th className="p-3.5 font-bold">Fee component</th>
                  <th className="p-3.5 font-bold">Per semester</th>
                  <th className="p-3.5 font-bold">Annual</th>
                  <th className="p-3.5 font-bold">Total programme</th>
                </tr>
              </thead>
              <tbody>
                {config.fees.map(([comp, sem, yr, total]) => (
                  <tr key={comp} className="border-t border-slate-200">
                    <td className="p-3.5">{comp}</td>
                    <td className="p-3.5">{sem}</td>
                    <td className="p-3.5">{yr}</td>
                    <td className="p-3.5 font-semibold">{total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="py-14 sm:py-16">
        <div className="w-[min(900px,92%)] mx-auto">
          <div className="text-center mb-8">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#f58220]">
              Frequently asked questions
            </div>
            <h2 className="text-3xl font-black text-[#1b2430] mt-2">{config.program} FAQs</h2>
          </div>

          <div className="space-y-3">
            {config.faqs.map((item) => (
              <details
                key={item.q}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5"
              >
                <summary className="font-bold text-[#1b2430] cursor-pointer text-sm sm:text-base">
                  {item.q}
                </summary>
                <p className="text-sm text-slate-600 mt-2">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Compliant Footer */}
      <CompliantFooter
        universityName="LPU Online"
        universityShortName="LPU Online"
        programName={config.program}
        partnershipType="general"
        theme="dark"
      />

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-2.5 flex gap-2.5 z-40 shadow-[0_-4px_18px_rgba(0,0,0,0.12)] sm:hidden">
        <a
          href={`https://wa.me/919266585858?text=${encodeURIComponent(
            `Hi, I want details about ${config.program}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-3 rounded-lg font-extrabold text-sm bg-[#16a765] text-white"
        >
          WhatsApp
        </a>
        <a
          href="tel:+919266585858"
          className="flex-1 text-center py-3 rounded-lg font-extrabold text-sm bg-[#f58220] text-white"
        >
          Call Now
        </a>
      </div>

      {/* Popup Modal */}
      {popupOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setPopupOpen(false)}
        >
          <div
            className="relative w-full max-w-[460px] bg-white rounded-2xl p-6 text-[#1b2430] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPopupOpen(false)}
              aria-label="Close popup"
              className="absolute right-3 top-3 w-8 h-8 rounded-full bg-slate-100 text-[#1b2430] font-bold text-lg cursor-pointer"
            >
              ×
            </button>
            <h2 className="text-2xl font-black text-[#1b2430] pr-8 mb-1">
              Get {config.program} Details
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              Leave your details and our counsellor will contact you.
            </p>
            <form
              onSubmit={(e) => submitLead(e, `Popup Form - ${config.program}`, true)}
              className="space-y-3"
            >
              <input
                name="name"
                placeholder="Full Name"
                required
                className="w-full px-3.5 py-3 border border-slate-300 rounded-lg text-sm"
              />
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="10-digit Mobile Number"
                required
                className="w-full px-3.5 py-3 border border-slate-300 rounded-lg text-sm"
              />
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                required
                className="w-full px-3.5 py-3 border border-slate-300 rounded-lg text-sm"
              />
              <select
                name="qualification"
                required
                className="w-full px-3.5 py-3 border border-slate-300 rounded-lg text-sm bg-white"
              >
                <option value="">Highest Qualification</option>
                {config.qualifications.map((q) => (
                  <option key={q}>{q}</option>
                ))}
              </select>
              <select
                name="interest"
                className="w-full px-3.5 py-3 border border-slate-300 rounded-lg text-sm bg-white"
              >
                <option value="">Area of Interest</option>
                {config.interests.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>

              {popupStatus === "error" && (
                <p className="text-xs text-red-600 font-semibold">{popupMessage}</p>
              )}

              <button
                type="submit"
                disabled={popupStatus === "submitting"}
                className="w-full bg-[#f58220] hover:bg-[#e07010] text-white font-extrabold py-3 rounded-lg text-sm cursor-pointer disabled:opacity-60"
              >
                {popupStatus === "submitting" ? "Submitting..." : "Request a Call Back"}
              </button>
              <p className="text-[11px] text-slate-500">
                By submitting, you agree to be contacted regarding programme information.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
