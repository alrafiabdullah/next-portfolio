import "./globals.css";

import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import { Inter, Source_Serif_4 } from "next/font/google";

import Footer from "./components/Home/Footer";
import { Navbar } from "./components/Home/Navbar";
import ThemeProvider from "./components/Theme/ThemeProvider";

import { origin, topics, portfolio } from "./lib/journal";
import { listPosts } from "./lib/publicPosts";

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "Abdullah’s Blog", template: "%s | Abdullah Al Rafi" },
  authors: [{ name: "Abdullah Al Rafi", url: portfolio }],
  icons: { icon: "/icon-light.svg" },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const tags = topics(await listPosts());
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sourceSerif.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
            (function() {
              try {
                var theme = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                document.documentElement.setAttribute('data-theme', theme);
                } catch(e) {}
                })();
                `,
          }}
        />
      </head>
      <body
        className={` ${inter.variable} ${sourceSerif.variable} antialiased flex min-h-screen flex-col`}
      >
        <ThemeProvider>
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "var(--color-bg-secondary)",
                color: "var(--color-text-primary)",
                border: "1px solid var(--color-border-muted)",
                fontFamily: "var(--font-sans)",
                fontSize: "0.875rem",
              },
            }}
          />
          <Navbar tags={tags} />
          {children}
          <Footer />
        </ThemeProvider>
        {process.env.NEXT_PUBLIC_CF_BEACON_TOKEN && (
          <script
            defer
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: process.env.NEXT_PUBLIC_CF_BEACON_TOKEN })}
          />
        )}
      </body>
    </html>
  );
}
