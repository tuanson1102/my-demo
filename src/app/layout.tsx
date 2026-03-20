import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Next.js + Tailwind App",
  description: "Dự án Next.js mới với Tailwind CSS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.className} bg-bg text-slate-100 min-h-screen`}>
        {/* <Navbar /> */}
        {children}
      </body>
    </html>
  );
}
