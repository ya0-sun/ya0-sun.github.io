import rss from "@astrojs/rss";
import { getLog, excerpt } from "../lib";
import { site } from "../site.config";
export async function GET(context) {
  const items = await getLog();
  return rss({
    title: `${site.name}: log`,
    description: site.topLine,
    site: context.site,
    items: items.map((e) => ({ title: e.data.title, pubDate: e.data.date, description: excerpt(e.body, 400), link: `/log/${e.id}/` })),
  });
}
