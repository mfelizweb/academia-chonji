"use client";

import { useState } from "react";
import { Phone, Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CONTACT } from "@/lib/data";

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const CONTACT_METHODS = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: CONTACT.phone,
    href: CONTACT.whatsapp,
    color: "text-green-600 bg-green-50",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: CONTACT.phone,
    href: `tel:${CONTACT.phone}`,
    color: "text-primary bg-primary/10",
  },
  {
    icon: Mail,
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    color: "text-accent bg-accent/10",
  },
  {
    icon: MapPin,
    label: "Dirección",
    value: CONTACT.address,
    href: `https://maps.google.com/?q=${encodeURIComponent(CONTACT.address)}`,
    color: "text-orange-600 bg-orange-50",
  },
] as const;

export default function ContactClient() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    setSent(true);
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[var(--brand-orange-light)] via-background to-[var(--brand-blue-light)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-5">
            Contáctanos
          </span>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight">
            Estamos para ayudarte
          </h1>
          <p className="mt-4 max-w-lg mx-auto text-lg text-muted-foreground">
            Escríbenos o llámanos. Resolveremos todas tus dudas sobre nuestras
            clases.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact methods */}
            <div>
              <h2 className="text-2xl font-extrabold mb-8">
                Canales de contacto
              </h2>
              <div className="space-y-4">
                {CONTACT_METHODS.map((method) => (
                  <a
                    key={method.label}
                    href={method.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm hover:shadow-md transition-shadow group"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${method.color}`}
                    >
                      <method.icon size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                        {method.label}
                      </p>
                      <p className="text-sm font-semibold group-hover:text-primary transition-colors">
                        {method.value}
                      </p>
                    </div>
                  </a>
                ))}

                {/* Instagram separately since it uses custom icon */}
                <a
                  href={CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4 shadow-sm hover:shadow-md transition-shadow group"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-pink-600 bg-pink-50">
                    <InstagramIcon size={20} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                      Instagram
                    </p>
                    <p className="text-sm font-semibold group-hover:text-primary transition-colors">
                      {CONTACT.instagramHandle}
                    </p>
                  </div>
                </a>
              </div>

              <div className="mt-8 p-5 rounded-2xl bg-primary/5 border border-primary/20">
                <p className="text-sm font-semibold text-primary mb-1">
                  💬 Respuesta rápida por WhatsApp
                </p>
                <p className="text-sm text-muted-foreground">
                  La forma más rápida de contactarnos es por WhatsApp. Respondemos
                  en menos de 2 horas en días hábiles.
                </p>
              </div>
            </div>

            {/* Contact form */}
            <div>
              <h2 className="text-2xl font-extrabold mb-8">
                Envíanos un mensaje
              </h2>

              {sent ? (
                <div className="flex flex-col items-center justify-center h-64 rounded-3xl border border-border bg-card text-center p-8">
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-xl font-extrabold mb-2">
                    ¡Mensaje enviado!
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Nos pondremos en contacto contigo muy pronto. ¡Gracias!
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl border border-border bg-card p-6 shadow-sm space-y-5"
                >
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-bold">
                      Nombre completo{" "}
                      <span className="text-primary">*</span>
                    </label>
                    <Input
                      id="name"
                      name="name"
                      required
                      placeholder="Ej. María González"
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-bold">
                      Correo electrónico{" "}
                      <span className="text-primary">*</span>
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="tu@correo.com"
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold">
                      Mensaje <span className="text-primary">*</span>
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      placeholder="¿En qué podemos ayudarte? Cuéntanos sobre tu hijo/hija y la clase de interés..."
                      className="rounded-xl min-h-[140px]"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-full font-bold shadow-md shadow-primary/20"
                  >
                    {loading ? (
                      "Enviando..."
                    ) : (
                      <>
                        Enviar mensaje <Send size={14} className="ml-2" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
