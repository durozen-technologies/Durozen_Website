import type { Metadata } from "next";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import WhatsAppMarketingChatbotNamakkalBlog from "@/components/blog/WhatsAppMarketingChatbotNamakkalBlog";

export const metadata: Metadata = {
  title: "WhatsApp Marketing & Chatbot Automation Company in Namakkal | Durozen Technologies",
  description:
    "Looking for a WhatsApp marketing and chatbot automation company in Namakkal? Durozen builds official WhatsApp Business API workflows, AI chatbots, and CRM lead automation.",
  alternates: {
    canonical: "/blog/whatsapp-marketing-chatbot-automation-company-in-namakkal",
  },
  openGraph: {
    title: "WhatsApp Marketing & Chatbot Automation Company in Namakkal | Durozen Technologies",
    description:
      "Looking for a WhatsApp marketing and chatbot automation company in Namakkal? Durozen builds official WhatsApp Business API workflows, AI chatbots, and CRM lead automation.",
    url: "https://durozen.in/blog/whatsapp-marketing-chatbot-automation-company-in-namakkal",
    type: "article",
    siteName: "Durozen Technologies",
  },
};

export default function WhatsAppMarketingChatbotNamakkalPage() {
  return (
    <div className="min-h-screen bg-[#070b14] text-slate-200 flex flex-col">
      <Navbar animateLogo={false} />
      <main className="flex-1 pt-24 sm:pt-28">
        <WhatsAppMarketingChatbotNamakkalBlog />
      </main>
      <Footer />
    </div>
  );
}
