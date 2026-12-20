import { Metadata } from "next";
import PolicyLayout from "@/app/components/policies/PolicyLayout";
import AboutUsContent from "@/app/components/policies/AboutUsContent";

export const metadata: Metadata = {
  title: "About Us | CollegeVihar - Independent Educational Counselling Platform",
  description:
    "Learn about CollegeVihar's business identity and independent educational counselling services for online degree programmes.",
};

export default function AboutUsPage() {
  return (
    <PolicyLayout
      title="About CollegeVihar"
      subtitle="Independent Educational Counselling Platform"
      badge="Corporate Identity &amp; Disclosure"
    >
      <AboutUsContent />
    </PolicyLayout>
  );
}
