import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suppose Luxury Automotive",
  description: "Extraordinary automotive design, performance, and craftsmanship.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
