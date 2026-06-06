import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Madhav Steelco | Infrastructure Manufacturing",
  description:
    "Premium industrial manufacturing website for Madhav Steelco covering capabilities, company overview, and ESG initiatives.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
