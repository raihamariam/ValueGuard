import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PresenterControls } from "@/components/PresenterControls";

export const metadata: Metadata = {
  title: "NovaCorp ValueGuard",
  description: "Illustrative operating prototype — experience the recommendation before NovaCorp implements it.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#05070d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        {children}
        <PresenterControls />
      </body>
    </html>
  );
}
