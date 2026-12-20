import CuOnlineTemplate, { CuProgramConfig } from "@/app/components/CuOnlineTemplate";

const config: CuProgramConfig = {
  subdomain: "cuonlinemca",
  program: "CU Online MCA",
  shortCode: "MCA",
  badge: "Postgraduate Online Programme",
  heroTitlePrefix: "Build advanced tech skills with",
  heroTitleHighlight: "CU Online MCA",
  heroSubtitle:
    "Master software engineering, cloud computing, AI/ML, data analytics and modern application development through a flexible 2-year online MCA.",
  chips: ["2 Years • 4 Semesters", "Graduate Entry", "Live & Recorded Classes", "Online Learning"],
  stats: [
    { val: "2 Years", label: "Programme duration" },
    { val: "4", label: "Semesters" },
    { val: "Graduate", label: "Entry qualification" },
    { val: "Online", label: "Learning mode" },
  ],
  qualifications: ["BCA", "B.Sc. CS / IT", "B.Tech / B.E.", "Other Bachelor's Degree"],
  interests: [
    "Cloud Computing",
    "Full Stack Development",
    "Data Analytics & AI",
    "Cyber Security",
    "Need Counselling",
  ],
  specialisationsTitle: "MCA Focus Areas",
  specialisations: [
    { title: "Cloud Computing", desc: "Cloud architecture, DevOps & deployment" },
    { title: "Full Stack Development", desc: "Front-end, back-end & modern APIs" },
    { title: "Data Analytics & AI", desc: "Machine learning, Python & data science" },
    { title: "Cyber Security", desc: "System security, networks & risk" },
  ],
  semesters: [
    {
      sem: "Semester 1",
      tag: "Foundations",
      items: ["Data Structures & Algorithms", "Database Management Systems", "Operating Systems", "Python Programming"],
    },
    {
      sem: "Semester 2",
      tag: "Core",
      items: ["Object-Oriented Programming", "Software Engineering", "Computer Networks", "Web Technologies"],
    },
    {
      sem: "Semester 3",
      tag: "Specialisation",
      items: ["Cloud Computing", "AI & Machine Learning", "Elective I", "Minor Project"],
    },
    {
      sem: "Semester 4",
      tag: "Capstone",
      items: ["Elective II", "System Design", "Major Capstone Project"],
    },
  ],
  eligibilityText:
    "Candidates must hold a Bachelor's degree in BCA / B.Sc. (CS/IT) / B.Tech or equivalent from a recognised university.",
  eligibilityPoints: [
    "BCA / B.Sc. (CS/IT) / B.Tech or equivalent degree.",
    "Graduates from other streams may apply as per university norms.",
    "Subject to university document verification.",
  ],
  fees: [
    ["Tuition Fee", "Rs 30,000", "Rs 60,000", "Rs 1,20,000"],
    ["Exam / Registration", "As applicable", "As applicable", "Confirm with university"],
  ],
  faqs: [
    {
      q: "What is the duration of CU Online MCA?",
      a: "The programme spans 2 years across 4 semesters.",
    },
    {
      q: "What is the eligibility for CU Online MCA?",
      a: "Bachelor's degree in CS/IT/BCA or equivalent from a recognised university.",
    },
  ],
};

export default function CuOnlineMcaPage() {
  return <CuOnlineTemplate config={config} />;
}
