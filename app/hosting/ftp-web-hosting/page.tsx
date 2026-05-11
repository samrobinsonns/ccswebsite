import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureList } from "@/components/ui/FeatureList";
import { Button } from "@/components/ui/Button";
import { CTABanner } from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "FTP web hosting",
  description:
    "FTP and SFTP enabled hosting packages from CCS Leeds for developers, integrations and bulk file workflows alongside web and email workloads.",
};

export default function FtpWebHostingPage() {
  return (
    <>
      <PageHero
        subtitle="Hosting"
        title="FTP / SFTP access for uploads, feeds and integrations"
        description="Retain classic FTP ergonomics whilst benefiting from CCS resilient UK infrastructure, TLS-capable transports and quotas aligned to compliance requirements."
      />
      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-4 space-y-6 text-slate-700 leading-relaxed">
          <p>
            Many CMS, ERP and CCTV vendors still mandate scheduled FTP pushes. CCS provisions isolated
            chroots, rotates credentials programmatically upon request and can integrate IP allowlisting
            for partner feeds.
          </p>
          <FeatureList
            features={[
              "Explicit FTPS / SFTP preferencing for modern clients",
              "Per-user ACLs restricting visibility between sites",
              "Optional AV scanning on ingest paths",
              "Works alongside existing web-hosting tiers",
            ]}
          />
          <Button href="/hosting/web-hosting" variant="outline">
            Bundle with web hosting
          </Button>
        </div>
      </section>
      <CTABanner />
    </>
  );
}
