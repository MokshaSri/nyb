import type { Metadata } from "next";
import {
  Caveat,
  DM_Sans,
  Fredoka,
  Gloria_Hallelujah,
  Instrument_Serif,
  Patrick_Hand,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], style: ["normal", "italic"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"] });
const patrick = Patrick_Hand({ variable: "--font-patrick", subsets: ["latin"], weight: "400" });
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin"] });
const gloria = Gloria_Hallelujah({ variable: "--font-gloria", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  title: "New Years Bingo 🥂",
  description: "Design your 2027 new year bingo card, then download it.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${dmSans.variable} ${playfair.variable} ${caveat.variable} ${patrick.variable} ${fredoka.variable} ${gloria.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
