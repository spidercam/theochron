import localFont from "next/font/local";
import "@ui-sdk/core/web.css";
import "../fonts.css";
import "../style.css";

const inter = localFont({
  src: "../assets/fonts/inter-latin.woff2",
  weight: "400 700",
  variable: "--inter",
  adjustFontFallback: false,
});
const garamond = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/eb-garamond/files/eb-garamond-latin-wght-normal.woff2",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource-variable/eb-garamond/files/eb-garamond-latin-wght-italic.woff2",
      style: "italic",
    },
  ],
  weight: "400 800",
  variable: "--garamond",
  adjustFontFallback: false,
});
export const viewport = { themeColor: "#f8f5ee" };
export const metadata = { icons: { icon: "/mark.svg" } };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${garamond.variable}`}>
      <body>{children}</body>
    </html>
  );
}
