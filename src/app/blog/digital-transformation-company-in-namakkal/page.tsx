import type { Metadata } from "next";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import DigitalTransformationCompanyNamakkalBlog from "@/components/blog/DigitalTransformationCompanyNamakkalBlog";

export const metadata: Metadata = {
  title: "Digital Transformation Company in Namakkal | Modernizing Enterprise Operations - Durozen",
  description:
    "Looking for a digital transformation company in Namakkal? Durozen Technologies helps traditional and growing businesses modernize operations with custom software, cloud, and AI.",
  alternates: {
    canonical: "/blog/digital-transformation-company-in-namakkal",
  },
  openGraph: {
    title: "Digital Transformation Company in Namakkal | Modernizing Enterprise Operations - Durozen",
    description:
      "Looking for a digital transformation company in Namakkal? Durozen Technologies helps traditional and growing businesses modernize operations with custom software, cloud, and AI.",
    url: "https://durozen.in/blog/digital-transformation-company-in-namakkal",
    type: "article",
    siteName: "Durozen Technologies",
  },
};

export default function DigitalTransformationCompanyNamakkalPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-200 flex flex-col">
      <Navbar animateLogo={false} />
      <main className="flex-1 pt-24 sm:pt-28">
        <DigitalTransformationCompanyNamakkalBlog />
      </main>
      <Footer />
    </div>
  );
}
