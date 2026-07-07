export interface HubStat {
  label: string;
  value: string | number;
}

export interface HubStatus {
  app: string;
  url: string;
  stats: HubStat[];
  updatedAt: string;
}

export type StatusResult =
  | { ok: true; status: HubStatus }
  | { ok: false; error: string };

export async function fetchStatus(endpoint: string): Promise<StatusResult> {
  try {
    const res = await fetch(endpoint, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return { ok: false, error: `Responded with ${res.status}` };
    }
    const status = (await res.json()) as HubStatus;
    return { ok: true, status };
  } catch {
    return { ok: false, error: "Unreachable" };
  }
}
