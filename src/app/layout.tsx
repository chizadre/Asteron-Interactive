import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Asteron Interactive — Building Tomorrow's Digital Experiences",
  description:
    "A multidisciplinary digital solutions company creating thoughtful software, interactive experiences, and creative technology.",
  applicationName: "Asteron Interactive",
  icons: { icon: "/asteron-mark.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
