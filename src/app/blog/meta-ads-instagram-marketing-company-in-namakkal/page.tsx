import type { Metadata } from "next";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import MetaAdsInstagramMarketingCompanyNamakkalBlog from "@/components/blog/MetaAdsInstagramMarketingCompanyNamakkalBlog";

export const metadata: Metadata = {
  title: "Meta Ads & Instagram Marketing Company in Namakkal | High-ROI Lead Campaigns - Durozen",
  description:
    "Looking for a Meta Ads and Instagram marketing company in Namakkal? Durozen engineers high-converting Reels ads, Click-to-WhatsApp funnels, and Meta CAPI attribution.",
  alternates: {
    canonical: "/blog/meta-ads-instagram-marketing-company-in-namakkal",
  },
  openGraph: {
    title: "Meta Ads & Instagram Marketing Company in Namakkal | High-ROI Lead Campaigns - Durozen",
    description:
      "Looking for a Meta Ads and Instagram marketing company in Namakkal? Durozen engineers high-converting Reels ads, Click-to-WhatsApp funnels, and Meta CAPI attribution.",
    url: "https://durozen.in/blog/meta-ads-instagram-marketing-company-in-namakkal",
    type: "article",
    siteName: "Durozen Technologies",
  },
};

export default function MetaAdsInstagramMarketingCompanyNamakkalPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-200 flex flex-col">
      <Navbar animateLogo={false} />
      <main className="flex-1 pt-24 sm:pt-28">
        <MetaAdsInstagramMarketingCompanyNamakkalBlog />
      </main>
      <Footer />
    </div>
  );
}
