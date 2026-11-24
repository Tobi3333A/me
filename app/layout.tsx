import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import "./globals.css";

const portfolioFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-portfolio",
});

export const metadata: Metadata = {
  title: {
    default: "Emmanuel Adejumo",
    template: "%s · Emmanuel Adejumo",
  },
  description:
    "Emmanuel Adejumo’s portfolio, featuring selected projects, research, honors, and writing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${portfolioFont.variable} h-full antialiased`}>
      <body className="min-h-full font-sans text-ink">
        <div className="site-shell">
          <a className="skip-link" href="#main-content">Skip to content</a>
          <Nav />
          <main id="main-content">{children}</main>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
