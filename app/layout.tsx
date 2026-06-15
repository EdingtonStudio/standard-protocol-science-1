import type { Metadata } from "next";
import { unitedSans, protoMono, body } from "./fonts";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Standard Protocol Sciences — Research-Grade Peptide Compounds",
    template: "%s · Standard Protocol Sciences",
  },
  description:
    "Research-grade peptide compounds. Built around compliance, precision, and access. For research use only — not for human consumption.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${unitedSans.variable} ${protoMono.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
