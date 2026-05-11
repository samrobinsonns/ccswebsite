import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { HighlightedServices } from "@/components/sections/HighlightedServices";
import { FeaturedServices } from "@/components/sections/FeaturedServices";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "CCS Leeds - Leased Lines, Broadband & Web Hosting",
  description:
    "CCS Leeds are experts in leased lines, broadband services and web hosting. Providing reliable, secure UK internet connectivity and data centre services.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesGrid />
      <HighlightedServices />
      <FeaturedServices />
      <CTABanner />
    </>
  );
}
