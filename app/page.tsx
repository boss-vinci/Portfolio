import Portfolio from "./Portfolio";
import { readSite } from "./storage";
import { defaults } from "./content";
export const dynamic = "force-dynamic";
export default async function Home() {
  const content = await readSite()
    .then((r) => r.content)
    .catch(() => defaults);
  return <Portfolio content={content} />;
}
