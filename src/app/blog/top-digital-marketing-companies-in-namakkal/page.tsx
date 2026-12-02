import type { Metadata } from "next";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import TopDigitalMarketingCompaniesInNamakkalBlog from "@/components/blog/TopDigitalMarketingCompaniesInNamakkalBlog";

export const metadata: Metadata = {
  title: "Top Digital Marketing Companies in Namakkal | How Durozen Drives Measurable ROI",
  description:
    "Comparing the top digital marketing companies in Namakkal? See how Durozen Technologies leads with technical SEO, Google & Meta Ads, conversion landing pages, and WhatsApp automation.",
  alternates: {
    canonical: "/blog/top-digital-marketing-companies-in-namakkal",
  },
  openGraph: {
    title: "Top Digital Marketing Companies in Namakkal | How Durozen Drives Measurable ROI",
    description:
      "Comparing the top digital marketing companies in Namakkal? See how Durozen Technologies leads with technical SEO, Google & Meta Ads, conversion landing pages, and WhatsApp automation.",
    url: "https://durozen.in/blog/top-digital-marketing-companies-in-namakkal",
    type: "article",
    siteName: "Durozen Technologies",
  },
};

export default function TopDigitalMarketingCompaniesInNamakkalPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-200 flex flex-col">
      <Navbar animateLogo={false} />
      <main className="flex-1 pt-24 sm:pt-28">
        <TopDigitalMarketingCompaniesInNamakkalBlog />
      </main>
      <Footer />
    </div>
  );
}
