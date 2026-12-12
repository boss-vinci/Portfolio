import {
  createHmac,
  randomUUID,
  timingSafeEqual,
  createHash,
} from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { inbox, readSite, save, upload } from "../../storage";
import type { Content } from "../../content";
const cookie = "__Host-portfolio";
function equal(x: string, y: string) {
  const digest = (s: string) => createHash("sha256").update(s).digest();
  return timingSafeEqual(digest(x), digest(y));
}
function sign(key: string, id: string) {
  return createHmac("sha256", key)
    .update("portfolio-session:" + id)
    .digest("hex");
}
function valid(c: Content) {
  const field = (s: string, n = 200) =>
    typeof s === "string" && !!s.trim() && s.length <= n;
  const url = (s: string) =>
    s === "" ||
    (field(s, 1000) && URL.canParse(s) && new URL(s).protocol === "https:");
  return (
    c &&
    field(c.title) &&
    field(c.bio, 5000) &&
    typeof c.available === "boolean" &&
    Array.isArray(c.projects) &&
    c.projects.length <= 60 &&
    c.projects.every(
      (p) =>
        p &&
        field(p.title) &&
        field(p.description, 1200) &&
        field(p.stack, 400) &&
        url(p.repo) &&
        (url(p.live) || p.live === "#home") &&
        typeof p.demo === "boolean",
    ) &&
    Array.isArray(c.skills) &&
    c.skills.length <= 30 &&
    c.skills.every(
      (v) =>
        Array.isArray(v) && v.length === 2 && field(v[0]) && field(v[1], 600),
    )
  );
}
function reply(body: object, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (
    !origin ||
    !URL.canParse(origin) ||
    req.headers.get("host") !== new URL(origin).host ||
    req.headers.get("x-portfolio") !== "admin" ||
    (process.env.VERCEL && origin !== "https://vincentmichael.dev")
  )
    return reply({ error: "Open the dashboard on vincentmichael.dev." }, 403);
  const action = req.nextUrl.searchParams.get("action");
  const key = process.env.ADMIN_PASSWORD;
  const options = {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
  } as const;
  if (action === "logout") {
    const r = reply({ ok: true });
    r.cookies.set(cookie, "", { ...options, maxAge: 0 });
    return r;
  }
  if (!key)
    return reply(
      { error: "Set ADMIN_PASSWORD in Vercel Production and redeploy." },
      503,
    );
  if (Array.from(key.trim()).length < 15)
    return reply(
      {
        error:
          "The saved admin password is too short. Set ADMIN_PASSWORD to at least 15 characters in Vercel Production and redeploy.",
      },
      503,
    );
  if (/[\r\n]/.test(key))
    return reply(
      {
        error:
          "The saved password contains a line break. Save it on one line in Vercel and redeploy.",
      },
      503,
    );
  if (action === "login") {
    const { password } = (await req.json().catch(() => null)) || {};
    if (typeof password !== "string" || !equal(password, key))
      return reply({ error: "Incorrect password." }, 401);
    const id = Date.now() + "." + randomUUID();
    const r = reply({ ok: true });
    r.cookies.set(cookie, id + "." + sign(key, id), {
      ...options,
      maxAge: 3600,
    });
    return r;
  }
  const [time, nonce, signature] =
    req.cookies.get(cookie)?.value.split(".") || [];
  const age = Date.now() - Number(time);
  if (
    !signature ||
    !(age >= 0 && age < 3600000) ||
    !equal(signature, sign(key, time + "." + nonce))
  )
    return reply({ error: "Please sign in again." }, 401);
  try {
    if (action === "inbox") {
      const offset = Number(req.nextUrl.searchParams.get("offset"));
      return reply(
        await inbox(Number.isSafeInteger(offset) && offset >= 0 ? offset : 0),
      );
    }
    if (action === "load") return reply(await readSite());
    if (action !== "save") return reply({ error: "Invalid request." }, 400);
    const form = await req.formData();
    const content = JSON.parse(String(form.get("content")));
    if (!valid(content))
      return reply({ error: "Complete the fields and use HTTPS links." }, 422);
    const current = await readSite();
    if (form.get("version") !== current.version)
      return reply(
        { error: "This page changed in another tab. Reload before editing." },
        409,
      );
    content.resume = current.content.resume;
    const file = form.get("pdf");
    if (file instanceof File) {
      const id = await upload(file);
      if (!id) return reply({ error: "Choose a PDF under 4 MB." }, 422);
      content.resume = id;
    }
    const version = await save(content, current.version);
    return reply({ version, content });
  } catch {
    return reply(
      {
        error:
          "Storage unavailable or another edit was saved. Refresh and try again.",
      },
      503,
    );
  }
}
