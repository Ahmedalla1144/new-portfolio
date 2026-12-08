import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header/Header";
import { getPortfolio } from "./getPortfolio";
import Footer from "./components/Footer/Footer";

export async function generateMetadata(): Promise<Metadata> {
  const { name, description } = await getPortfolio();
  return { title: `${name} | Portfolio`, description };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const portfolio = await getPortfolio();
  return (
    <html lang="en" className="">
      <body>
        <Header name={portfolio.name} social={portfolio.social} />
        {children}
        <Footer portfolio={portfolio} />
      </body>
    </html>
  );
}
