import type { Metadata } from "next";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import SeoCompanyNamakkalBlog from "@/components/blog/SeoCompanyNamakkalBlog";

export const metadata: Metadata = {
  title: "SEO Company in Namakkal | Technical SEO, Local Rankings & AI Search Growth - Durozen",
  description:
    "Looking for the best SEO company in Namakkal? Durozen Technologies combines Core Web Vitals engineering, JSON-LD schema, local SEO, and commercial keyword strategy for #1 rankings.",
  alternates: {
    canonical: "/blog/seo-company-in-namakkal",
  },
  openGraph: {
    title: "SEO Company in Namakkal | Technical SEO, Local Rankings & AI Search Growth - Durozen",
    description:
      "Looking for the best SEO company in Namakkal? Durozen Technologies combines Core Web Vitals engineering, JSON-LD schema, local SEO, and commercial keyword strategy for #1 rankings.",
    url: "https://durozen.in/blog/seo-company-in-namakkal",
    type: "article",
    siteName: "Durozen Technologies",
  },
};

export default function SeoCompanyNamakkalPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-200 flex flex-col">
      <Navbar animateLogo={false} />
      <main className="flex-1 pt-24 sm:pt-28">
        <SeoCompanyNamakkalBlog />
      </main>
      <Footer />
    </div>
  );
}
