import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import GlobalStyle from "./styles/globalStyles";

const robotoSans = Roboto({
  subsets: ["latin"],
  variable: "--font-roboto",
  weight: ["400", "500", "700"],
})

export const metadata: Metadata = {
  title: "Tropa Digital",
  description: "Projeto de exemplo para a Tropa Digital",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${robotoSans.variable} `}>
        <GlobalStyle />
        {children}
      </body>
    </html>
  );
}
