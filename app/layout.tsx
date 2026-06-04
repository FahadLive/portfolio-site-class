import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohammed Fahad | Cozy Portfolio from Kerala 🌴",
  description: "A cozy and whimsical digital garden by Mohammed Fahad, a developer from Kerala, India. Made with love and the color red.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
