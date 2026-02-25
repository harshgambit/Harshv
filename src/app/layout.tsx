import "@/app/globals.css";
import Navbar from "@/components/ui/Navbar";
import Cursor from "@/components/ui/Cursor";

export const metadata = {
  title: "Harshvardhan Verma | Creative Engineer",
  description: "Portfolio of Harshvardhan Verma - Full Stack Developer & Chess Strategist",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#050505] text-white antialiased overflow-x-hidden">
        <Cursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
