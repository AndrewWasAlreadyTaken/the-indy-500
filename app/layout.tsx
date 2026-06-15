import type { Metadata } from "next";
import { Orbitron, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/AuthProvider";

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

export const metadata: Metadata = {
  title: "The Indy 500 | Beer Pong Match Tracker",
  description:
    "Track every Csocsesz vs Hege beer pong match cup-by-cup, replay how each game unfolded, and follow the championship leaderboard.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pressStart.variable} ${orbitron.variable} h-full`}
    >
      <body className="min-h-full bg-[#07020f] font-score text-white antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
