import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { Box, Flex, Theme, ThemeControl } from "@locus-ui/components";
import "@locus-ui/components/styles";
import type { Metadata } from "next";
import { Geist_Mono, Open_Sans } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Locus UI",
  description:
    "React components and email tools. Build interfaces with Locus UI and emails with Locus Mail.",
  icons: {
    icon: "/locus.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${openSans.variable} ${geistMono.variable} antialiased`}
      >
        <Theme appearance="dark" radius="md" roundness="3" spacing="md">
          <Flex direction="column" className="bg-(--gray-1) min-h-screen">
            <Header />
            <Box className="flex-1">{children}</Box>
            <Footer />
          </Flex>
          <ThemeControl />
        </Theme>
      </body>
    </html>
  );
}
