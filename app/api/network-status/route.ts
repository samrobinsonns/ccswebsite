import { NextResponse } from "next/server";
import { computeNetworkStatus } from "@/lib/network/network-status";

export const dynamic = "force-dynamic";

/** Live ICMP-derived status for dashboards and polling clients. */
export async function GET() {
  try {
    const payload = await computeNetworkStatus();
    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Unexpected error";
    return NextResponse.json(
      {
        overall: "major-outage" as const,
        checkedAtIso: new Date().toISOString(),
        collapsibleGroups: [],
        standaloneMonitors: [],
        error: msg,
      },
      { status: 500 },
    );
  }
}
