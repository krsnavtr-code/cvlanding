import LpuOnlineTemplate, { LpuProgramConfig } from "@/app/components/LpuOnlineTemplate";

const config: LpuProgramConfig = {
  subdomain: "lpuonlinemca",
  program: "LPU Online MCA",
  shortCode: "MCA",
  badge: "Postgraduate Online Programme",
  heroTitlePrefix: "Advance your tech career with",
  heroTitleHighlight: "LPU Online MCA",
  heroSubtitle:
    "Master software engineering, data structures, cloud computing, AI/ML and cybersecurity through a flexible 2-year online postgraduate degree.",
  chips: ["2 Years • 4 Semesters", "Graduate Entry", "Live & Recorded Classes", "Online Learning"],
  stats: [
    { val: "2 Years", label: "Programme duration" },
    { val: "4", label: "Semesters" },
    { val: "Graduate", label: "Entry qualification" },
    { val: "Online", label: "Learning mode" },
  ],
  qualifications: ["BCA", "B.Sc. CS / IT", "B.Tech / B.E.", "Other Bachelor's Degree"],
  interests: [
    "Machine Learning & AI",
    "Full Stack Web Development",
    "Data Science",
    "Cyber Security",
    "Need Counselling",
  ],
  specialisationsTitle: "MCA Specialisations",
  specialisations: [
    { title: "Machine Learning & AI", desc: "Neural networks, predictive modelling & AI" },
    { title: "Full Stack Development", desc: "Modern front-end, back-end & cloud APIs" },
    { title: "Data Science", desc: "Big data analytics, Python & visualisation" },
    { title: "Cyber Security", desc: "Network security, cryptography & risk" },
  ],
  semesters: [
    {
      sem: "Semester 1",
      tag: "Foundations",
      items: ["Data Structures", "Database Management Systems", "Operating Systems", "Python Programming"],
    },
    {
      sem: "Semester 2",
      tag: "Core Systems",
      items: ["Java Programming", "Software Engineering", "Computer Networks", "Web Technologies"],
    },
    {
      sem: "Semester 3",
      tag: "Specialisation",
      items: ["Cloud Computing", "Specialisation Elective I", "Specialisation Elective II", "Minor Project"],
    },
    {
      sem: "Semester 4",
      tag: "Capstone",
      items: ["Specialisation Elective III", "Specialisation Elective IV", "Major Capstone Project"],
    },
  ],
  eligibilityText:
    "Candidates must hold a Bachelor's degree in Computer Applications / Computer Science / IT or equivalent from a recognised university.",
  eligibilityPoints: [
    "BCA / B.Sc. (CS/IT) / B.Tech or equivalent degree.",
    "Graduates from other streams may apply as per university bridge-course norms.",
    "Subject to university document verification.",
  ],
  fees: [
    ["Tuition Fee", "Rs 28,000", "Rs 56,000", "Rs 1,12,000"],
    ["Exam / Registration", "As applicable", "As applicable", "Confirm with university"],
  ],
  faqs: [
    {
      q: "What is the duration of LPU Online MCA?",
      a: "The programme spans 2 years across 4 semesters.",
    },
    {
      q: "What is the eligibility for LPU Online MCA?",
      a: "Bachelor's degree in CS/IT/BCA or equivalent from a recognised university.",
    },
  ],
};

export default function LpuOnlineMcaPage() {
  return <LpuOnlineTemplate config={config} />;
}
