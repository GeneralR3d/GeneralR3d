import type { Metadata } from "next";
import Script from "next/script";
import { ContactInfo } from "@/components/ContactInfo";
import { Navbar } from "@/components/Navbar";
import { SiteCursor } from "@/components/SiteCursor";
import { WorkPreviewSound } from "@/components/WorkPreviewSound";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ding Ren — Full-Stack Engineer",
  description:
    "Full-stack engineer studying CS & Engineering at NTU Singapore. Building with AI every day — from data-science pipelines to full-stack web apps and backend systems.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <Script async src="https://www.googletagmanager.com/gtag/js?id=G-0T4XLW61J9" strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-0T4XLW61J9');
        `}</Script>
      </head>
      <body>
        <SiteCursor />
        <div className="site-layout">
          <Navbar />
          <div className="site-content">
            <WorkPreviewSound>{children}</WorkPreviewSound>
          </div>
          <aside className="site-contact-panel" aria-label="Contact me">
            <ContactInfo idPrefix="sidebar-contact" />
          </aside>
        </div>
      </body>
    </html>
  );
}
