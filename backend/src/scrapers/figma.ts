import Parser from "rss-parser";
import type { Update } from "../types/update.ts";
import { normalizeDate } from "../utils/date.ts";

const parser = new Parser();

export const getFigmaUpdates = async (): Promise<Update[]> => {
  try {
    const feed = await parser.parseURL(
      "https://www.figma.com/release-notes/feed/atom.xml",
    );

    return feed.items.map((item) => {
      const date = normalizeDate(item.pubDate ?? "");

      return {
        source: "figma",
        image:
          "https://cdn.sanity.io/images/599r6htc/regionalized/5094051dac77593d0f0978bdcbabaf79e5bb855c-1080x1080.png?w=540&q=75&fit=max&auto=format&dpr=2",
        title: item.title ?? "Sans titre",
        date: date,
        url: item.link ?? "",
        description: (item.contentSnippet ?? "").split(".")[0],
        isActive: true,
      };
    }) as Update[];
  } catch (err) {
    console.log("[Figma] Failed to fetch feed:", err);
    return [];
  }
};
