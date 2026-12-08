import type { Metadata } from "next";
import { Inter, League_Gothic } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const leagueGothic = League_Gothic({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-league-gothic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Greedy Adventures — Find your kind of adventure",
  description:
    "Skydive around the world with vetted dropzones in Pattaya, Dubai, Mount Abu, and Pokhara. Ask our AI booking assistant or submit a booking request.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${leagueGothic.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
