import type { Metadata } from "next";
import type { ReactNode } from "react";
import BackToTop from "@/components/back-to-top";
import SiteEffects from "@/components/site-effects";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohamed Tamer | Aspiring Software Engineer",
  description:
    "Mohamed Tamer — Computer Science student and full stack web development trainee building practical solutions to real-world problems.",
  icons: {
    icon: "/assets/images/favicon.png",
  },
};

const themeScript = `
  try {
    const theme = localStorage.getItem("portfolio-theme");
    document.documentElement.dataset.theme = theme === "light" ? "light" : "dark";
  } catch {
    document.documentElement.dataset.theme = "dark";
  }
`;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Mono:wght@500&family=DM+Sans:opsz,wght@9..40,400;600&family=Playfair+Display:opsz,wght@5..120,600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="page-grid pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />
        {children}
        <BackToTop />
        <SiteEffects />
      </body>
    </html>
  );
}
