// src/scrapers/notion.ts
import axios from "axios";
import * as cheerio from "cheerio";
import type { Update } from "../types/update.ts";
import { normalizeDate } from "../utils/date.ts";

export const getNotionUpdates = async (): Promise<Update[]> => {
  try {
    const { data } = await axios.get("https://www.notion.so/releases");

    //console.log("[Notion] HTML reçu, longueur:", data.length);

    const $ = cheerio.load(data);

    const articles = $('article[class^="release_release"]');
    //console.log("[Notion] Nombre d'articles trouvés:", articles.length);
    const image =
      "https://upload.wikimedia.org/wikipedia/commons/e/e9/Notion-logo.svg";
    return articles
      .map((i, el) => {
        const date = normalizeDate(
          $(el).find('time[class^="release_date"]').text().trim() ?? "",
        );
        const title = $(el)
          .find('a[class^="release_titleLink"] h2') // 👈 corrigé
          .text()
          .trim();
        const href =
          $(el).find('a[class^="release_titleLink"]').attr("href") ?? "";

        const description = (
          $(el).find('p[class^="contentfulRichText"]').text().split(".")[0] +
          "."
        ).trim();

        console.log(`[Notion] Article ${i}:`, {
          title,
          date,
          href,
          description,
        });

        return {
          source: "Notion",
          image,
          title,
          date,
          url: `https://notion.so${href}`,
          description,
          isActive: true,
        };
      })
      .get()
      .filter((item) => item.title !== "") as Update[];
  } catch (err) {
    console.error("[Notion] Failed to fetch releases:", err);
    return [];
  }
};
