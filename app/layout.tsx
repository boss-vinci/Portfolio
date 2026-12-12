import "./style.css";
import "@fontsource-variable/inter";
const home = "https://vincent-michael-portfolio.vercel.app/";
const profile = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: home,
  mainEntity: {
    "@type": "Person",
    name: "Vincent Michael",
    jobTitle: "Web & App Developer",
    url: home,
    sameAs: ["https://github.com/boss-vinci"],
  },
};

export const metadata = {
  title: "Vincent Michael — Web & App Developer | Digital Experience Creator",
  description:
    "Explore websites, apps and digital design by Vincent Michael, a software engineering student and developer in Port Harcourt, Nigeria.",
  metadataBase: new URL(home),
  alternates: { canonical: home },
  robots: { index: true, follow: true },
  twitter: { card: "summary_large_image" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }}
        />
        {children}
      </body>
    </html>
  );
}
