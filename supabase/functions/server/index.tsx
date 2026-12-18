import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();
const BASE = "/make-server-f7380088";

// Change this to a strong password before deploying
const ADMIN_PASSWORD = "maasai@admin2024";
const ADMIN_TOKEN_KEY = "admin_session_token";

app.use("*", logger(console.log));
app.use("/*", cors({
  origin: "*",
  allowHeaders: ["Content-Type", "Authorization"],
  allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  exposeHeaders: ["Content-Length"],
  maxAge: 600,
}));

// Health check
app.get(`${BASE}/health`, (c) => c.json({ status: "ok" }));

// ── Auth helpers ──────────────────────────────────────────────────────────────

function generateToken() {
  return crypto.randomUUID() + "-" + Date.now();
}

async function isValidToken(req: Request): Promise<boolean> {
  const auth = req.headers.get("Authorization");
  if (!auth?.startsWith("Bearer ")) return false;
  const token = auth.slice(7);
  const stored = await kv.get(ADMIN_TOKEN_KEY);
  return stored === token;
}

async function authGuard(c: any, next: any) {
  const valid = await isValidToken(c.req.raw);
  if (!valid) return c.json({ error: "Unauthorized" }, 401);
  await next();
}

// ── Admin auth ────────────────────────────────────────────────────────────────

app.post(`${BASE}/admin/login`, async (c) => {
  const { password } = await c.req.json();
  if (password !== ADMIN_PASSWORD) return c.json({ error: "Invalid password" }, 401);
  const token = generateToken();
  await kv.set(ADMIN_TOKEN_KEY, token);
  return c.json({ token });
});

app.post(`${BASE}/admin/logout`, async (c) => {
  await kv.del(ADMIN_TOKEN_KEY);
  return c.json({ success: true });
});

app.get(`${BASE}/admin/verify`, async (c) => {
  const valid = await isValidToken(c.req.raw);
  return c.json({ valid });
});

// ── Beadwork ──────────────────────────────────────────────────────────────────

app.get(`${BASE}/admin/beadwork`, authGuard, async (c) => {
  return c.json((await kv.get("beadwork_products")) || []);
});
app.post(`${BASE}/admin/beadwork`, authGuard, async (c) => {
  const body = await c.req.json();
  const items = (await kv.get("beadwork_products")) || [];
  const item = { ...body, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  items.push(item);
  await kv.set("beadwork_products", items);
  return c.json(item, 201);
});
app.put(`${BASE}/admin/beadwork/:id`, authGuard, async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json();
  let items = (await kv.get("beadwork_products")) || [];
  items = items.map((i: any) => i.id === id ? { ...i, ...body } : i);
  await kv.set("beadwork_products", items);
  return c.json({ success: true });
});
app.delete(`${BASE}/admin/beadwork/:id`, authGuard, async (c) => {
  const id = c.req.param("id");
  let items = (await kv.get("beadwork_products")) || [];
  items = items.filter((i: any) => i.id !== id);
  await kv.set("beadwork_products", items);
  return c.json({ success: true });
});

// ── Books ─────────────────────────────────────────────────────────────────────

app.get(`${BASE}/admin/books`, authGuard, async (c) => {
  return c.json((await kv.get("book_products")) || []);
});
app.post(`${BASE}/admin/books`, authGuard, async (c) => {
  const body = await c.req.json();
  const items = (await kv.get("book_products")) || [];
  const item = { ...body, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  items.push(item);
  await kv.set("book_products", items);
  return c.json(item, 201);
});
app.put(`${BASE}/admin/books/:id`, authGuard, async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json();
  let items = (await kv.get("book_products")) || [];
  items = items.map((i: any) => i.id === id ? { ...i, ...body } : i);
  await kv.set("book_products", items);
  return c.json({ success: true });
});
app.delete(`${BASE}/admin/books/:id`, authGuard, async (c) => {
  const id = c.req.param("id");
  let items = (await kv.get("book_products")) || [];
  items = items.filter((i: any) => i.id !== id);
  await kv.set("book_products", items);
  return c.json({ success: true });
});

// ── Gallery ───────────────────────────────────────────────────────────────────

app.get(`${BASE}/admin/gallery`, authGuard, async (c) => {
  return c.json((await kv.get("gallery_images")) || []);
});
app.post(`${BASE}/admin/gallery`, authGuard, async (c) => {
  const body = await c.req.json();
  const items = (await kv.get("gallery_images")) || [];
  const item = { ...body, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  items.push(item);
  await kv.set("gallery_images", items);
  return c.json(item, 201);
});
app.put(`${BASE}/admin/gallery/:id`, authGuard, async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json();
  let items = (await kv.get("gallery_images")) || [];
  items = items.map((i: any) => i.id === id ? { ...i, ...body } : i);
  await kv.set("gallery_images", items);
  return c.json({ success: true });
});
app.delete(`${BASE}/admin/gallery/:id`, authGuard, async (c) => {
  const id = c.req.param("id");
  let items = (await kv.get("gallery_images")) || [];
  items = items.filter((i: any) => i.id !== id);
  await kv.set("gallery_images", items);
  return c.json({ success: true });
});

// ── Calendar Events ───────────────────────────────────────────────────────────

app.get(`${BASE}/admin/events`, authGuard, async (c) => {
  return c.json((await kv.get("calendar_events")) || []);
});
app.post(`${BASE}/admin/events`, authGuard, async (c) => {
  const body = await c.req.json();
  const items = (await kv.get("calendar_events")) || [];
  const item = { ...body, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  items.push(item);
  await kv.set("calendar_events", items);
  return c.json(item, 201);
});
app.put(`${BASE}/admin/events/:id`, authGuard, async (c) => {
  const id = c.req.param("id");
  const body = await c.req.json();
  let items = (await kv.get("calendar_events")) || [];
  items = items.map((i: any) => i.id === id ? { ...i, ...body } : i);
  await kv.set("calendar_events", items);
  return c.json({ success: true });
});
app.delete(`${BASE}/admin/events/:id`, authGuard, async (c) => {
  const id = c.req.param("id");
  let items = (await kv.get("calendar_events")) || [];
  items = items.filter((i: any) => i.id !== id);
  await kv.set("calendar_events", items);
  return c.json({ success: true });
});

Deno.serve(app.fetch);
