import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { asset, BLOB_ORIGIN } from "@/lib/assets";
import { cn } from "@/lib/imports";
import "./globals.css";
import CursorShadow from "@/components/shared/cursorShadows";

const googleFont = Montserrat({
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Portfolio",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
  description: "Portfolio of a Maksym Kononchuk, a passionate web developer and designer.",
};

export const viewport: Viewport = {
  themeColor: "#1f1729",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  
  return (
    <html lang="en" className={cn(googleFont.className, "bg-[#0f0b14] select-none")}>
      <head>
        <link rel="preconnect" href={BLOB_ORIGIN} />
        <link rel="preload" as="image" href={asset("testbg2.webp")} />
      </head>
      <body>
        <div
          aria-hidden
          className="bg-main"
          style={{ backgroundImage: `url("${asset("testbg2.webp")}")` }}
        />
        <CursorShadow />
        {children}
      </body>
    </html>
  );
}