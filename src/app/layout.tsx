import type { Metadata } from "next";
import localFont from "next/font/local";
import { OG_IMAGE, SITE_FULL_NAME, SITE_NAME, SITE_URL } from "../lib/seo";
import "../fonts.css";
import "../style.css";
import "../index.css";
import "../features.css";
import { AppPreferences } from "../components/AppPreferences";
import { OfflineRegistrar } from "../components/OfflineRegistrar";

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

const sourceSerif = localFont({
  src: [
    {
      path: "../assets/fonts/source-serif-4-latin.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "../assets/fonts/source-serif-4-latin-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--source-serif",
  adjustFontFallback: false,
});

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f6" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1b18" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_FULL_NAME,
  authors: [{ name: "Cameron Morgan", url: "https://cammorgan.com/" }],
  creator: "Cameron Morgan",
  publisher: SITE_FULL_NAME,
  icons: { icon: "/mark.svg" },
  openGraph: {
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE.url],
  },
};

const CF_BEACON = JSON.stringify({
  token: "712e873bcff84d50b6d1c47eb89d5d6e", // gitleaks:allow
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${garamond.variable} ${sourceSerif.variable}`}
      suppressHydrationWarning
    >
      <body>
        <AppPreferences>{children}</AppPreferences>
        <OfflineRegistrar />
        <script
          type="module"
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={CF_BEACON}
        />
      </body>
    </html>
  );
}
