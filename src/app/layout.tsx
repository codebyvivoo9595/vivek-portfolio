import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import AnimatedBackground from "@/components/AnimatedBackground"; // Swapped import

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Vivek Bagane | Full-Stack Developer",
  description: "Futuristic Portfolio of Vivek Bagane - ASP.NET & Full-Stack Developer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} bg-slate-950 text-slate-200 antialiased`}>
        {/* The new isolated, performant, non-blocking background */}
        <AnimatedBackground />
        
        {/* Main Content Layout Wrapper */}
        <main className="relative z-10 w-full min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}