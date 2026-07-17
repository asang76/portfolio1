import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "@/app/globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SmoothScrollProvider } from "@/components/smooth-scroll-provider";
import { siteData } from "@/data/site-data";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display-src"
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body-src"
});

export const metadata: Metadata = {
  title: `${siteData.name} | Portfolio`,
  description: siteData.hero.description
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <div className="page-shell">
          <SmoothScrollProvider>
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </SmoothScrollProvider>
        </div>
      </body>
    </html>
  );
}
