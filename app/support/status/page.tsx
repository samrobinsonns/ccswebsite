import type { Metadata } from "next";
import Link from "next/link";
import { NetworkStatusDashboard } from "@/components/status/NetworkStatusDashboard";
import { computeNetworkStatus } from "@/lib/network/network-status";

export const metadata: Metadata = {
  title: "Network status",
  description:
    "Live health check for CCS Leeds monitored network services. Shows current operational status per service.",
};

export const dynamic = "force-dynamic";

export default async function NetworkStatusPage() {
  const initial = await computeNetworkStatus();

  return (
    <>
      {/* Compact nav home link - status page intentionally light on chrome */}
      <div className="bg-slate-900 text-xs text-slate-400 px-4 py-2">
        <div className="max-w-4xl mx-auto">
          <Link href="/support" className="hover:text-white transition-colors">
            ← Support hub
          </Link>
          <span className="mx-2 text-slate-600">/</span>
          <span className="text-slate-300">Network status</span>
        </div>
      </div>
      <NetworkStatusDashboard initial={initial} />
    </>
  );
}
