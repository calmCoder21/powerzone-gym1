import "./globals.css";
import type { Metadata } from "next";
import Navbar from "../Components/Navbar";

export const metadata: Metadata = {
  title: "PowerZone Gym",
  description: "Strong body. Stronger mind.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black text-white">
        <Navbar />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}
