"use client";

import React, { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CompliantFooter from "@/app/components/CompliantFooter";

export default function GlaOnlineBbaPage() {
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
      subdomain: "glaonlinebba",
      university: "GLA University Online",
      program: "Online BBA",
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
        GLA UNIVERSITY • <b className="text-[#ffe08a]">Explore Online BBA programme details</b>
      </div>

      {/* Header */}
      <header className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 bg-[#f8faf7] border-b border-[#e7ebef]">
        <a
          href="#overview"
          className="flex items-center min-w-0 max-w-[55%] sm:max-w-[340px]"
          aria-label="GLA University Online BBA"
        >
          <span className="text-xl sm:text-2xl font-black tracking-tight text-[#174b2a]">
            GLA <span className="text-[#28683c]">Online</span>{" "}
            <span className="text-xs font-bold text-[#66756a] block sm:inline">
              | BBA Programme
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
            Enquire Now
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
              Undergraduate Online Programme
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black leading-[1.08] tracking-tight my-4 text-white">
              Build your business foundation with{" "}
              <span className="text-[#ffda70]">GLA Online BBA</span>
            </h1>
            <p className="text-[#f4f7f4] text-base sm:text-lg max-w-[640px] leading-relaxed">
              Start your journey in business and management with a flexible undergraduate programme
              covering marketing, finance, human resources, economics and core business functions.
            </p>

            <div className="flex flex-wrap gap-2.5 my-6">
              {[
                "3 Years • 6 Semesters",
                "10+2 Any Stream",
                "Four Specialisation Areas",
                "Online Learning",
              ].map((chip) => (
                <span
                  key={chip}
                  className="border border-white/30 bg-white/10 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium"
                >
                  {chip}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setPopupOpen(true)}
                className="bg-[#f5bd2e] hover:bg-[#e5bb43] text-[#12291b] px-5 py-3.5 rounded-lg font-extrabold text-sm sm:text-base cursor-pointer transition-colors"
              >
                Get Free Counselling →
              </button>
              <a
                href="#curriculum"
                className="bg-[#174b2a] hover:bg-[#10361e] text-white px-5 py-3.5 rounded-lg font-extrabold text-sm sm:text-base border border-white/20 transition-colors"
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
            className="bg-white text-[#111820] border border-[#e0e6e9] rounded-2xl p-6 sm:p-8 shadow-2xl"
          >
            <h2 className="text-2xl font-black text-[#101820] mb-1">
              Get BBA Admission Details
            </h2>
            <p className="text-sm text-[#45515f] mb-4">
              Submit your details to receive information about eligibility, fees, specialisations
              and admissions.
            </p>

            <form
              onSubmit={(e) => submitLead(e, "Hero Form - GLA Online BBA", false)}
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
                <option value="">Current Qualification</option>
                <option>Class 12 Passed</option>
                <option>Class 12 Appearing</option>
                <option>Diploma / Equivalent</option>
                <option>Other</option>
              </select>
              <select
                name="interest"
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#28683c]"
              >
                <option value="">Preferred Specialisation</option>
                <option>Marketing Management</option>
                <option>Finance Management</option>
                <option>Human Resource Management</option>
                <option>Business Logistics &amp; Supply Chain Management</option>
                <option>Need Counselling</option>
              </select>

              {formStatus === "error" && (
                <p className="text-xs text-red-600 font-semibold">{statusMessage}</p>
              )}

              <button
                type="submit"
                disabled={formStatus === "submitting"}
                className="w-full bg-[#f5bd2e] hover:bg-[#e5bb43] text-[#102719] font-extrabold py-3.5 rounded-lg text-base cursor-pointer transition-colors disabled:opacity-60"
              >
                {formStatus === "submitting" ? "Submitting..." : "Request a Call Back →"}
              </button>
              <p className="text-[11px] text-[#59636f] pt-1">
                By submitting, you agree to be contacted regarding programme information.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="w-[min(1160px,92%)] mx-auto -mt-7 relative z-20">
        <div className="bg-white rounded-xl shadow-lg border border-[#dfe8dc] grid grid-cols-2 md:grid-cols-4 p-4 sm:p-5 gap-4">
          {[
            { val: "3 Years", label: "Programme duration" },
            { val: "6", label: "Semesters" },
            { val: "10+2", label: "Entry qualification" },
            { val: "Online", label: "Learning mode" },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center ${
                i < 3 ? "md:border-r md:border-[#dfe8dc]" : ""
              }`}
            >
              <b className="block text-xl sm:text-2xl font-black text-[#27683a]">
                {stat.val}
              </b>
              <span className="text-xs text-[#66756a]">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Specialisations */}
      <section id="specialisations" className="py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-10">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Choose your direction
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-2">
              4 BBA specialisation areas
            </h2>
            <p className="text-sm text-[#45515f]">
              Explore a focused area of business according to your interests and future career
              goals.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                title: "Marketing Management",
                desc: "Branding, customer behaviour, sales and market development",
              },
              {
                title: "Finance Management",
                desc: "Accounting, budgeting and financial decision-making",
              },
              {
                title: "Human Resource Management",
                desc: "Recruitment, people management and organisational development",
              },
              {
                title: "Business Logistics & Supply Chain",
                desc: "Procurement, inventory, logistics and distribution",
              },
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
              Six-semester structure
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-2">
              GLA Online BBA curriculum overview
            </h2>
            <p className="text-sm text-[#45515f]">
              Based on the published GLA Online BBA brochure. Electives and course sequencing should
              be checked against the latest syllabus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                sem: "Semester 1",
                tag: "Foundation",
                items: [
                  "Management Concepts & Practices",
                  "Fundamentals of Accounting",
                  "Managerial Economics",
                  "Business Mathematics",
                  "Fundamentals of Computer & Data Handling",
                  "Business Acumen – I",
                ],
              },
              {
                sem: "Semester 2",
                tag: "Core learning",
                items: [
                  "Organisational Behaviour",
                  "Management Accounting",
                  "Business Statistics",
                  "Business Ethics & Values",
                  "Remedial English",
                  "Practical of Computer Applications",
                  "Business Acumen – II",
                ],
              },
              {
                sem: "Semester 3",
                tag: "Business functions",
                items: [
                  "Marketing Management",
                  "Production & Operations Management",
                  "Business Communication",
                  "Patent and Copyright Law",
                  "Legal & Regulatory Framework of Business",
                  "Environmental Studies",
                  "Business Acumen – III",
                ],
              },
              {
                sem: "Semester 4",
                tag: "Applied management",
                items: [
                  "Fundamentals of Banking and Insurance",
                  "Business Research",
                  "Financial Management",
                  "Human Resource Management",
                  "Consumer Protection Laws",
                  "Company Laws",
                  "Business Acumen – IV",
                ],
              },
              {
                sem: "Semester 5",
                tag: "Specialisation",
                items: [
                  "International Business Management",
                  "Specialisation Elective 1 – Group A",
                  "Specialisation Elective 2 – Group A",
                  "Specialisation Elective 1 – Group B",
                  "Specialisation Elective 2 – Group B",
                  "Business Acumen – V",
                ],
              },
              {
                sem: "Semester 6",
                tag: "Project & electives",
                items: [
                  "Corporate Strategic Management",
                  "Specialisation Elective 3 – Group A",
                  "Specialisation Elective 4 – Group A",
                  "Specialisation Elective 3 – Group B",
                  "Specialisation Elective 4 – Group B",
                  "Project Report and Presentation",
                  "Business Acumen – VI",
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
              GLA Online BBA eligibility
            </h2>
            <p className="text-sm text-[#28323d] mb-4">
              Applicants should have completed Class 12 (10+2) or an equivalent qualification from a
              recognised board. Students from any academic stream may apply.
            </p>
            <ul className="space-y-2 text-sm text-[#28323d]">
              {[
                "10+2 or equivalent qualification from a recognised board.",
                "Applicants from Arts, Commerce, Science or vocational streams may apply.",
                "Academic documents must be submitted for verification.",
                "Final eligibility and admission approval are determined by the university.",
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
              Keep these documents ready for the application and verification process.
            </p>
            <ul className="space-y-2 text-sm text-[#28323d]">
              {[
                "Class 10 marksheet / certificate",
                "Class 12 marksheet / certificate",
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
              GLA Online BBA fee structure
            </h2>
            <p className="text-sm text-[#45515f]">
              Confirm the final payable amount and applicable benefits with the university before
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
                  ["Tuition fee", "Rs 14,750", "Rs 29,500", "Rs 88,500"],
                  ["Examination fee", "Rs 1,500 / sem", "Rs 3,000 / yr", "Rs 9,000"],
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
            <h2 className="text-3xl font-black text-[#174b2a] mt-2">GLA Online BBA FAQs</h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: "What is the duration of GLA Online BBA?",
                a: "The programme is designed for three years across six semesters.",
              },
              {
                q: "What is the eligibility for Online BBA?",
                a: "Applicants should have passed 10+2 or equivalent from a recognised board. Students from any stream may apply, subject to current university rules.",
              },
              {
                q: "Which specialisations are available?",
                a: "Marketing Management, Finance Management, Human Resource Management, and Business Logistics & Supply Chain Management.",
              },
              {
                q: "Can I pursue an MBA after BBA?",
                a: "Yes, BBA graduates may apply for postgraduate programmes such as MBA, subject to the eligibility criteria of the institution and programme.",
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
        programName="Online BBA Programme"
        partnershipType="general"
        theme="dark"
      />

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-2.5 flex gap-2.5 z-40 shadow-[0_-4px_18px_rgba(0,0,0,0.12)] sm:hidden">
        <a
          href="https://wa.me/919266585858?text=Hi%2C%20I%20want%20details%20about%20GLA%20Online%20BBA"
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
              Get GLA Online BBA Details
            </h2>
            <p className="text-sm text-[#45515f] mb-4">
              Leave your details and our counsellor will contact you.
            </p>
            <form
              onSubmit={(e) => submitLead(e, "Popup Form - GLA Online BBA", true)}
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
