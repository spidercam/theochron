import { App } from "../App";
import "../index.css";

const title = "Theochron · Systematic Theology";
const description =
  "Explore ten areas of Christian doctrine through historical quotations from the early Church Fathers and five Christian traditions.";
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
