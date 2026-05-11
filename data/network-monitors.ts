export interface NetworkMonitor {
  id: string;
  label: string;
  /** ICMP target – IPv4 or resolvable hostname */
  host: string;
}

export interface NetworkMonitorCollapsibleGroup {
  id: string;
  title: string;
  monitors: NetworkMonitor[];
}

/** Collapsible sections (e.g. core routers under "Core"). */
export const networkMonitorCollapsibleGroups: NetworkMonitorCollapsibleGroup[] = [
  {
    id: "core",
    title: "Core",
    monitors: [
      { id: "core-router-1", label: "Core router 1", host: "188.92.232.1" },
      { id: "core-router-2", label: "Core router 2", host: "188.92.232.2" },
      { id: "core-interconnect-1", label: "Core Interconnect 1", host: "188.92.232.22" },
      { id: "core-interconnect-2", label: "Core Interconnect 2", host: "178.248.33.250" },
    ],
  },
];

/** Shown as top-level rows (outside any dropdown). */
export const networkMonitorsStandalone: NetworkMonitor[] = [
  { id: "colocation", label: "Colocation", host: "77.95.176.5" },
  { id: "voip-services", label: "VOIP Services", host: "178.248.33.114" },
];

export function allNetworkMonitorsFlat(): NetworkMonitor[] {
  return [...networkMonitorCollapsibleGroups.flatMap((g) => g.monitors), ...networkMonitorsStandalone];
}
