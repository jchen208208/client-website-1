import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

// Site-wide font. The free version is licensed for personal use only —
// buy a commercial licence (onedsgn.com/product/sport-break-variable) before launch.
const sportBreak = localFont({
  src: "../fonts/sport-break.otf",
  variable: "--font-sport-break",
});

export const metadata: Metadata = {
  title: "Hit with Luke | Tennis Hitting Sessions",
  description:
    "Level up your tennis with Luke, a varsity college player and Tennis Canada certified coach. Book a high-intensity hitting session.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sportBreak.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
