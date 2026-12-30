export const dynamic = "force-dynamic";

const TOTAL_KEY = "dolbomdoc:visits:total";
const DAILY_KEY_PREFIX = "dolbomdoc:visits:daily:";
const DAILY_TTL_SECONDS = 90 * 24 * 60 * 60; // 90 days
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

type VisitSnapshot = { total: number; today: number };

type UpstashResult = { result?: unknown; error?: unknown };

function getRedisConfig(): { url: string; token: string } | null {
  const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ""), token };
}

/** YYYY-MM-DD in Asia/Seoul (KST). */
function getKstDate(now: Date = new Date()): string {
  return new Date(now.getTime() + KST_OFFSET_MS).toISOString().slice(0, 10);
}

function toCount(value: unknown): number {
  const n = typeof value === "number" ? value : Number(value);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
}

async function redisRequest(
  config: { url: string; token: string },
  path: string,
  init?: RequestInit,
): Promise<unknown[]> {
  const res = await fetch(`${config.url}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${config.token}`,
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Upstash request failed: ${res.status}`);
  const data: unknown = await res.json();
  if (!Array.isArray(data)) throw new Error("Unexpected Upstash response");
  for (const item of data as UpstashResult[]) {
    if (item && typeof item === "object" && "error" in item && item.error) {
      throw new Error("Upstash command error");
    }
  }
  return (data as UpstashResult[]).map((item) => item?.result);
}

function jsonNoStore(body: Record<string, unknown>): Response {
  return Response.json(body, {
    status: 200,
    headers: { "Cache-Control": "no-store, max-age=0" },
  });
}

export async function GET(): Promise<Response> {
  const config = getRedisConfig();
  if (!config) return jsonNoStore({ configured: false });

  try {
    const todayKey = `${DAILY_KEY_PREFIX}${getKstDate()}`;
    const results = await redisRequest(config, "/pipeline", {
      method: "POST",
      body: JSON.stringify([
        ["GET", TOTAL_KEY],
        ["GET", todayKey],
      ]),
    });
    const snapshot: VisitSnapshot = {
      total: toCount(results[0]),
      today: toCount(results[1]),
    };
    return jsonNoStore({ configured: true, ...snapshot });
  } catch {
    return jsonNoStore({ configured: false });
  }
}

export async function POST(): Promise<Response> {
  const config = getRedisConfig();
  if (!config) return jsonNoStore({ configured: false });

  try {
    const todayKey = `${DAILY_KEY_PREFIX}${getKstDate()}`;
    const results = await redisRequest(config, "/pipeline", {
      method: "POST",
      body: JSON.stringify([
        ["INCR", TOTAL_KEY],
        ["INCR", todayKey],
        ["EXPIRE", todayKey, DAILY_TTL_SECONDS],
      ]),
    });
    const snapshot: VisitSnapshot = {
      total: toCount(results[0]),
      today: toCount(results[1]),
    };
    return jsonNoStore({ configured: true, ...snapshot });
  } catch {
    return jsonNoStore({ configured: false });
  }
}
