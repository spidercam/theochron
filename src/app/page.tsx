import { App } from "../App";
import "../index.css";

const title = "Theochron · Systematic Theology";
const description =
  "Explore twelve areas of Christian doctrine, compare traditions and trace their differences through historical quotations.";
const url = "https://theochron.com/";
export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "Theochron",
    type: "website",
  },
  twitter: { card: "summary", title, description },
};
export default function Home() {
  return <App />;
}
