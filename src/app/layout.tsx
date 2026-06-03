import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import "@fontsource/space-grotesk";
import "@fontsource/plus-jakarta-sans";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ezizanins - Futuristic Premium Minimalism",
  description: "Next Generation Landing Page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
