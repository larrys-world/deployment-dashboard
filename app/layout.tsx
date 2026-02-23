import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Larry's Tool Deployment Dashboard",
  description: "Track deployment status of all Larry's World tools",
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