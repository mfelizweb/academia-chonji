import type { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta a Academia Chonji en Santiago, República Dominicana. WhatsApp, email o formulario.",
};

export default function ContactPage() {
  return <ContactClient />;
}
