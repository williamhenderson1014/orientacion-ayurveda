import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const poppins = localFont({
  src: [
    { path: "./fonts/Poppins-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/Poppins-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/Poppins-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

const newsreader = localFont({
  src: [{ path: "./fonts/Newsreader.woff2", weight: "300 500", style: "normal" }],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sattva, Ayurveda, yoga y respiración consciente en Punta del Este",
  description:
    "Centro de Ayurveda, yoga y respiración consciente con atención presencial en Punta del Este y en línea. Respondé seis preguntas y el sitio te orienta hacia uno o dos servicios.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-UY" className={`${poppins.variable} ${newsreader.variable}`}>
      <body>{children}</body>
    </html>
  );
}
