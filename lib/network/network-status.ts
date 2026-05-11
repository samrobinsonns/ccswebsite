import {
  allNetworkMonitorsFlat,
  networkMonitorCollapsibleGroups,
  networkMonitorsStandalone,
  type NetworkMonitor,
} from "@/data/network-monitors";
import type { ProbeOutcome } from "@/lib/network/probe";
import { icmpProbe } from "@/lib/network/probe";

export type ServiceHealth = "operational" | "degraded" | "major-outage" | "unverified";

export interface NetworkMonitorSnapshot {
  id: string;
  label: string;
  current: ProbeOutcome;
}

export interface NetworkMonitorGroupSnapshot {
  id: string;
  title: string;
  monitors: NetworkMonitorSnapshot[];
}

export interface NetworkStatusPayload {
  overall: ServiceHealth;
  checkedAtIso: string;
  collapsibleGroups: NetworkMonitorGroupSnapshot[];
  standaloneMonitors: NetworkMonitorSnapshot[];
}

function classifyCurrent(out: ProbeOutcome): ServiceHealth | "omit" {
  if (out.liveCheckUnavailable) return "omit";
  if (out.ok) return "operational";
  return "major-outage";
}

function rollupOverall(monitors: NetworkMonitorSnapshot[]): ServiceHealth {
  const stats = monitors
    .map((m) => classifyCurrent(m.current))
    .filter((s): s is ServiceHealth => s !== "omit");

  if (stats.length === 0) return "unverified";
  if (stats.every((s) => s === "operational")) return "operational";
  if (stats.every((s) => s === "major-outage")) return "major-outage";
  return "degraded";
}

/** Probe all monitored hosts and return grouped + standalone snapshots. */
export async function computeNetworkStatus(): Promise<NetworkStatusPayload> {
  const flat = allNetworkMonitorsFlat();

  const results = await Promise.all(
    flat.map(async (m) => {
      const out = await icmpProbe(m.host);
      return [m.id, { id: m.id, label: m.label, current: out } as NetworkMonitorSnapshot] as const;
    }),
  );

  const byId = new Map<string, NetworkMonitorSnapshot>(results);

  function snapshotsFor(monitors: NetworkMonitor[]): NetworkMonitorSnapshot[] {
    return monitors.map((m) => {
      const s = byId.get(m.id);
      if (!s) {
        throw new Error(`Missing probe result for monitor ${m.id}`);
      }
      return s;
    });
  }

  const collapsibleGroups: NetworkMonitorGroupSnapshot[] =
    networkMonitorCollapsibleGroups.map((g) => ({
      id: g.id,
      title: g.title,
      monitors: snapshotsFor(g.monitors),
    }));

  const standaloneMonitors = snapshotsFor(networkMonitorsStandalone);

  const allSnapshots = snapshotsFor([...flat]);

  return {
    overall: rollupOverall(allSnapshots),
    checkedAtIso: new Date().toISOString(),
    collapsibleGroups,
    standaloneMonitors,
  };
}
