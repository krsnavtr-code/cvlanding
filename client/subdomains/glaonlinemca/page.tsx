"use client";

import React, { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import CompliantFooter from "@/app/components/CompliantFooter";

export default function GlaOnlineMcaPage() {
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
      subdomain: "glaonlinemca",
      university: "GLA University Online",
      program: "Online MCA",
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
        GLA UNIVERSITY • <b className="text-[#ffe08a]">Explore Online MCA programme details</b>
      </div>

      {/* Header */}
      <header className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3 bg-[#f8faf7] border-b border-[#e7ebef]">
        <a
          href="#overview"
          className="flex items-center min-w-0 max-w-[55%] sm:max-w-[340px]"
          aria-label="GLA University Online MCA"
        >
          <span className="text-xl sm:text-2xl font-black tracking-tight text-[#174b2a]">
            GLA <span className="text-[#28683c]">Online</span>{" "}
            <span className="text-xs font-bold text-[#66756a] block sm:inline">
              | MCA Programme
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
              Online Postgraduate Programme
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black leading-[1.08] tracking-tight my-4 text-white">
              Build advanced technology skills with{" "}
              <span className="text-[#ffda70]">GLA Online MCA</span>
            </h1>
            <p className="text-[#f4f7f4] text-base sm:text-lg max-w-[640px] leading-relaxed">
              Develop a strong foundation in programming, data structures, databases, software
              engineering and emerging technologies through a flexible online postgraduate
              programme.
            </p>

            <div className="flex flex-wrap gap-2.5 my-6">
              {[
                "2 Years • 4 Semesters",
                "Graduate Entry",
                "Live & Recorded Learning",
                "Project-Based Learning",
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
              Get MCA Admission Details
            </h2>
            <p className="text-sm text-[#45515f] mb-4">
              Share your details to receive information about eligibility, fees and admission.
            </p>

            <form
              onSubmit={(e) => submitLead(e, "Hero Form - GLA Online MCA", false)}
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
                <option>BCA</option>
                <option>B.Sc. Computer Science / IT</option>
                <option>B.Sc. / B.Com. / B.A.</option>
                <option>B.Tech / B.E.</option>
                <option>Other Bachelor&apos;s Degree</option>
              </select>
              <select
                name="interest"
                className="w-full px-3.5 py-3 border border-[#cbd5df] rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#28683c]"
              >
                <option value="">Area of Interest</option>
                <option>Software Development</option>
                <option>AI &amp; Machine Learning</option>
                <option>Cloud Computing</option>
                <option>Cybersecurity</option>
                <option>Data Science / Analytics</option>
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
            { val: "2 Years", label: "Programme duration" },
            { val: "4", label: "Semesters" },
            { val: "₹94,000*", label: "Published programme fee" },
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

      {/* Programme Overview */}
      <section id="overview" className="py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Programme overview
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-4 leading-tight">
              Turn your interest in computing into advanced technical capability.
            </h2>
            <p className="text-sm sm:text-base text-[#28323d] mb-3 leading-relaxed">
              GLA Online MCA is a two-year postgraduate programme for graduates who want to deepen
              their understanding of computer applications and modern information technology. The
              programme covers core computing foundations alongside current technology areas such as
              artificial intelligence, machine learning, cloud computing, cybersecurity and data
              science.
            </p>
            <p className="text-sm sm:text-base text-[#28323d] mb-4 leading-relaxed">
              Learning combines conceptual study with coding practice, live sessions, recorded
              lectures, projects and collaborative activities.
            </p>
            <ul className="space-y-2 mb-6 text-sm text-[#28323d]">
              {[
                "Strengthen foundations in programming, algorithms and data structures.",
                "Understand databases, operating systems and software engineering.",
                "Explore AI/ML, cloud, cybersecurity and data-oriented technologies.",
                "Apply concepts through coding challenges, projects and practical tasks.",
                "Build a pathway towards software, data and IT-related career roles.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-[#347d46] font-black">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => setPopupOpen(true)}
              className="bg-[#27683a] hover:bg-[#174b2a] text-white font-extrabold px-5 py-3 rounded-lg text-sm cursor-pointer transition-colors"
            >
              Request Programme Details
            </button>
          </div>

          <div className="bg-gradient-to-br from-[#edf4ec] to-[#fafcf9] rounded-2xl p-7 sm:p-8 flex items-center justify-center">
            <div className="w-full bg-white border border-[#d9e6d8] rounded-xl p-6 shadow-md">
              <div className="text-4xl font-black text-[#27683a]">MCA</div>
              <h3 className="text-xl font-bold text-[#174b2a] mt-1">
                Master of Computer Applications
              </h3>
              <p className="text-sm text-[#45515f] mt-2">
                A postgraduate computing programme focused on programming, software systems,
                emerging technologies and practical problem-solving.
              </p>
              <hr className="border-t border-[#dfe8dc] my-5" />
              <b className="text-[#27683a] text-sm">Code • Build • Analyse • Innovate</b>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Outcomes */}
      <section id="skills" className="bg-[#f4f7f2] py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-10">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Learning outcomes
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-2">
              Build skills for the evolving IT industry
            </h2>
            <p className="text-sm text-[#45515f]">
              Explore the technology foundations and applied learning areas highlighted by GLA
              Online.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                num: "01",
                title: "Programming & Development",
                desc: "Strengthen coding fundamentals and work with programming languages such as C, Java and Python.",
              },
              {
                num: "02",
                title: "Data Structures & Algorithms",
                desc: "Understand computational thinking, problem-solving methods and efficient data organisation.",
              },
              {
                num: "03",
                title: "Database Systems",
                desc: "Learn database concepts, data management, querying and the role of DBMS in software applications.",
              },
              {
                num: "04",
                title: "AI & Machine Learning",
                desc: "Explore emerging intelligent technologies, machine learning concepts and practical use cases.",
              },
              {
                num: "05",
                title: "Cloud & Cybersecurity",
                desc: "Build awareness of cloud computing, secure systems and modern infrastructure practices.",
              },
              {
                num: "06",
                title: "Projects & Hackathons",
                desc: "Apply knowledge through coding challenges, system design activities, projects and collaborative tasks.",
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
              Four-semester structure
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-2">
              GLA Online MCA curriculum overview
            </h2>
            <p className="text-sm text-[#45515f]">
              The official programme page describes the learning domains below. Exact subject titles
              and semester allocation should be checked against the current university syllabus.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                sem: "Semester 1",
                tag: "Core foundations",
                items: [
                  "Programming Fundamentals",
                  "Data Structures & Algorithms",
                  "Database Management Systems",
                  "Computer Organisation / Architecture",
                  "Mathematical Foundations for Computing",
                ],
              },
              {
                sem: "Semester 2",
                tag: "Systems & software",
                items: [
                  "Object-Oriented Programming",
                  "Operating Systems",
                  "Computer Networks",
                  "Software Engineering",
                  "Web Technologies",
                ],
              },
              {
                sem: "Semester 3",
                tag: "Emerging technologies",
                items: [
                  "Cloud Computing",
                  "Artificial Intelligence / Machine Learning",
                  "Cybersecurity Fundamentals",
                  "Data Analytics / Data Science Concepts",
                  "Practical Coding / Project Work",
                ],
              },
              {
                sem: "Semester 4",
                tag: "Applied learning",
                items: [
                  "Advanced Computing Electives",
                  "System Design / Application Development",
                  "Industry-Oriented Project",
                  "Collaborative / Capstone Activities",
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
          <p className="text-xs text-[#66756a] mt-4">
            Important: This is an indicative subject-area map for prospective learners. Confirm
            exact course names, credits, electives and project requirements with GLA Online before
            enrolment.
          </p>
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
              GLA Online MCA eligibility
            </h2>
            <p className="text-sm text-[#28323d] mb-4">
              GLA Online states that candidates should hold a bachelor&apos;s degree in any
              discipline from a recognised university, preferably with a background in Science,
              Computer Applications or Information Technology.
            </p>
            <ul className="space-y-2 text-sm text-[#28323d]">
              {[
                "Bachelor's degree from a recognised university.",
                "Science, Computer Applications or IT background is preferred.",
                "Applicants must submit academic documents for university verification.",
                "Final eligibility and admission approval are determined by GLA Online.",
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
      <section id="fees" className="py-14 sm:py-16">
        <div className="w-[min(1160px,92%)] mx-auto">
          <div className="text-center max-w-[760px] mx-auto mb-8">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Fees &amp; payment options
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2 mb-2">
              GLA Online MCA fee structure
            </h2>
            <p className="text-sm text-[#45515f]">
              The GLA Online programme page publishes the following fee components. Confirm the final
              payable amount before payment.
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
                  ["Tuition fee", "Rs 21,500", "Rs 86,000"],
                  ["Examination fee", "Rs 1,500", "Rs 6,000"],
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
            The listed components total Rs 94,300 before applicable benefits. Confirm the current
            written fee quote, benefits and payment plan directly with GLA Online for your intake.
          </p>

          <div className="mt-6 bg-gradient-to-r from-[#174b2a] to-[#347d46] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-black mb-1">Need the exact payable fee?</h3>
              <p className="text-sm text-white/90">
                Request the latest fee breakup, semester-wise schedule and EMI details.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPopupOpen(true)}
              className="bg-[#f5bd2e] hover:bg-[#e5bb43] text-[#102719] font-extrabold px-5 py-3 rounded-lg text-sm cursor-pointer whitespace-nowrap"
            >
              Request Fee Details
            </button>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="bg-[#f4f7f2] py-14 sm:py-16">
        <div className="w-[min(900px,92%)] mx-auto">
          <div className="text-center mb-8">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#347d46]">
              Frequently asked questions
            </div>
            <h2 className="text-3xl font-black text-[#174b2a] mt-2">GLA Online MCA FAQs</h2>
          </div>

          <div className="space-y-3">
            {[
              {
                q: "What is the duration of GLA Online MCA?",
                a: "The programme is designed to be completed in approximately two years across four semesters.",
              },
              {
                q: "What is the eligibility for Online MCA?",
                a: "GLA Online states that candidates should have a bachelor's degree in any discipline from a recognised university, preferably with a Science, Computer Applications or IT background. Final eligibility is confirmed by the university.",
              },
              {
                q: "What is the total fee for GLA Online MCA?",
                a: "The listed components are Rs 86,000 tuition, Rs 500 registration, Rs 1,800 alumni and Rs 6,000 examination fee, totalling Rs 94,300 before applicable benefits.",
              },
              {
                q: "Is the Online MCA degree recognised?",
                a: "GLA Online states that the online MCA is covered under UGC-DEB approval. Applicants should verify the current academic-year entitlement on the UGC-DEB portal before enrolment.",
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
        programName="Online MCA Programme"
        partnershipType="general"
        theme="dark"
      />

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white p-2.5 flex gap-2.5 z-40 shadow-[0_-4px_18px_rgba(0,0,0,0.12)] sm:hidden">
        <a
          href="https://wa.me/919266585858?text=Hi%2C%20I%20want%20details%20about%20GLA%20Online%20MCA"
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
              Get GLA Online MCA Details
            </h2>
            <p className="text-sm text-[#45515f] mb-4">
              Leave your details and our counsellor will contact you.
            </p>
            <form
              onSubmit={(e) => submitLead(e, "Popup Form - GLA Online MCA", true)}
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
