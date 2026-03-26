import { type FastifyInstance } from "fastify";
import { getFigmaUpdates } from "../scrapers/figma.ts";
import { getNotionUpdates } from "../scrapers/notion.ts";
import { getLovableUpdates } from "../scrapers/lovable.ts";

export const updateRoutes = async (app: FastifyInstance): Promise<void> => {
  app.get("/updates", async (req, res) => {
    const figma = await getFigmaUpdates();
    const notion = await getNotionUpdates();
    const lovable = await getLovableUpdates();
    return [...lovable, ...notion, ...figma];
  });
};
