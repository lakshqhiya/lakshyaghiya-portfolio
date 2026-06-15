import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { ScrollReset } from "../components/ScrollReset";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lakshya Ghiya | AI & Backend Engineer",
  description:
    "AI Engineer specializing in backend systems, cloud infrastructure, machine learning, and intelligent automation. Former Microsoft and Deloitte professional.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#0A0A0A] text-white">
        <ScrollReset />
        {children}
      </body>
    </html>
  );
}
