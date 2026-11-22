import type { Metadata, Viewport } from "next";
import { Cinzel, Inter } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-display",
});

const title = "Sebastian Gallego Loaiza — Fullstack Software Developer";
const description =
  "Fullstack developer building web and mobile applications with React, React Native, Next.js, Node.js, Java and Spring Boot, deployed with Docker, CI/CD, AWS and Azure.";

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: "Sebastian Gallego Loaiza" }],
  keywords: [
    "Fullstack Developer",
    "React",
    "Next.js",
    "NestJS",
    ".NET",
    "TypeScript",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary", title, description },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${cinzel.variable}`}>
      <body className="min-h-screen bg-void font-sans text-gray-100 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
