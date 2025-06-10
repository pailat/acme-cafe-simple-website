import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

// Declaración de tipos para Stripe pricing table
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'stripe-pricing-table': {
        'pricing-table-id': string;
        'publishable-key': string;
        children?: React.ReactNode;
      };
    }
  }
}

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Acme Cafes - El mejor café de especialidad, directo a tu puerta",
  description: "Descubre granos de café excepcionales seleccionados por expertos, tostados a la perfección y entregados frescos cada mes. Comienza tu prueba gratuita hoy.",
  keywords: "café, café de especialidad, suscripción café, granos de café, tostado fresco, comercio directo",
  openGraph: {
    title: "Acme Cafes - El mejor café de especialidad",
    description: "Descubre granos de café excepcionales seleccionados por expertos, tostados a la perfección y entregados frescos cada mes.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Script async src="https://js.stripe.com/v3/pricing-table.js" />
      </body>
    </html>
  );
}
