"use client";

import React, { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CompliantFooter from "@/app/components/CompliantFooter";

export default function GlaOnlineBcaPage() {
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
      subdomain: "glaonlinebca",
      university: "GLA University Online",
      program: "Online BCA",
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
        GLA UNIVERSITY • <b className="text-[#ffe08a]">Explore Online BCA programme details</b>
      </div>

      {/* Header */}
      <header className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 bg-[#f8faf7] border-b border-[#e7ebef]">
        <a
          href="#overview"
          className="flex items-center min-w-0 max-w-[55%] sm:max-w-[340px]"
          aria-label="GLA University Online BCA"
        >
          <span className="text-xl sm:text-2xl font-black tracking-tight text-[#174b2a]">
            GLA <span className="text-[#28683c]">Online</span>{" "}
            <span className="text-xs font-bold text-[#66756a] block sm:inline">
              | BCA Programme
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
          <a href="#skills" className="hover:text-[#174b2a] shrink-0">
            What You Learn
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
              Online Undergraduate Programme
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black leading-[1.08] tracking-tight my-4 text-white">
              Build your tech career with{" "}
              <span className="text-[#ffda70]">GLA Online BCA</span>
            </h1>
            <p className="text-[#f4f7f4] text-base sm:text-lg max-w-[640px] leading-relaxed">
              Learn programming, databases, networking, web technologies and emerging IT concepts
              through a flexible three-year online undergraduate programme.
            </p>

            <div className="flex flex-wrap gap-2.5 my-6">
              {[
                "3 Years • 6 Semesters",
                "10+2 Any Stream",
                "No Prior Coding Needed",
                "Self-Paced + Live Support",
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
              Get BCA Admission Details
            </h2>
            <p className="text-sm text-[#45515f] mb-4">
              Share your details to receive information about eligibility, fees and admission.
            </p>

            <form
              onSubmit={(e) => submitLead(e, "Hero Form - GLA Online BCA", false)}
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
                <option>Class 12</option>
                <option>Diploma</option>
                <option>Graduate</option>
                <option>Other</option>
              </select>
              <select
                name="interest"
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#28683c]"
              >
                <option value="">Area of Interest</option>
                <option>Programming &amp; Software</option>
                <option>Web Development</option>
                <option>Cloud &amp; Cybersecurity</option>
                <option>Data Science Basics</option>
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
            { val: "₹99,800*", label: "Listed fee components" },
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

      {/* Learning Outcomes */}
      <section id="skills" className="bg-[#f4f7f2] py-14 sm:py-16 mt-8">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-10">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Learning outcomes
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-2">
              Build skills for modern software &amp; IT roles
            </h2>
            <p className="text-sm text-[#45515f]">
              Explore the core computer application areas covered in GLA Online BCA.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                num: "01",
                title: "Programming Foundations",
                desc: "Learn C, Java and Python programming concepts from the basics.",
              },
              {
                num: "02",
                title: "Comprehensive Curriculum",
                desc: "Study core computer application concepts including databases, operating systems, networking and web technologies.",
              },
              {
                num: "03",
                title: "Innovation & New Trends",
                desc: "Explore current technology areas such as mobile app development, cybersecurity, cloud computing and introductory data science.",
              },
              {
                num: "04",
                title: "Practical Learning",
                desc: "Apply concepts through projects, coding tasks, digital labs and programming assignments.",
              },
              {
                num: "05",
                title: "Co-Created Learning",
                desc: "GLA Online describes a curriculum developed with inputs from technology professionals and academic leaders.",
              },
              {
                num: "06",
                title: "Career Support",
                desc: "Access career mentorship and structured placement-support services as described by the university.",
              },
            ].map((card) => (
              <div
                key={card.num}
                className="bg-white border border-[#dfe8dc] rounded-xl p-6 shadow-xs"
              >
                <div className="w-11 h-11 bg-[#edf4e9] text-[#27683a] rounded-lg grid place-items-center font-black text-lg mb-3">
                  {card.num}
                </div>
                <h3 className="text-lg font-bold text-[#174b2a] mb-1.5">{card.title}</h3>
                <p className="text-sm text-[#45515f]">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-10">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Six-semester journey
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-2">
              GLA Online BCA curriculum overview
            </h2>
            <p className="text-sm text-[#45515f]">
              The outline below is a broad learning map. Confirm exact course titles, credits and
              assessment requirements with GLA Online.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                sem: "Semester 1",
                tag: "Foundations",
                items: [
                  "Computer Fundamentals",
                  "Programming Fundamentals",
                  "Mathematical Foundations",
                  "Digital Logic / Computer Organisation",
                  "Communication & Learning Skills",
                ],
              },
              {
                sem: "Semester 2",
                tag: "Core computing",
                items: [
                  "C Programming / Programming Practice",
                  "Data Structures",
                  "Database Management Systems",
                  "Operating Systems",
                  "Practical Coding Assignments",
                ],
              },
              {
                sem: "Semester 3",
                tag: "Application development",
                items: [
                  "Object-Oriented Programming with Java",
                  "Computer Networks",
                  "Web Technologies",
                  "Software Engineering Concepts",
                  "Database / Web Lab Activities",
                ],
              },
              {
                sem: "Semester 4",
                tag: "Applied technologies",
                items: [
                  "Python Programming",
                  "Mobile Application Concepts",
                  "Cloud Computing Fundamentals",
                  "Cybersecurity Fundamentals",
                  "Mini Project / Practical Work",
                ],
              },
              {
                sem: "Semester 5",
                tag: "Emerging areas",
                items: [
                  "Introduction to Data Science",
                  "Advanced Web / Application Concepts",
                  "Programming Electives / Advanced Topics",
                  "Digital Labs and Coding Tasks",
                  "Project Development",
                ],
              },
              {
                sem: "Semester 6",
                tag: "Project & application",
                items: [
                  "Advanced Computing Topics",
                  "Application Development Project",
                  "Project Report / Presentation",
                  "Practical and Skill-Based Assessment",
                  "Programme Completion Requirements",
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
      <section id="eligibility" className="bg-[#f4f7f2] py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Who can apply?
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-3">
              GLA Online BCA eligibility
            </h2>
            <p className="text-sm text-[#28323d] mb-4">
              Applicants must have completed 10+2 or an equivalent qualification from a recognised
              board in any stream. GLA Online states that no prior coding experience is required.
            </p>
            <ul className="space-y-2 text-sm text-[#28323d]">
              {[
                "Class 12 passed from a recognised board or equivalent qualification.",
                "Students from Arts, Commerce, Science and other streams may apply.",
                "No prior programming or coding experience is required.",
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
              Keep these documents ready for application and verification.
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
      <section id="fees" className="py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-8">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Fees &amp; payment options
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-2">
              GLA Online BCA fee structure
            </h2>
            <p className="text-sm text-[#45515f]">
              The current GLA Online BCA programme page lists the following fee components. Confirm
              the final payable amount before payment.
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#dfe8dc]">
            <table className="w-full border-collapse bg-white text-sm">
              <thead>
                <tr className="bg-[#174b2a] text-white text-left">
                  <th className="p-3.5 font-bold">Fee component</th>
                  <th className="p-3.5 font-bold">Per semester</th>
                  <th className="p-3.5 font-bold">Total programme</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Registration fee (one-time)", "Rs 500", "Rs 500"],
                  ["Alumni fee (one-time)", "Rs 1,800", "Rs 1,800"],
                  ["Tuition fee", "Rs 14,750", "Rs 88,500"],
                  ["Examination fee", "Rs 1,500", "Rs 9,000"],
                ].map(([comp, sem, total]) => (
                  <tr key={comp} className="border-t border-[#dfe8dc]">
                    <td className="p-3.5">{comp}</td>
                    <td className="p-3.5">{sem}</td>
                    <td className="p-3.5 font-semibold">{total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="text-xs text-[#45515f] mt-4">
            The listed components add up to Rs 99,800 before applicable benefits. Confirm the final
            payable amount and payment plan directly with GLA Online for your intake.
          </p>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="bg-[#f4f7f2] py-14 sm:py-16">
        <div className="w-[min(900px,92%)] mx-auto">
          <div className="text-center mb-8">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Frequently asked questions
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2">GLA Online BCA FAQs</h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: "What is the duration of GLA Online BCA?",
                a: "The programme typically spans three years, organised into six semesters.",
              },
              {
                q: "What is the eligibility for Online BCA?",
                a: "Applicants must have passed 10+2 or equivalent from a recognised board in any stream.",
              },
              {
                q: "Do I need coding experience before joining?",
                a: "No. GLA Online states that prior coding experience is not required. The programme introduces programming concepts from the basics.",
              },
              {
                q: "What is the total fee for GLA Online BCA?",
                a: "The listed tuition fee is Rs 88,500, with Rs 500 registration, Rs 1,800 alumni and Rs 9,000 examination fees. Applicable benefits and final payable amount should be confirmed with GLA Online.",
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
        programName="Online BCA Programme"
        partnershipType="general"
        theme="dark"
      />

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-2.5 flex gap-2.5 z-40 shadow-[0_-4px_18px_rgba(0,0,0,0.12)] sm:hidden">
        <a
          href="https://wa.me/919266585858?text=Hi%2C%20I%20want%20details%20about%20GLA%20Online%20BCA"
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
              Get GLA Online BCA Details
            </h2>
            <p className="text-sm text-[#45515f] mb-4">
              Leave your details and our counsellor will contact you.
            </p>
            <form
              onSubmit={(e) => submitLead(e, "Popup Form - GLA Online BCA", true)}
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
                <option>Diploma</option>
                <option>Graduate</option>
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
