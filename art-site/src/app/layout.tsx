import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lacey Gregg-Mehojah | Witnessing Through Paint",
  description:
    "Female artist-therapist exploring trauma, justice, technology, and transformation through paint, photography, and code.",
  keywords:
    "Lacey Gregg-Mehojah, artist, art therapist, contemporary art, painting, trauma art, healing art",
  openGraph: {
    title: "Lacey Gregg-Mehojah | Witnessing Through Paint",
    description:
      "Female artist-therapist exploring trauma, justice, technology, and transformation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white font-sans antialiased">
        <Header />
        <main id="main-content" className="min-h-screen" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
