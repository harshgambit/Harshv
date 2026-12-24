import type { Metadata } from "next";
import "@/app/globals.css";
import Navbar from "@/components/ui/Navbar";

export const metadata: Metadata = {
  title: "Harshvardhan Verma — Founder & Developer",
  description: "The portfolio of Harshvardhan Verma: building digital products across web, AI, cloud and technology.",
  metadataBase: new URL("https://harshvardhan-verma.vercel.app"),
  openGraph: {
    title: "Harshvardhan Verma — Founder & Developer",
    description: "Ideas, products and technology — built with intent.",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
