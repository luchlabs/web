// Reichert Projekte um Live-Daten aus GitHub an. Läuft nur beim Build.
// Fällt GitHub aus (offline, Rate-Limit), baut die Seite trotzdem – nur ohne diese Daten.

export interface RepoInfo {
  url: string;
  geaendert: Date;
  sterne: number;
  sprache: string | null;
  lizenz: string | null;
}

// Optional: GITHUB_TOKEN in .env hebt das Limit von 60 auf 5000 Anfragen/Stunde
const token = import.meta.env.GITHUB_TOKEN || process.env.GITHUB_TOKEN;
const headers: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

const cache = new Map<string, Promise<RepoInfo | null>>();

export function repoInfo(repo?: string): Promise<RepoInfo | null> {
  if (!repo) return Promise.resolve(null);
  if (!cache.has(repo)) cache.set(repo, lade(repo));
  return cache.get(repo)!;
}

async function lade(repo: string): Promise<RepoInfo | null> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, { headers });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    const m = await res.json();
    return {
      url: m.html_url,
      geaendert: new Date(m.pushed_at),
      sterne: m.stargazers_count,
      sprache: m.language,
      // NOASSERTION: GitHub hat eine Lizenzdatei gefunden, kann sie aber nicht zuordnen
      lizenz: m.license && m.license.spdx_id !== "NOASSERTION" ? m.license.spdx_id : null,
    };
  } catch (e) {
    console.warn(`[github] ${repo} nicht geladen: ${e}`);
    return { url: `https://github.com/${repo}`, geaendert: new Date(NaN), sterne: 0, sprache: null, lizenz: null };
  }
}

export const datumDE = (d: Date) =>
  isNaN(d.getTime()) ? "–" : d.toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
