import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Subhojit Ghosh | Software Developer",
  description: "A highly animated, professional portfolio of Subhojit Ghosh, a passionate software engineer specializing in building exceptional digital experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.variable} ${spaceGrotesk.variable} bg-background text-foreground font-sans antialiased selection:bg-[var(--color-accent)]/30 selection:text-[var(--color-accent)] overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
