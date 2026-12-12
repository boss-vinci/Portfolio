import "./style.css";
import "@fontsource-variable/inter";
export const metadata = {
  title: "Vincent Michael — Web & App Developer | Digital Experience Creator",
  description:
    "Explore websites, apps and digital design by Vincent Michael, a software engineering student and developer in Port Harcourt, Nigeria.",
  metadataBase: new URL(
    "https://" +
      (process.env.VERCEL_PROJECT_PRODUCTION_URL ||
        "vincent-michael-portfolio.vercel.app"),
  ),
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
