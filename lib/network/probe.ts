import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

export type ProbeMethod = "fping" | "ping";

export interface ProbeOutcome {
  ok: boolean;
  latencyMs?: number;
  method: ProbeMethod;
  detail?: string;
}

function parseFpingLatency(stdout: string): number | undefined {
  const m = stdout.match(/\(([\d.]+)\s*(?:ms)?\)/);
  return m?.[1] ? Number.parseFloat(m[1]) : undefined;
}

type FpingRun = ProbeOutcome | { skip: true };

async function probeFping(host: string): Promise<FpingRun> {
  try {
    const { stdout } = await execFileAsync("fping", ["-e", "-c", "1", "-t", "2000", host], {
      timeout: 8000,
      windowsHide: true,
    });
    const text = stdout.toString();
    if (/is\s+alive/i.test(text) || /\([\d.]+\s*ms/i.test(text)) {
      return { ok: true, latencyMs: parseFpingLatency(text), method: "fping" };
    }
    return { ok: false, method: "fping", detail: text.trim() };
  } catch (err: unknown) {
    const code = typeof err === "object" && err !== null ? (err as { code?: string }).code : undefined;
    if (code === "ENOENT") {
      return { skip: true };
    }
    return { ok: false, method: "fping", detail: err instanceof Error ? err.message : "fping failed" };
  }
}

/** Parse `ping` CLI output common on Unix and Windows. */
function parseGenericPingLatency(stdout: string): number | undefined {
  const win = stdout.match(/time[=<]\s*(\d+)\s*(m?s)/i);
  if (win) return Number.parseInt(win[1], 10);
  const posix = stdout.match(/time[= ]([\d.]+)\s*ms/i);
  if (posix) return Number.parseFloat(posix[1]);
  return undefined;
}

function pingArgs(host: string): { bin: string; args: readonly string[] } {
  const isWin = process.platform === "win32";
  if (isWin) {
    return { bin: "ping", args: ["-n", "1", "-w", "2000", host] };
  }
  return { bin: "ping", args: ["-c", "1", "-W", "2", host] };
}

async function probeSystemPing(host: string): Promise<ProbeOutcome> {
  const { bin, args } = pingArgs(host);
  try {
    const { stdout, stderr } = await execFileAsync(bin, [...args], {
      timeout: 8000,
      windowsHide: true,
    });
    const text = `${stdout}${stderr}`;
    const ok = /TTL=/i.test(text) || /ttl=\d+/i.test(text) || /time[<>=]/i.test(text);
    if (ok) {
      return {
        ok: true,
        latencyMs: parseGenericPingLatency(text),
        method: "ping",
      };
    }
    return { ok: false, method: "ping", detail: text.trim() };
  } catch (err: unknown) {
    return {
      ok: false,
      method: "ping",
      detail: err instanceof Error ? err.message : "ping failed",
    };
  }
}

/** Single ICMP probe: prefer fping; fall back to OS ping when fping is absent (e.g. Windows). */
export async function icmpProbe(host: string): Promise<ProbeOutcome> {
  const fp = await probeFping(host);
  if ("skip" in fp) return probeSystemPing(host);
  return fp;
}
