import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexus | Enterprise Data Platform",
  description: "End-to-End Orchestration, Streaming, and Analytical Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased bg-[#09090b] text-[#fafafa] min-h-screen">
        {children}
      </body>
    </html>
  );
}
