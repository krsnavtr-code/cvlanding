import LpuOnlineTemplate, { LpuProgramConfig } from "@/app/components/LpuOnlineTemplate";

const config: LpuProgramConfig = {
  subdomain: "lpuonlinebca",
  program: "LPU Online BCA",
  shortCode: "BCA",
  badge: "Undergraduate Online Programme",
  heroTitlePrefix: "Launch your IT career with",
  heroTitleHighlight: "LPU Online BCA",
  heroSubtitle:
    "Learn programming, databases, web development, networking and modern software engineering through a flexible 3-year online undergraduate degree.",
  chips: ["3 Years • 6 Semesters", "10+2 Any Stream", "Live & Recorded Classes", "Online Learning"],
  stats: [
    { val: "3 Years", label: "Programme duration" },
    { val: "6", label: "Semesters" },
    { val: "10+2", label: "Entry qualification" },
    { val: "Online", label: "Learning mode" },
  ],
  qualifications: ["Class 12 Passed", "Class 12 Appearing", "Diploma / Equivalent", "Other"],
  interests: [
    "Software Development",
    "Web Technologies",
    "Data Science Basics",
    "Cloud & Security",
    "Need Counselling",
  ],
  specialisationsTitle: "Key Learning Domains",
  specialisations: [
    { title: "Programming", desc: "C, C++, Java & Python fundamentals" },
    { title: "Web Development", desc: "HTML, CSS, JavaScript & backend frameworks" },
    { title: "Database Systems", desc: "SQL, relational databases & data modelling" },
    { title: "Cloud & Networks", desc: "Operating systems, networking & cloud basics" },
  ],
  semesters: [
    {
      sem: "Semester 1",
      tag: "Foundations",
      items: ["Computer Fundamentals", "C Programming", "Discrete Mathematics", "Communication Skills"],
    },
    {
      sem: "Semester 2",
      tag: "Core",
      items: ["Data Structures", "Object-Oriented Programming", "Database Management Systems", "Operating Systems"],
    },
    {
      sem: "Semester 3",
      tag: "Development",
      items: ["Java Programming", "Web Technologies", "Software Engineering", "Computer Networks"],
    },
    {
      sem: "Semester 4",
      tag: "Applied",
      items: ["Python Programming", "Mobile App Development", "Cloud Computing Basics", "Mini Project"],
    },
    {
      sem: "Semester 5",
      tag: "Electives",
      items: ["Data Analytics", "Cyber Security Basics", "Elective Course I", "Elective Course II"],
    },
    {
      sem: "Semester 6",
      tag: "Project",
      items: ["Advanced Web / App Topics", "Major Project", "Project Presentation"],
    },
  ],
  eligibilityText:
    "Candidates must have passed 10+2 or equivalent examination from a recognised board in any stream.",
  eligibilityPoints: [
    "10+2 or equivalent from a recognised board.",
    "No prior coding experience required.",
    "Subject to university document verification.",
  ],
  fees: [
    ["Tuition Fee", "Rs 20,400", "Rs 40,800", "Rs 1,22,400"],
    ["Exam / Registration", "As applicable", "As applicable", "Confirm with university"],
  ],
  faqs: [
    {
      q: "What is the duration of LPU Online BCA?",
      a: "The programme spans 3 years across 6 semesters.",
    },
    {
      q: "What is the eligibility for LPU Online BCA?",
      a: "10+2 or equivalent from a recognised board in any stream.",
    },
  ],
};

export default function LpuOnlineBcaPage() {
  return <LpuOnlineTemplate config={config} />;
}
