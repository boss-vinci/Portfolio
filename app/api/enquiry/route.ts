import { put } from "@vercel/blob";
export async function POST(req: Request) {
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    Number(req.headers.get("content-length")) > 16000
  )
    return new Response(null, { status: 400 });
  const data = await req.json().catch(() => null);
  if (
    !data ||
    data.website ||
    !["name", "email", "message"].every(
      (k) =>
        typeof data[k] === "string" &&
        data[k].trim() &&
        data[k].length <= (k === "message" ? 3000 : 150),
    ) ||
    !/^\S+@\S+\.\S+$/.test(data.email)
  )
    return new Response(null, { status: 422 });
  const { name, email, message } = data;
  try {
    await put(
      "enquiries/" +
        new Date().toISOString().replaceAll(":", "-") +
        "-" +
        crypto.randomUUID() +
        ".json",
      JSON.stringify({ name, email, message }),
      { access: "private", contentType: "application/json" },
    );
    return Response.json({ ok: true });
  } catch {
    return new Response(null, { status: 503 });
  }
}
