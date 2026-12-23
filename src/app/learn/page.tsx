import { SiteHeader } from "../../components/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter";
import { pageMetadata } from "../../lib/seo";
import { Learning } from "../../components/Learning";
export const metadata = pageMetadata({
  title: "Courses & study guides · Theochron",
  description:
    "Trace biblical themes, explore doctrinal connections and read primary witnesses in eight courses.",
  path: "/learn/",
});
export default function Page() {
  return (
    <>
      <SiteHeader />
      <Learning />
      <SiteFooter />
    </>
  );
}
