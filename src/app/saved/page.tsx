import { SiteHeader } from "../../components/SiteHeader";
import { NotebookClient } from "../../components/NotebookClient";
import { pageMetadata } from "../../lib/seo";

const title = "Study Notebook · Theochron";
const description =
  "Review your saved systematic theology studies, bookmarked quotations, and personal margin notes.";

export const metadata = pageMetadata({
  title,
  description,
  path: "/saved/",
  noIndex: true,
});

export default function SavedPage() {
  return (
    <>
      <SiteHeader active="saved" />
      <NotebookClient />
    </>
  );
}
