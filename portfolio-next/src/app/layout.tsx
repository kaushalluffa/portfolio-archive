import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kaushal Luffa",
  description: "Intermediate Software Engineer",
};
const navLinks = [
  { label: "Home", link: "/" },
  { label: "Projects", link: "/projects" },
  { label: "Timeline", link: "/timeline" },
  { label: "About", link: "/about" },
];
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header links={navLinks} />
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] max-w-4xl mx-auto w-full px-4">
          {children}
        </div>
      </body>
    </html>
  );
}
