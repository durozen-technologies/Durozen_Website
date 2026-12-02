import type { Metadata } from "next";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import GoogleAdsPpcMarketingCompanyNamakkalBlog from "@/components/blog/GoogleAdsPpcMarketingCompanyNamakkalBlog";

export const metadata: Metadata = {
  title: "Google Ads & PPC Marketing Company in Namakkal | High-ROAS Search Campaigns - Durozen",
  description:
    "Partner with a top Google Ads and PPC marketing company in Namakkal. Durozen manages high-intent Search, Shopping, and YouTube ads with GTM conversion tracking.",
  alternates: {
    canonical: "/blog/google-ads-ppc-marketing-company-in-namakkal",
  },
  openGraph: {
    title: "Google Ads & PPC Marketing Company in Namakkal | High-ROAS Search Campaigns - Durozen",
    description:
      "Partner with a top Google Ads and PPC marketing company in Namakkal. Durozen manages high-intent Search, Shopping, and YouTube ads with GTM conversion tracking.",
    url: "https://durozen.in/blog/google-ads-ppc-marketing-company-in-namakkal",
    type: "article",
    siteName: "Durozen Technologies",
  },
};

export default function GoogleAdsPpcMarketingCompanyNamakkalPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-200 flex flex-col">
      <Navbar animateLogo={false} />
      <main className="flex-1 pt-24 sm:pt-28">
        <GoogleAdsPpcMarketingCompanyNamakkalBlog />
      </main>
      <Footer />
    </div>
  );
}
