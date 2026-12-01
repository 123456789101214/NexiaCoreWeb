export type LiveStats = {
  shops: number;
};

function resolveStatsEndpoint(): string | null {
  const rawBase = process.env.NEXIACORE_API_URL?.trim();
  if (!rawBase) return null;

  const cleanBase = rawBase.replace(/\/+$/, "");
  return cleanBase.endsWith("/api")
    ? `${cleanBase}/stats`
    : `${cleanBase}/api/stats`;
}

export async function getStats(): Promise<LiveStats | null> {
  const endpoint = resolveStatsEndpoint();
  const apiKey = process.env.LANDING_STATS_KEY?.trim();

  if (!endpoint || !apiKey) return null;

  try {
    const res = await fetch(endpoint, {
      headers: { "x-api-key": apiKey },
      next: { revalidate: 60 },
    });

    if (!res.ok) return null;

    const data: unknown = await res.json();
    if (
      typeof data === "object" &&
      data !== null &&
      "shops" in data &&
      typeof (data as { shops: unknown }).shops === "number" &&
      Number.isFinite((data as { shops: number }).shops)
    ) {
      return { shops: (data as { shops: number }).shops };
    }

    return null;
  } catch {
    return null;
  }
}