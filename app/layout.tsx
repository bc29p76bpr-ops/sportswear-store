import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORME | Premium Sportswear",
  description: "Открой свою силу. Премиальная спортивная одежда.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
