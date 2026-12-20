import CuOnlineTemplate, { CuProgramConfig } from "@/app/components/CuOnlineTemplate";

const config: CuProgramConfig = {
  subdomain: "cuonlinebba",
  program: "CU Online BBA",
  shortCode: "BBA",
  badge: "Undergraduate Online Programme",
  heroTitlePrefix: "Build your business foundation with",
  heroTitleHighlight: "CU Online BBA",
  heroSubtitle:
    "Develop core skills in management, marketing, finance, human resources and business analytics through a flexible 3-year online undergraduate degree.",
  chips: ["3 Years • 6 Semesters", "10+2 Any Stream", "Live & Recorded Classes", "Online Learning"],
  stats: [
    { val: "3 Years", label: "Programme duration" },
    { val: "6", label: "Semesters" },
    { val: "10+2", label: "Entry qualification" },
    { val: "Online", label: "Learning mode" },
  ],
  qualifications: ["Class 12 Passed", "Class 12 Appearing", "Diploma / Equivalent", "Other"],
  interests: [
    "Marketing Management",
    "Finance Management",
    "Human Resource Management",
    "Business Analytics",
    "Need Counselling",
  ],
  specialisationsTitle: "BBA Focus Areas",
  specialisations: [
    { title: "Marketing", desc: "Branding, digital marketing & sales strategy" },
    { title: "Finance", desc: "Accounting, budgeting & financial markets" },
    { title: "Human Resources", desc: "Recruitment, people management & culture" },
    { title: "Operations", desc: "Supply chain, logistics & business processes" },
  ],
  semesters: [
    {
      sem: "Semester 1",
      tag: "Foundation",
      items: ["Principles of Management", "Financial Accounting", "Business Economics", "Business Communication"],
    },
    {
      sem: "Semester 2",
      tag: "Core",
      items: ["Organisational Behaviour", "Business Statistics", "Marketing Management", "Environmental Studies"],
    },
    {
      sem: "Semester 3",
      tag: "Functions",
      items: ["Human Resource Management", "Cost Accounting", "Operations Management", "Business Law"],
    },
    {
      sem: "Semester 4",
      tag: "Applied",
      items: ["Financial Management", "Research Methodology", "Entrepreneurship", "MIS"],
    },
    {
      sem: "Semester 5",
      tag: "Electives",
      items: ["International Business", "Elective I", "Elective II"],
    },
    {
      sem: "Semester 6",
      tag: "Project",
      items: ["Strategic Management", "Elective III", "Capstone Project"],
    },
  ],
  eligibilityText:
    "Candidates must have passed 10+2 or equivalent examination from a recognised board in any stream.",
  eligibilityPoints: [
    "10+2 or equivalent from a recognised board.",
    "Students from Arts, Commerce, or Science streams can apply.",
    "Subject to university document verification.",
  ],
  fees: [
    ["Tuition Fee", "Rs 22,500", "Rs 45,000", "Rs 1,35,000"],
    ["Exam / Registration", "As applicable", "As applicable", "Confirm with university"],
  ],
  faqs: [
    {
      q: "What is the duration of CU Online BBA?",
      a: "The programme spans 3 years across 6 semesters.",
    },
    {
      q: "What is the eligibility for CU Online BBA?",
      a: "10+2 or equivalent from a recognised board in any stream.",
    },
  ],
};

export default function CuOnlineBbaPage() {
  return <CuOnlineTemplate config={config} />;
}
