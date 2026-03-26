import fastify from "fastify";
import cors from "@fastify/cors";

import { updateRoutes } from "./routes/updates.ts";

const server = fastify();

await server.register(cors, {
  origin: "http://localhost:5173", // ton frontend Vite
  methods: ["GET", "POST", "PUT", "DELETE"],
});

server.register(updateRoutes);

server.listen({ port: 3000 }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server listening at ${address}`);
});
