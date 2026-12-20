import { getCollection } from "astro:content";

// Drafts show in `npm run dev` and in a build with SHOW_DRAFTS=1; never in the published site.
export const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === "1";
const visible = (e: { data: { draft?: boolean } }) => showDrafts || !e.data.draft;

export async function getLog() {
  return (await getCollection("log", visible)).sort((a, b) => +b.data.date - +a.data.date);
}
export async function getWriting() {
  return (await getCollection("writing", visible)).sort((a, b) => +b.data.date - +a.data.date);
}
export async function getProjects() {
  return (await getCollection("projects", visible)).sort((a, b) => a.data.order - b.data.order);
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export const monthYear = (d: Date) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;

// First sentence of a markdown body, for list views.
export function excerpt(body = "", max = 180) {
  const text = body
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_#>`]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const first = text.match(/^.*?(?<!\b(?:Prof|Dr|D\.C|e\.g|i\.e|vs|al|St|U\.S))[.!?](\s+(?=[A-Z“"(])|$)/)?.[0] ?? text;
  return first.length > max ? first.slice(0, max).replace(/\s\S*$/, "") + "…" : first.trim();
}

export const withBase = (p: string) => (import.meta.env.BASE_URL.replace(/\/$/, "") + p);
