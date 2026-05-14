import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Burger Bolt — Fast Food, Faster",
  description: "Juicy smashed burgers, crispy fries, and ice-cold shakes — ready in 90 seconds.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
