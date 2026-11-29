import express, { type Express } from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";
import fs from "fs";
import { publicRouter, adminApiRouter } from "./routes";
import { startScheduler } from "./utils/scheduler.js";
import { seedBlogPosts } from "./utils/blogSeeder.js";
import { syncNewsletterToContacts } from "./routes/newsletter.js";

export type AppRole = "public" | "admin";

export function createApp(role: AppRole): Express {
  const app: Express = express();

  app.use(cors());
  app.use(express.json({ limit: "10mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());

  // Legacy local-disk uploads (pre object-storage). New uploads go straight to the bucket.
  app.use("/uploads", express.static(path.join(process.cwd(), "public", "uploads")));

  // The legacy admin is retained for reads while content and audience data move to
  // BizBrain. Only sign-in is allowed to write through it; every other mutation is
  // refused at the API boundary so stale admin tabs cannot create new records.
  if (role === "admin") {
    app.use("/api", (req, res, next) => {
      const method = req.method.toUpperCase();
      const path = req.originalUrl.split("?")[0];
      const readOnlyMethod = method === "GET" || method === "HEAD" || method === "OPTIONS";
      const adminSignIn = method === "POST" && path === "/api/admin/auth";
      if (readOnlyMethod || adminSignIn) return next();
      return res.status(403).json({
        ok: false,
        error: "Legacy admin is read-only. New enquiries, bookings and content are managed in BizBrain.",
      });
    });
  }

  app.use("/api", role === "admin" ? adminApiRouter : publicRouter);

  const distName = role === "admin" ? "admin" : "public";
  const shellFile = role === "admin" ? "admin.html" : "index.html";
  const frontendDist = path.resolve(process.cwd(), "woman-of-taste", "dist", distName);
  if (fs.existsSync(frontendDist)) {
    // Serve prerendered pages at their clean, canonical no-slash URL. Express static
    // would 301 directory paths to a trailing slash, which makes canonical tags and
    // share links point through an unnecessary redirect.
    app.get(/^\/(?!api\/|uploads\/).*/, (req, res, next) => {
      const relative = decodeURIComponent(req.path).replace(/^\/+|\/+$/g, "");
      const candidate = path.resolve(frontendDist, relative, "index.html");
      if (!candidate.startsWith(frontendDist + path.sep) || !fs.existsSync(candidate)) return next();
      return res.sendFile(candidate);
    });

    app.use(express.static(frontendDist));

    app.get(/^\/(?!api\/|uploads\/).*/, (_req, res) => {
      res.sendFile(path.join(frontendDist, shellFile));
    });
  }

  if (role === "public") {
    // Start the follow-up scheduler
    startScheduler();

    // Seed blog posts on startup (runs once if table is empty)
    seedBlogPosts().catch(console.error);

    // Sync newsletter subscribers → contacts table on startup
    syncNewsletterToContacts().catch(console.error);
  }

  return app;
}
