import type { Metadata } from "next";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import B2bLeadGenerationDigitalMarketingCompanyNamakkalBlog from "@/components/blog/B2bLeadGenerationDigitalMarketingCompanyNamakkalBlog";

export const metadata: Metadata = {
  title: "B2B Lead Generation & Digital Marketing Company in Namakkal | Durozen Technologies",
  description:
    "Partner with a B2B lead generation and digital marketing company in Namakkal. Durozen builds LinkedIn ABM funnels, high-intent Google Search ads, and CRM pipelines.",
  alternates: {
    canonical: "/blog/b2b-lead-generation-digital-marketing-company-in-namakkal",
  },
  openGraph: {
    title: "B2B Lead Generation & Digital Marketing Company in Namakkal | Durozen Technologies",
    description:
      "Partner with a B2B lead generation and digital marketing company in Namakkal. Durozen builds LinkedIn ABM funnels, high-intent Google Search ads, and CRM pipelines.",
    url: "https://durozen.in/blog/b2b-lead-generation-digital-marketing-company-in-namakkal",
    type: "article",
    siteName: "Durozen Technologies",
  },
};

export default function B2bLeadGenerationDigitalMarketingCompanyNamakkalPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-200 flex flex-col">
      <Navbar animateLogo={false} />
      <main className="flex-1 pt-24 sm:pt-28">
        <B2bLeadGenerationDigitalMarketingCompanyNamakkalBlog />
      </main>
      <Footer />
    </div>
  );
}
