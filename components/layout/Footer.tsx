import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { NAV_LINKS, CONTACT, COURSES } from "@/lib/data";

function InstagramIcon({ size = 16 }: { size?: number }) {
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

export default function Footer() {
  return (
    <footer className="bg-foreground text-background/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-white/20">
                <Image
                  src="/logo.jpg"
                  alt="Academia Chonji"
                  fill
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <p className="font-extrabold text-base text-background leading-tight">
                  Academia Chonji
                </p>
                <p className="text-[10px] text-background/50 uppercase tracking-widest font-semibold">
                  Santiago, Rep. Dom.
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-background/60 max-w-xs">
              Desarrollo integral para niños y jóvenes a través del arte, la
              disciplina y la creatividad. ¡Donde los niños brillan! ✨
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-background/10 hover:bg-primary transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
              </a>
              <a
                href={CONTACT.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-background/10 hover:bg-primary transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-background/40 mb-4">
              Menú
            </h3>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-background/40 mb-4">
              Clases
            </h3>
            <ul className="space-y-2">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <Link
                    href={`/offerings#${course.slug}`}
                    className="text-sm hover:text-primary transition-colors"
                  >
                    {course.icon} {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-background/40 mb-4">
              Contacto
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm">
                <MapPin size={15} className="mt-0.5 shrink-0 text-primary" />
                <span>{CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Phone size={15} className="shrink-0 text-primary" />
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="hover:text-primary transition-colors"
                >
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail size={15} className="shrink-0 text-primary" />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-primary transition-colors"
                >
                  {CONTACT.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-background/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-background/40">
            © {new Date().getFullYear()} Academia Chonji · Hecho con ❤️ en Santiago, RD
          </p>
          <p className="text-xs text-background/40">
            Todos los derechos reservados
          </p>
        </div>
      </div>
    </footer>
  );
}
