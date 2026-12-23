import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ROYALTY | Discover Timeless Elegance",
  description:
    "Discover timeless elegance with Royalty.",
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
