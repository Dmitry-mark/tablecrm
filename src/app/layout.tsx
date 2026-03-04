import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"; // Импортируем Toaster из sonner

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Создание карточки товара | TableCRM",
  description: "Форма создания товара для маркетплейса",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={inter.className}>
        {children}
        <Toaster /> {/* Toaster из sonner */}
      </body>
    </html>
  );
}