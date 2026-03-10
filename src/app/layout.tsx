import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import styles from "@/app/styles.module.css";
import { Header } from "@/components/header";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Meus Produtos",
  description: "Tudo o que você procura, reunido em um só catálogo.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.className} antialiased`}>
        <Header />
        <main className={styles.main}>
          <div className={styles.mainConteudo}>{children}</div>
        </main>
      </body>
    </html>
  );
}
