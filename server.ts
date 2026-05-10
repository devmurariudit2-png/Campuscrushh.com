import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Date Planner Spots
  const dateSpots = [
    { id: 1, name: "Indroda Nature Park", vibe: ["chill", "scenic"], distance: "2km from PDEU", type: "outdoor" },
    { id: 2, name: "Akshardham Temple", vibe: ["scenic", "spiritual"], distance: "5km from PDEU", type: "outdoor" },
    { id: 3, name: "The Tea Post", vibe: ["chill", "foodie"], distance: "1km from PDEU", type: "chill" },
    { id: 4, name: "Mahatma Mandir", vibe: ["scenic", "active"], distance: "6km from DAIICT", type: "outdoor" },
    { id: 5, name: "Gift City Club", vibe: ["active", "premium"], distance: "8km from PDEU", type: "premium" },
    { id: 6, name: "Dandi Kutir", vibe: ["scenic", "active"], distance: "5km from GNLU", type: "outdoor" },
    { id: 7, name: "Sarita Udyan", vibe: ["chill", "scenic"], distance: "4km from NIFT", type: "outdoor" },
    { id: 8, name: "The Blue Oven", vibe: ["foodie", "premium"], distance: "3km from DAIICT", type: "foodie" },
  ];

  app.get("/api/date-spots", (req, res) => {
    res.json(dateSpots);
  });

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
