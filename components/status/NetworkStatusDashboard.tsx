"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  NetworkMonitorGroupSnapshot,
  NetworkMonitorSnapshot,
  NetworkStatusPayload,
} from "@/lib/network/network-status";

/** Avoid displaying addresses from ICMP tooling stderr/output. */
function redactIPs(text: string): string {
  return text.replace(/\b(?:\d{1,3}\.){3}\d{1,3}\b/g, "[…]");
}

function overallBannerTone(overall: NetworkStatusPayload["overall"]): {
  bg: string;
  message: string;
} {
  if (overall === "operational") {
    return {
      bg: "bg-emerald-600",
      message: "All systems operational",
    };
  }
  if (overall === "degraded") {
    return {
      bg: "bg-amber-500",
      message: "Some systems unavailable",
    };
  }
  return {
    bg: "bg-red-600",
    message: "Service disruption",
  };
}

function rollupGroup(monitors: NetworkMonitorSnapshot[]): {
  label: string;
  badgeClass: string;
} {
  const okCount = monitors.filter((x) => x.current.ok).length;
  const allUp = okCount === monitors.length;
  const noneUp = okCount === 0;
  if (allUp) {
    return { label: "Operational", badgeClass: "bg-emerald-50 text-emerald-800" };
  }
  if (noneUp) {
    return { label: "Unavailable", badgeClass: "bg-red-50 text-red-800" };
  }
  return { label: "Partial", badgeClass: "bg-amber-50 text-amber-900" };
}

function MonitorRow({ m }: { m: NetworkMonitorSnapshot }) {
  const ok = m.current.ok;
  const statusLabel = ok ? "Operational" : "Unavailable";
  const errorDetail = !ok && m.current.detail ? redactIPs(m.current.detail) : null;

  return (
    <li className="border-t border-slate-100 px-4 py-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4 first:border-t-0">
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={`shrink-0 h-2.5 w-2.5 rounded-full ${ok ? "bg-emerald-500" : "bg-red-500"}`}
          aria-hidden
        />
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900">{m.label}</p>
        </div>
      </div>
      <div className="sm:text-right sm:shrink-0">
        <span
          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
            ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"
          }`}
        >
          {statusLabel}
        </span>
        {errorDetail ? (
          <p className="text-xs text-red-600 mt-2 max-w-md sm:text-right sm:ml-auto break-words">
            {errorDetail.slice(0, 240)}
            {errorDetail.length > 240 ? "…" : ""}
          </p>
        ) : null}
      </div>
    </li>
  );
}

function CollapsibleMonitorGroup({ group }: { group: NetworkMonitorGroupSnapshot }) {
  const [open, setOpen] = useState(true);
  const rollup = rollupGroup(group.monitors);

  return (
    <details
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
      className="rounded-lg border border-slate-200 bg-white shadow-sm overflow-hidden group"
    >
      <summary className="flex cursor-pointer items-center justify-between gap-4 px-4 py-4 list-none [&::-webkit-details-marker]:hidden">
        <span className="text-base font-bold text-slate-900">{group.title}</span>
        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${rollup.badgeClass}`}
          >
            {rollup.label}
          </span>
          <span className="inline-block shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </span>
        </div>
      </summary>
      <ul className="pb-2">
        {group.monitors.map((m) => (
          <MonitorRow key={m.id} m={m} />
        ))}
      </ul>
    </details>
  );
}

export function NetworkStatusDashboard(props: {
  initial: NetworkStatusPayload;
}) {
  const [snapshot, setSnapshot] = useState<NetworkStatusPayload>(props.initial);
  const [pollError, setPollError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch("/api/network-status", { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as NetworkStatusPayload;
      setSnapshot(data);
      setPollError(null);
    } catch {
      setPollError("Could not refresh status from the API.");
    }
  }, []);

  useEffect(() => {
    const id = window.setInterval(refresh, 60_000);
    return () => window.clearInterval(id);
  }, [refresh]);

  const banner = overallBannerTone(snapshot.overall);

  return (
    <div className="min-h-[70vh] bg-slate-100">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">CCS Leeds</p>
            <h1 className="text-2xl font-bold text-slate-900">Network status</h1>
          </div>
          <div className="text-right text-xs text-slate-500">
            Last check:{" "}
            <time dateTime={snapshot.checkedAtIso}>
              {new Date(snapshot.checkedAtIso).toLocaleString()}
            </time>
          </div>
        </div>

        <div className={`${banner.bg} text-white rounded-md px-5 py-4 text-center shadow-sm`}>
          <p className="text-lg font-semibold">{banner.message}</p>
        </div>

        {pollError && (
          <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
            {pollError}
          </p>
        )}

        <div className="space-y-3">
          {snapshot.collapsibleGroups.map((group) => (
            <CollapsibleMonitorGroup key={group.id} group={group} />
          ))}

          <ul className="space-y-3">
            {snapshot.standaloneMonitors.map((m) => {
              const errorDetail =
                !m.current.ok && m.current.detail ? redactIPs(m.current.detail) : null;
              return (
                <li
                  key={m.id}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-4 shadow-sm flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`shrink-0 h-2.5 w-2.5 rounded-full ${
                        m.current.ok ? "bg-emerald-500" : "bg-red-500"
                      }`}
                      aria-hidden
                    />
                    <div className="min-w-0">
                      <h2 className="text-base font-bold text-slate-900">{m.label}</h2>
                    </div>
                  </div>
                  <div className="sm:text-right sm:shrink-0">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        m.current.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"
                      }`}
                    >
                      {m.current.ok ? "Operational" : "Unavailable"}
                    </span>
                    {errorDetail ? (
                      <p className="text-xs text-red-600 mt-2 max-w-md sm:text-right sm:ml-auto break-words">
                        {errorDetail.slice(0, 240)}
                        {errorDetail.length > 240 ? "…" : ""}
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
    </div>
  );
}
