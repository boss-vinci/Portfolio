import { get, put, list } from "@vercel/blob";
import { defaults, type Content } from "./content";
const file = "portfolio/content.json";
const options = { access: "private", useCache: false } as const;
export async function readSite(): Promise<{
  content: Content;
  version: string;
}> {
  const result = await get(file, options);
  if (!result) return { content: defaults, version: "" };
  return {
    content: await new Response(result.stream).json(),
    version: result.blob.etag,
  };
}
export async function save(content: Content, version: string) {
  const r = await put(file, JSON.stringify(content), {
    access: "private",
    contentType: "application/json",
    allowOverwrite: !!version,
    ...(version ? { ifMatch: version } : {}),
  });
  return r.etag;
}
export async function inbox(offset: number) {
  const entries = [];
  let cursor: string | undefined;
  do {
    const result = await list({ prefix: "enquiries/", cursor });
    entries.push(...result.blobs);
    cursor = result.hasMore ? result.cursor : undefined;
  } while (cursor);
  entries.sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime());
  const items = await Promise.all(
    entries.slice(offset, offset + 10).map(async (b) => {
      const r = await get(b.pathname, options);
      if (!r) throw Error();
      const { name, email, message } = await new Response(r.stream).json();
      return { name, email, message, date: b.uploadedAt, id: b.pathname };
    }),
  );
  return { items, total: entries.length };
}
export async function upload(file: File) {
  if (
    file.type !== "application/pdf" ||
    file.size > 4_000_000 ||
    (await file.slice(0, 5).text()) !== "%PDF-"
  )
    return null;
  const id = crypto.randomUUID();
  await put("portfolio/" + id + ".pdf", file, {
    access: "private",
    contentType: "application/pdf",
  });
  return id;
}
export async function resume() {
  const { content } = await readSite();
  return content.resume
    ? get("portfolio/" + content.resume + ".pdf", options)
    : null;
}
