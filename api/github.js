// Public profile data only. Keep GitHub requests out of the critical rendering path.
export function parseCalendar(html) {
  const counts = new Map();
  for (const [, id, count] of html.matchAll(
    /<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /gi,
  )) {
    counts.set(id, count === "No" ? 0 : Number(count.replaceAll(",", "")));
  }
  const days = [];
  for (const [tag] of html.matchAll(/<td\b[^>]*data-date="\d{4}-\d{2}-\d{2}"[^>]*>/g)) {
    const date = tag.match(/data-date="([^"]+)"/)[1];
    const count = counts.get(tag.match(/\bid="([^"]+)"/)?.[1]);
    if (Number.isInteger(count)) days.push([date, count]);
  }
  days.sort(([a], [b]) => a.localeCompare(b));
  if (
    days.length < 365 ||
    days.length > 371 ||
    days.some(([d], i) => Date.parse(d) !== Date.parse(days[0][0]) + i * 86400000)
  )
    throw new Error("Incomplete contribution history");
  return { start: days[0][0], counts: days.map(([, count]) => count) };
}

async function read(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(5000),
    headers: { "User-Agent": "princesourov-portfolio", "Accept-Language": "en-US" },
  });
  if (!response.ok) throw new Error("GitHub unavailable");
  return response;
}
async function repositories() {
  const repos = [];
  for (let page = 1; page <= 10; page++) {
    const batch = await (
      await read("https://api.github.com/users/princesourov/repos?per_page=100&page=" + page)
    ).json();
    repos.push(...batch);
    if (batch.length < 100) return repos;
  }
  throw new Error("Incomplete repository list");
}

export default async function handler(request, response) {
  if (request.method !== "GET") return response.status(405).end();
  try {
    const [graph, repos] = await Promise.all([
      read("https://github.com/users/princesourov/contributions")
        .then((r) => r.text())
        .then(parseCalendar),
      repositories(),
    ]);
    const stars = repos.reduce((n, r) => n + r.stargazers_count, 0);
    response.setHeader(
      "Cache-Control",
      "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400",
    );
    response.status(200).json({ ...graph, repos: repos.length, stars });
  } catch {
    response.status(503).json({ error: "GitHub unavailable" });
  }
}
