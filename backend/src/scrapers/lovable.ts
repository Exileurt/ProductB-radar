import axios from "axios";
import type { Update } from "../types/update.ts";
import { writeFileSync } from "node:fs";
import { normalizeDate } from "../utils/date.ts";

export const getLovableUpdates = async (): Promise<Update[]> => {
  try {
    const { data } = await axios.get("https://docs.lovable.dev/changelog");
    writeFileSync("lovable.md", data);

    const articles = data.split('<Update label="');
    console.log("[Lovable] Nombre d'articles trouvés:", articles.length);

    return articles
      .slice(1)
      .map((el: string) => {
        const image =
          "https://lovable.dev/cdn-cgi/image/width=400,f=auto,fit=scale-down/img/logo/lovable-icon-bg-light.png";
        const date = normalizeDate(el.split('"')[0] ?? "");
        const titleMatch = el.match(/###\s+(.+)/);
        const title = titleMatch
          ? titleMatch[1].trim().replace(/\*\*/g, "")
          : "";
        const descriptionMatch = el.match(
          /###\s+.+\n\n([\s\S]+?)(?=\n\n###|\n<\/Update>|$)/,
        );
        const description = descriptionMatch
          ? (
              descriptionMatch[1]
                .replace(/<[^>]+>/g, "")
                .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
                .replace(/\*\*/g, "")
                .split(".")[0] + "."
            ).trim()
          : "";

        /* console.log(
          "Date:",
          date,
          "Title:",
          title,
          "description:",
          description,
        );*/
        return {
          source: "Lovable",
          image,
          title,
          date,
          description,
          isActive: true,
        };
      })
      .filter((item: Update) => item.title !== "") as Update[];
  } catch (error) {
    console.log("[Loveable] Failed to fetch releases:", error);
    return [];
  }
};
