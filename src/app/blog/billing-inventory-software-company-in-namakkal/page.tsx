import type { Metadata } from "next";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import BillingInventorySoftwareCompanyNamakkalBlog from "@/components/blog/BillingInventorySoftwareCompanyNamakkalBlog";

export const metadata: Metadata = {
  title: "Billing & Inventory Software Company in Namakkal | Custom GST & Stock ERP - Durozen",
  description:
    "Looking for a billing and inventory software company in Namakkal? Durozen builds custom cloud GST invoicing, barcode stock management, and multi-branch POS platforms.",
  alternates: {
    canonical: "/blog/billing-inventory-software-company-in-namakkal",
  },
  openGraph: {
    title: "Billing & Inventory Software Company in Namakkal | Custom GST & Stock ERP - Durozen",
    description:
      "Looking for a billing and inventory software company in Namakkal? Durozen builds custom cloud GST invoicing, barcode stock management, and multi-branch POS platforms.",
    url: "https://durozen.in/blog/billing-inventory-software-company-in-namakkal",
    type: "article",
    siteName: "Durozen Technologies",
  },
};

export default function BillingInventorySoftwareCompanyNamakkalPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-200 flex flex-col">
      <Navbar animateLogo={false} />
      <main className="flex-1 pt-24 sm:pt-28">
        <BillingInventorySoftwareCompanyNamakkalBlog />
      </main>
      <Footer />
    </div>
  );
}
