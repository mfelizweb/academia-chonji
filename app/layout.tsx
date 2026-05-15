import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import PageIntro from "@/components/layout/PageIntro";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "Academia Chonji – Desarrollo Integral para Niños y Jóvenes",
    template: "%s | Academia Chonji",
  },
  description:
    "Taekwondo, Danza, Teatro y Música en un ambiente seguro en Santiago, República Dominicana. Inscribe a tus hijos hoy.",
  keywords: [
    "academia chonji",
    "taekwondo niños santiago",
    "danza teatro música santiago",
    "clases extracurriculares república dominicana",
  ],
  metadataBase: new URL("https://academiachonji.net"),
  openGraph: {
    title: "Academia Chonji – Desarrollo Integral para Niños y Jóvenes",
    description:
      "Taekwondo, Danza, Teatro y Música en Santiago, República Dominicana.",
    url: "https://academiachonji.net",
    siteName: "Academia Chonji",
    locale: "es_DO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Academia Chonji",
    description: "Desarrollo integral para niños y jóvenes en Santiago, RD.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <PageIntro />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
