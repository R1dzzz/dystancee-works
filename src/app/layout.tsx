import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "./globals.css";
import SoundToggle from "@/components/SoundToggle";

export const metadata: Metadata = {
  title: "DYSTANCEE WORKS — A Vision Beyond Imagination",
  description:
    "DYSTANCEE WORKS is an independent game development studio, founded in 2021 as Rogue Logic Creations (RLC). Build by Passion, Powered by Games.",
  openGraph: {
    title: "DYSTANCEE WORKS",
    description: "A Vision Beyond Imagination. An independent game studio creating original worlds and interactive experiences.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" data-scroll-behavior="smooth">
      <body>
        <noscript>
          <style>{`#intro-curtain{display:none!important}`}</style>
        </noscript>
        {children}
        <SoundToggle />
      </body>
    </html>
  );
}
