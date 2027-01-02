import { createHash } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const TOTAL_KEY = "dolbomdoc:visits:total";
const DAILY_KEY_PREFIX = "dolbomdoc:visits:daily:";
const SEEN_KEY_PREFIX = "dolbomdoc:visits:seen:";
const DAILY_TTL_SECONDS = 90 * 24 * 60 * 60; // 90 days
const SEEN_TTL_SECONDS = 2 * 24 * 60 * 60; // 2 days
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

const BOT_UA_PATTERN = new RegExp(
  [
    "bot",
    "crawl",
    "spider",
    "slurp",
    "bingpreview",
    "facebookexternalhit",
    "kakaotalk-scrap",
    "discordbot",
    "telegrambot",
    "whatsapp",
    "twitterbot",
    "linkedinbot",
    "applebot",
    "yeti",
    "daum",
    "googleother",
    "google-inspectiontool",
    "lighthouse",
    "pagespeed",
    "headlesschrome",
    "puppeteer",
    "playwright",
    "selenium",
    "curl\\/",
    "wget\\/",
    "python-requests",
    "node-fetch",
    "undici",
    "axios",
    "go-http-client",
    "java\\/",
    "postman",
    "insomnia",
    "uptime",
    "monitor",
    "checkly",
    "vercel",
  ].join("|"),
  "i",
);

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

function isBotUserAgent(ua: string | null): boolean {
  if (!ua) return true;
  const trimmed = ua.trim();
  if (trimmed.length < 12) return true;
  return BOT_UA_PATTERN.test(trimmed);
}

function getClientIp(request: Request): string | null {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp ? realIp : null;
}

function getHashSalt(): string {
  return (
    process.env.VISITS_HASH_SALT ??
    process.env.UPSTASH_REDIS_REST_TOKEN ??
    process.env.KV_REST_API_TOKEN ??
    "dolbomdoc"
  );
}

function hashIp(kstDate: string, ip: string): string {
  return createHash("sha256").update(`${kstDate}:${getHashSalt()}:${ip}`).digest("hex");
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

async function readSnapshot(config: { url: string; token: string }): Promise<VisitSnapshot> {
  const todayKey = `${DAILY_KEY_PREFIX}${getKstDate()}`;
  const results = await redisRequest(config, "/pipeline", {
    method: "POST",
    body: JSON.stringify([
      ["GET", TOTAL_KEY],
      ["GET", todayKey],
    ]),
  });
  return { total: toCount(results[0]), today: toCount(results[1]) };
}

export async function GET(): Promise<Response> {
  const config = getRedisConfig();
  if (!config) return jsonNoStore({ configured: false });

  try {
    const snapshot = await readSnapshot(config);
    return jsonNoStore({ configured: true, ...snapshot });
  } catch {
    return jsonNoStore({ configured: false });
  }
}

export async function POST(request: Request): Promise<Response> {
  const config = getRedisConfig();
  if (!config) return jsonNoStore({ configured: false });

  try {
    // 봇·자동화 도구 또는 IP를 확인할 수 없는 요청은 집계하지 않는다.
    if (isBotUserAgent(request.headers.get("user-agent"))) {
      const snapshot = await readSnapshot(config);
      return jsonNoStore({ configured: true, ...snapshot, counted: false });
    }
    const ip = getClientIp(request);
    if (!ip) {
      const snapshot = await readSnapshot(config);
      return jsonNoStore({ configured: true, ...snapshot, counted: false });
    }

    const kstDate = getKstDate();
    const todayKey = `${DAILY_KEY_PREFIX}${kstDate}`;
    const seenKey = `${SEEN_KEY_PREFIX}${kstDate}`;
    const ipHash = hashIp(kstDate, ip);

    // 하루 1회 중복 방지: 같은 날 같은 IP 해시가 처음일 때만 증가시킨다.
    const check = await redisRequest(config, "/pipeline", {
      method: "POST",
      body: JSON.stringify([
        ["SADD", seenKey, ipHash],
        ["EXPIRE", seenKey, SEEN_TTL_SECONDS],
        ["GET", TOTAL_KEY],
        ["GET", todayKey],
      ]),
    });
    const added = toCount(check[0]);

    if (added !== 1) {
      const snapshot: VisitSnapshot = {
        total: toCount(check[2]),
        today: toCount(check[3]),
      };
      return jsonNoStore({ configured: true, ...snapshot, counted: false });
    }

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
    return jsonNoStore({ configured: true, ...snapshot, counted: true });
  } catch {
    return jsonNoStore({ configured: false });
  }
}
