import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

// Site-wide font: Archivo (SIL Open Font License, free for commercial use), used at its
// widest setting — "Archivo Expanded" (font-stretch: 125% on body in globals.css)
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: "Hit with Luke | Tennis Hitting Sessions",
  description:
    "Level up your tennis with Luke, a varsity college player and Tennis Canada certified coach. Book a high-intensity hitting session.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
