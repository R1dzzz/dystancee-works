import type { Metadata, Viewport } from "next";
import "@fontsource-variable/cinzel";
import "@fontsource-variable/montserrat";
import "@fontsource-variable/inter";
import "./globals.css";

export const metadata: Metadata = {
  title: "DYSTANCEE WORKS — A Vision Beyond Imagination",
  description:
    "DYSTANCEE WORKS is an independent game development studio, originally founded in 2021 as Rogue Logic Creations (RLC). Build by Passion, Powered by Games.",
  openGraph: {
    title: "DYSTANCEE WORKS",
    description: "A Vision Beyond Imagination. An independent game studio creating original worlds and interactive experiences.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#06040b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <style>{`#intro-curtain{display:none!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
