import type { Metadata } from "next";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import ContentMarketingBrandingCompanyNamakkalBlog from "@/components/blog/ContentMarketingBrandingCompanyNamakkalBlog";

export const metadata: Metadata = {
  title: "Content Marketing & Digital Branding Company in Namakkal | Durozen Technologies",
  description:
    "Partner with a top content marketing and digital branding company in Namakkal. Durozen builds SEO topic authority, brand identity systems, video scripts, and B2B trust.",
  alternates: {
    canonical: "/blog/content-marketing-digital-branding-company-in-namakkal",
  },
  openGraph: {
    title: "Content Marketing & Digital Branding Company in Namakkal | Durozen Technologies",
    description:
      "Partner with a top content marketing and digital branding company in Namakkal. Durozen builds SEO topic authority, brand identity systems, video scripts, and B2B trust.",
    url: "https://durozen.in/blog/content-marketing-digital-branding-company-in-namakkal",
    type: "article",
    siteName: "Durozen Technologies",
  },
};

export default function ContentMarketingBrandingCompanyNamakkalPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-200 flex flex-col">
      <Navbar animateLogo={false} />
      <main className="flex-1 pt-24 sm:pt-28">
        <ContentMarketingBrandingCompanyNamakkalBlog />
      </main>
      <Footer />
    </div>
  );
}
