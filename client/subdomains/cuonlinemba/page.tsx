import CuOnlineTemplate, { CuProgramConfig } from "@/app/components/CuOnlineTemplate";

const config: CuProgramConfig = {
  subdomain: "cuonlinemba",
  program: "CU Online MBA",
  shortCode: "MBA",
  badge: "Postgraduate Online Programme",
  heroTitlePrefix: "Advance your leadership career with",
  heroTitleHighlight: "CU Online MBA",
  heroSubtitle:
    "Build strategic, analytical and management capabilities through a flexible 2-year online MBA designed for graduates and working professionals.",
  chips: ["2 Years • 4 Semesters", "Graduate Any Discipline", "Live & Recorded Classes", "Online Learning"],
  stats: [
    { val: "2 Years", label: "Programme duration" },
    { val: "4", label: "Semesters" },
    { val: "Graduate", label: "Entry qualification" },
    { val: "Online", label: "Learning mode" },
  ],
  qualifications: ["Graduation Completed", "Final Year Graduation", "Postgraduate", "Other"],
  interests: [
    "Marketing Management",
    "Finance Management",
    "Human Resource Management",
    "International Business",
    "Need Counselling",
  ],
  specialisationsTitle: "MBA Specialisations",
  specialisations: [
    { title: "Marketing", desc: "Brand strategy, digital marketing & sales" },
    { title: "Finance", desc: "Corporate finance, banking & investments" },
    { title: "Human Resources", desc: "Talent acquisition & people operations" },
    { title: "International Business", desc: "Global trade, operations & strategy" },
  ],
  semesters: [
    {
      sem: "Semester 1",
      tag: "Foundation",
      items: ["Management Practices", "Managerial Economics", "Accounting for Managers", "Business Communication"],
    },
    {
      sem: "Semester 2",
      tag: "Core",
      items: ["Organisational Behaviour", "Marketing Management", "Financial Management", "Human Resource Management"],
    },
    {
      sem: "Semester 3",
      tag: "Specialisation",
      items: ["Strategic Management", "Research Methodology", "Specialisation Elective I", "Specialisation Elective II"],
    },
    {
      sem: "Semester 4",
      tag: "Capstone",
      items: ["International Business", "Specialisation Elective III", "Specialisation Elective IV", "Capstone Project"],
    },
  ],
  eligibilityText:
    "Candidates must hold a Bachelor's degree in any discipline from a recognised university.",
  eligibilityPoints: [
    "Bachelor's degree in any discipline from a recognised university.",
    "Working professionals and fresh graduates can apply.",
    "Subject to university document verification.",
  ],
  fees: [
    ["Tuition Fee", "Rs 39,500", "Rs 79,000", "Rs 1,58,000"],
    ["Exam / Registration", "As applicable", "As applicable", "Confirm with university"],
  ],
  faqs: [
    {
      q: "What is the duration of CU Online MBA?",
      a: "The programme spans 2 years across 4 semesters.",
    },
    {
      q: "What is the eligibility for CU Online MBA?",
      a: "Bachelor's degree in any discipline from a recognised university.",
    },
  ],
};

export default function CuOnlineMbaPage() {
  return <CuOnlineTemplate config={config} />;
}
