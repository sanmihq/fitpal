import type { Metadata } from "next";
import "./globals.css";
import { fonts } from "@/fonts";
import { getMetadata } from "@/lib/metadata";
import { ClerkProvider } from "@clerk/nextjs";

export const metadata: Metadata = getMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body className={`${fonts.bricolage.className} antialiased`}>
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
