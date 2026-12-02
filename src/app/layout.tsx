import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartMins",
  description: "Smart Mins FE build with Next.js for Teams",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
