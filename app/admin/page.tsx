import Dashboard from "./Dashboard";
import "./admin.css";
export const metadata = {
  title: "Owner dashboard | Vincent Michael",
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};
export default function Admin() {
  return <Dashboard />;
}
