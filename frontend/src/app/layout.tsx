import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "iOS 14 UI Components - FocusWork",
  description: "iOS 14 Design System UI Components with JetBrains Mono and Lucide/JetBrains Icons",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased font-mono">
      <body className="min-h-full flex flex-col font-mono">{children}</body>
    </html>
  );
}
