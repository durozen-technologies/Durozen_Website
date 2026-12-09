import type { Metadata } from "next";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import EcommerceDigitalMarketingRoasCompanyNamakkalBlog from "@/components/blog/EcommerceDigitalMarketingRoasCompanyNamakkalBlog";

export const metadata: Metadata = {
  title: "E-Commerce Digital Marketing & ROAS Growth Company in Namakkal | Durozen Technologies",
  description:
    "Partner with an e-commerce digital marketing and ROAS growth company in Namakkal. Durozen scales D2C online stores via Google Shopping, Meta Catalog Ads, and retention flows.",
  alternates: {
    canonical: "/blog/ecommerce-digital-marketing-roas-company-in-namakkal",
  },
  openGraph: {
    title: "E-Commerce Digital Marketing & ROAS Growth Company in Namakkal | Durozen Technologies",
    description:
      "Partner with an e-commerce digital marketing and ROAS growth company in Namakkal. Durozen scales D2C online stores via Google Shopping, Meta Catalog Ads, and retention flows.",
    url: "https://durozen.in/blog/ecommerce-digital-marketing-roas-company-in-namakkal",
    type: "article",
    siteName: "Durozen Technologies",
  },
};

export default function EcommerceDigitalMarketingRoasCompanyNamakkalPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-200 flex flex-col">
      <Navbar animateLogo={false} />
      <main className="flex-1 pt-24 sm:pt-28">
        <EcommerceDigitalMarketingRoasCompanyNamakkalBlog />
      </main>
      <Footer />
    </div>
  );
}
