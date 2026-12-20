"use client";

import React, { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CompliantFooter from "@/app/components/CompliantFooter";

export default function GlaOnlineMbaPage() {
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
      subdomain: "glaonlinemba",
      university: "GLA University Online",
      program: "Online MBA",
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
    <div className="min-h-screen bg-white text-[#101820] font-sans pb-20 sm:pb-0">
      {/* Top Bar */}
      <div className="bg-[#28683c] border-t-4 border-[#62bd64] text-white text-center py-2 px-3 text-xs sm:text-sm">
        GLA ONLINE • <b className="text-[#ffe08a]">Explore the Online MBA programme</b>
      </div>

      {/* Header */}
      <header className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 bg-[#f8faf7] border-b border-[#e7ebef]">
        <a
          href="#overview"
          className="flex items-center min-w-0 max-w-[55%] sm:max-w-[340px]"
          aria-label="GLA University Online MBA"
        >
          <span className="text-xl sm:text-2xl font-black tracking-tight text-[#174b2a]">
            GLA <span className="text-[#28683c]">Online</span>{" "}
            <span className="text-xs font-bold text-[#66756a] block sm:inline">
              | MBA Programme
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href="tel:+919266585858"
            className="bg-[#e5bb43] hover:bg-[#d7b447] text-[#102719] font-extrabold text-xs sm:text-sm px-3 sm:px-4 py-2.5 rounded-md whitespace-nowrap transition-colors"
          >
            ☎ Call +91 92665 85858
          </a>
          <button
            type="button"
            onClick={() => setPopupOpen(true)}
            className="hidden md:inline-flex bg-[#28683c] hover:bg-[#174b2a] text-white font-extrabold text-sm px-4 py-2.5 rounded-md whitespace-nowrap transition-colors cursor-pointer"
          >
            Apply Now
          </button>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-[#e4e9ee] sticky top-0 z-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-13 flex items-center gap-5 sm:gap-7 overflow-x-auto whitespace-nowrap text-xs sm:text-sm font-bold text-[#285a35]">
          <a href="#overview" className="hover:text-[#174b2a] shrink-0">
            Programme Overview
          </a>
          <a href="#specialisations" className="hover:text-[#174b2a] shrink-0">
            Specialisations
          </a>
          <a href="#curriculum" className="hover:text-[#174b2a] shrink-0">
            Curriculum
          </a>
          <a href="#eligibility" className="hover:text-[#174b2a] shrink-0">
            Eligibility
          </a>
          <a href="#fees" className="hover:text-[#174b2a] shrink-0">
            Fees
          </a>
          <a href="#faq" className="hover:text-[#174b2a] shrink-0">
            FAQs
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#174a2a] via-[#28683c] to-[#36784a] text-white py-12 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-11 items-center relative z-10">
          <div>
            <div className="inline-block bg-white/10 border border-white/40 text-[#ffe08a] px-3.5 py-1.5 rounded-full text-xs font-extrabold tracking-wider uppercase">
              Online Postgraduate Programme
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black leading-[1.08] tracking-tight my-4 text-white">
              Advance your career with{" "}
              <span className="text-[#ffda70]">GLA Online MBA</span>
            </h1>
            <p className="text-[#f4f7f4] text-base sm:text-lg max-w-[640px] leading-relaxed">
              Build strategic, analytical and leadership capabilities through an online MBA designed
              for graduates and working professionals. Explore eight management specialisations and
              flexible online learning.
            </p>

            <div className="flex flex-wrap gap-3 my-6 text-sm">
              {[
                "2 Years • 4 Semesters",
                "Any-discipline graduates",
                "Live & recorded learning",
                "Career guidance",
              ].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <span className="text-[#ffda70] font-black">✓</span>
                  <span>{item}</span>
                </span>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setPopupOpen(true)}
              className="bg-[#f5bd2e] hover:bg-[#e5bb43] text-[#12291b] px-5 py-3.5 rounded-lg font-extrabold text-sm sm:text-base cursor-pointer transition-colors"
            >
              Get Free Counselling →
            </button>
            <p className="text-xs text-white/80 mt-3">
              Free independent counselling • University fees are separate.
            </p>

            <div className="flex flex-wrap gap-6 mt-6">
              {[
                { val: "2 Years", label: "Programme duration" },
                { val: "8", label: "Specialisations" },
                { val: "Online", label: "Learning mode" },
              ].map((fact) => (
                <div key={fact.label} className="border-l-2 border-[#f4b323] pl-3">
                  <strong className="block text-lg text-[#ffda70]">{fact.val}</strong>
                  <small className="text-white/90 text-xs">{fact.label}</small>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Lead Form */}
          <div
            id="enquiry"
            className="bg-white text-[#111820] border border-[#e0e6e9] rounded-2xl p-6 sm:p-8 shadow-2xl"
          >
            <h2 className="text-2xl font-black text-[#101820] mb-1">Request a Call Back</h2>
            <p className="text-sm text-[#45515f] mb-4">
              Get details about GLA Online MBA, eligibility, fees and specialisations.
            </p>

            <form
              onSubmit={(e) => submitLead(e, "Hero Form - GLA Online MBA", false)}
              className="space-y-3"
            >
              <input
                name="name"
                placeholder="Full Name"
                required
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#28683c]"
              />
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="10-digit Mobile Number"
                required
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#28683c]"
              />
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                required
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#28683c]"
              />
              <select
                name="qualification"
                required
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#28683c]"
              >
                <option value="">Highest Qualification</option>
                <option>Graduation Completed</option>
                <option>Final Year Graduation</option>
                <option>Postgraduate</option>
                <option>Other</option>
              </select>
              <select
                name="interest"
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#28683c]"
              >
                <option value="">Preferred Specialisation</option>
                <option>Banking &amp; Financial Services</option>
                <option>Business Analytics</option>
                <option>Operations Management</option>
                <option>Supply Chain Management</option>
                <option>Finance Management</option>
                <option>Human Resource Management</option>
                <option>Information Technology Management</option>
                <option>Marketing Management</option>
                <option>Need Guidance</option>
              </select>

              {formStatus === "error" && (
                <p className="text-xs text-red-600 font-semibold">{statusMessage}</p>
              )}

              <button
                type="submit"
                disabled={formStatus === "submitting"}
                className="w-full bg-[#f5bd2e] hover:bg-[#e5bb43] text-[#102719] font-extrabold py-3.5 rounded-lg text-base cursor-pointer transition-colors disabled:opacity-60"
              >
                {formStatus === "submitting" ? "Submitting..." : "Get Programme Details →"}
              </button>
              <p className="text-[11px] text-[#59636f] pt-1">
                By submitting, you agree to be contacted regarding programme information.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Specialisations */}
      <section id="specialisations" className="py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-10">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Choose your direction
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-2">
              8 Online MBA specialisations
            </h2>
            <p className="text-sm text-[#45515f]">
              Select a management domain that aligns with your interests and career direction.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Banking & Financial Services",
                desc: "Banking operations and financial services",
              },
              { title: "Business Analytics", desc: "Data-led business decisions" },
              {
                title: "Operations Management",
                desc: "Processes, quality and productivity",
              },
              { title: "Supply Chain Management", desc: "Procurement and logistics" },
              { title: "Finance Management", desc: "Financial planning and analysis" },
              {
                title: "Human Resource Management",
                desc: "People and organisational development",
              },
              {
                title: "Information Technology Management",
                desc: "Technology teams and digital change",
              },
              { title: "Marketing Management", desc: "Brand, market and customer strategy" },
            ].map((sp) => (
              <div
                key={sp.title}
                className="bg-white border border-[#dfe8dc] rounded-xl p-5 text-center shadow-xs"
              >
                <b className="block text-[#27683a] text-base mb-1">{sp.title}</b>
                <span className="text-xs text-[#45515f]">{sp.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="bg-[#f4f7f2] py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-10">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Learning structure
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-2">
              Online MBA curriculum overview
            </h2>
            <p className="text-sm text-[#45515f]">
              The programme is designed over two years and four semesters. Confirm exact subject
              titles from the current official syllabus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                sem: "Semester 1",
                tag: "Foundation",
                items: [
                  "Principles of Management",
                  "Managerial Economics",
                  "Accounting for Managers",
                  "Business Communication",
                  "Quantitative Techniques",
                ],
              },
              {
                sem: "Semester 2",
                tag: "Foundation",
                items: [
                  "Organisational Behaviour",
                  "Marketing Management",
                  "Financial Management",
                  "Human Resource Management",
                  "Operations Management",
                ],
              },
              {
                sem: "Semester 3",
                tag: "Specialisation",
                items: [
                  "Strategic Management",
                  "Research Methods",
                  "Specialisation core subjects",
                  "Business analytics / domain electives",
                  "Applied case-based learning",
                ],
              },
              {
                sem: "Semester 4",
                tag: "Application",
                items: [
                  "International Business",
                  "Advanced specialisation subjects",
                  "Capstone / project work",
                  "Contemporary management topics",
                  "Programme completion requirements",
                ],
              },
            ].map((s) => (
              <div
                key={s.sem}
                className="bg-white border border-[#dfe8dc] rounded-xl overflow-hidden"
              >
                <div className="bg-[#174b2a] text-white px-4 py-3 flex justify-between items-center text-sm font-extrabold">
                  <span>{s.sem}</span>
                  <span className="text-xs font-semibold text-[#ffe08a]">{s.tag}</span>
                </div>
                <ul className="p-4 space-y-1.5 text-xs sm:text-sm text-[#45515f] list-disc pl-5">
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
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Who can apply?
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-3">
              GLA Online MBA eligibility
            </h2>
            <p className="text-sm text-[#28323d] mb-4">
              GLA Online states that candidates must hold a bachelor&apos;s degree from a
              recognised university in any discipline to be eligible for the Online MBA.
            </p>
            <ul className="space-y-2 text-sm text-[#28323d]">
              {[
                "Bachelor's degree from a recognised university.",
                "Graduates from any discipline may apply under the published eligibility statement.",
                "Applicants must submit academic documents for verification.",
                "Final eligibility and admission approval are subject to university verification.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-[#347d46] font-black">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#dfe8dc] rounded-xl p-6 shadow-xs">
            <h3 className="text-lg font-bold text-[#174b2a] mb-1">
              Documents generally required
            </h3>
            <p className="text-xs text-[#45515f] mb-4">
              Keep these documents ready; the university may request additional items during
              application.
            </p>
            <ul className="space-y-2 text-sm text-[#28323d]">
              {[
                "Class 10 marksheet / certificate",
                "Class 12 marksheet / certificate",
                "Graduation marksheets and degree / provisional certificate",
                "Government-issued photo identity proof",
                "Recent passport-size photograph",
                "Active mobile number and email address",
              ].map((doc) => (
                <li key={doc} className="flex items-start gap-2.5">
                  <span className="text-[#347d46] font-black">✓</span>
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section id="fees" className="bg-[#f4f7f2] py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-8">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Fees &amp; payment options
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-2">
              GLA Online MBA fee structure
            </h2>
            <p className="text-sm text-[#45515f]">
              Confirm the latest applicable amount and offer directly with GLA Online before
              payment.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#dfe8dc]">
            <table className="w-full border-collapse bg-white text-sm">
              <thead>
                <tr className="bg-[#174b2a] text-white text-left">
                  <th className="p-3.5 font-bold">Fee component</th>
                  <th className="p-3.5 font-bold">Semester plan</th>
                  <th className="p-3.5 font-bold">Annual plan</th>
                  <th className="p-3.5 font-bold">Total programme</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Registration fee (one-time)", "Rs 500", "Rs 500", "Rs 500"],
                  ["Alumni fee (one-time)", "Rs 1,800", "Rs 1,800", "Rs 1,800"],
                  ["Tuition fee", "Rs 24,250", "Rs 48,500", "Rs 97,000"],
                  ["Examination fee", "Rs 1,500 / sem", "Rs 3,000 / yr", "Rs 6,000"],
                ].map(([comp, sem, yr, total]) => (
                  <tr key={comp} className="border-t border-[#dfe8dc]">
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
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Frequently asked questions
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2">GLA Online MBA FAQs</h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: "What is the duration of GLA Online MBA?",
                a: "The programme typically spans two years and is organised into four semesters.",
              },
              {
                q: "What is the eligibility for GLA Online MBA?",
                a: "Candidates must hold a bachelor's degree from a recognised university in any discipline, subject to final university verification.",
              },
              {
                q: "Which specialisations are available?",
                a: "Banking and Financial Services, Business Analytics, Operations Management, Supply Chain Management, Finance Management, Human Resource Management, Information Technology Management and Marketing Management.",
              },
              {
                q: "What is the total fee?",
                a: "The official programme page lists tuition fee of Rs 97,000 for the full programme, plus registration, alumni and examination fee components.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="bg-white border border-[#dfe8dc] rounded-xl p-4 sm:p-5"
              >
                <summary className="font-bold text-[#174b2a] cursor-pointer text-sm sm:text-base">
                  {item.q}
                </summary>
                <p className="text-sm text-[#45515f] mt-2">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Compliant Footer */}
      <CompliantFooter
        universityName="GLA University Online"
        universityShortName="GLA Online"
        programName="Online MBA Programme"
        partnershipType="general"
        theme="dark"
      />

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-2.5 flex gap-2.5 z-40 shadow-[0_-4px_18px_rgba(0,0,0,0.12)] sm:hidden">
        <a
          href="https://wa.me/919266585858?text=Hi%2C%20I%20want%20details%20about%20GLA%20Online%20MBA"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-3 rounded-lg font-extrabold text-sm bg-[#16a765] text-white"
        >
          WhatsApp
        </a>
        <a
          href="tel:+919266585858"
          className="flex-1 text-center py-3 rounded-lg font-extrabold text-sm bg-[#28683c] text-white"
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
            className="relative w-full max-w-[460px] bg-white rounded-2xl p-6 text-[#111820] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPopupOpen(false)}
              aria-label="Close popup"
              className="absolute right-3 top-3 w-8 h-8 rounded-full bg-[#eef2ef] text-[#18251d] font-bold text-lg cursor-pointer"
            >
              ×
            </button>
            <h2 className="text-2xl font-black text-[#102d20] pr-8 mb-1">
              Get GLA Online MBA Details
            </h2>
            <p className="text-sm text-[#45515f] mb-4">
              Leave your details and our counsellor will contact you.
            </p>
            <form
              onSubmit={(e) => submitLead(e, "Popup Form - GLA Online MBA", true)}
              className="space-y-3"
            >
              <input
                name="name"
                placeholder="Full Name"
                required
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm"
              />
              <input
                name="phone"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                maxLength={10}
                placeholder="10-digit Mobile Number"
                required
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm"
              />
              <input
                name="email"
                type="email"
                placeholder="Email Address"
                required
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm"
              />
              <select
                name="qualification"
                required
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm bg-white"
              >
                <option value="">Highest Qualification</option>
                <option>Class 12</option>
                <option>Graduate</option>
                <option>Postgraduate</option>
                <option>Other</option>
              </select>
              <select
                name="interest"
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm bg-white"
              >
                <option value="">Area of Interest</option>
                <option>Programme details</option>
                <option>Eligibility</option>
                <option>Fees and scholarships</option>
                <option>Admission counselling</option>
              </select>

              {popupStatus === "error" && (
                <p className="text-xs text-red-600 font-semibold">{popupMessage}</p>
              )}

              <button
                type="submit"
                disabled={popupStatus === "submitting"}
                className="w-full bg-[#f5bd2e] hover:bg-[#e5bb43] text-[#102719] font-extrabold py-3 rounded-lg text-sm cursor-pointer disabled:opacity-60"
              >
                {popupStatus === "submitting" ? "Submitting..." : "Request a Call Back"}
              </button>
              <p className="text-[11px] text-[#59636f]">
                By submitting, you agree to be contacted regarding programme information.
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
