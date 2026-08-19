import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grow More | Civil Engineering & Construction",
  description:
    "Grow More delivers civil engineering, construction and infrastructure projects.",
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
