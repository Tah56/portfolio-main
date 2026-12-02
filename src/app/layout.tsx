import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tanzim Ahmed | Frontend Engineer",
  description:
    "Portfolio of Tanzim Ahmed – frontend engineer building responsive dashboards and payment interfaces with React, Next.js, TypeScript, and Tailwind CSS.",
  keywords: [
    "Frontend Engineer",
    "Frontend Developer",
    "React",
    "Next.js",
    "Portfolio",
    "Web Developer",
    "Tanzim Ahmed",
  ],
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen">{children}</body>
    </html>
  );
}
