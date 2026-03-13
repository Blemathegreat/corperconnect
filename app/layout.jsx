import { Inter, Prata } from "next/font/google";
import "./globals.css";
import {Metadata} from "next"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const prata = Prata({
  variable: "--font-prata",
  subsets: ["latin"],
  weight: "400",
});

export const metadata = {
  title: "Corperconnect",
  description: "Get your desire PPA",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${prata.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}