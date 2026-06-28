import type { Metadata } from "next";
import { Space_Grotesk, Sora, Inter } from "next/font/google";
import "./globals.css";
import RootClientShell from "@/components/RootClientShell";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DEVAN P | Flutter & iOS Developer Portfolio",
  description: "Futuristic interactive developer portfolio of Devan P, a passionate Flutter & iOS Developer building next-gen mobile application experiences.",
  keywords: ["Devan P", "Flutter Developer", "iOS Developer", "Mobile App Developer", "Swift", "Dart", "MCA Student", "Creative Portfolio"],
  authors: [{ name: "Devan P" }],
  openGraph: {
    title: "DEVAN P | Flutter & iOS Developer Portfolio",
    description: "Futuristic interactive developer portfolio of Devan P, a passionate Flutter & iOS Developer building next-gen mobile application experiences.",
    type: "website",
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
      className={`${spaceGrotesk.variable} ${sora.variable} ${inter.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#070b13] text-foreground antialiased selection:bg-sky-400/30 selection:text-white">
        <RootClientShell>{children}</RootClientShell>
      </body>
    </html>
  );
}
