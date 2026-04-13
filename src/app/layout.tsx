import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GovHouse Bangladesh",
  description: "Government Housing Management System frontend for Bangladesh"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
