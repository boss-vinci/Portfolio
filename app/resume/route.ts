import { resume } from "../storage";
export async function GET() {
  const file = await resume();
  if (!file) return new Response(null, { status: 404 });
  return new Response(file.stream, {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": 'inline; filename="Vincent-Michael.pdf"',
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
      "content-security-policy": "sandbox",
    },
  });
}
