import type { Metadata } from "next";
import { ArrowRight, Heart, Eye, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce la historia y misión de Academia Chonji, la academia de desarrollo integral para niños en Santiago, República Dominicana.",
};

const VALUES = [
  {
    icon: Heart,
    title: "Creatividad",
    description:
      "Alentamos a los estudiantes a explorar su imaginación y desarrollar habilidades que los acompañarán de por vida.",
  },
  {
    icon: Eye,
    title: "Seguridad",
    description:
      "Proporcionamos un ambiente seguro y protegido donde cada niño puede expresarse libremente sin miedo al juicio.",
  },
  {
    icon: Star,
    title: "Compromiso",
    description:
      "Nos dedicamos a la excelencia educativa y al apoyo de cada niño para que alcance su máximo potencial.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[var(--brand-blue-light)] via-background to-[var(--brand-orange-light)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-accent mb-5">
            Nuestra Historia
          </span>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight max-w-2xl mx-auto">
            Un espacio para crecer, crear y brillar
          </h1>
          <p className="mt-5 max-w-xl mx-auto text-lg text-muted-foreground">
            Desde nuestros inicios en Santiago, hemos transformado la vida de
            cientos de familias dominicanas a través del arte y la disciplina.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-5">
                Nuestra Misión
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-5">
                Formando el carácter de la próxima generación
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Academia Chonji nació en Santiago, República Dominicana, con
                  una visión clara: crear un espacio donde los niños pudieran
                  explorar sus pasiones en un ambiente seguro y estimulante.
                </p>
                <p>
                  Hoy somos un referente en la educación infantil de Santiago,
                  sirviendo a cientos de familias que confían en nosotros para
                  el desarrollo integral de sus hijos.
                </p>
                <p>
                  Nuestra academia combina taekwondo, danza, teatro y música
                  bajo un enfoque que prioriza tanto el crecimiento físico como
                  el emocional y creativo de cada estudiante.
                </p>
              </div>
            </div>

            {/* Visual card */}
            <div className="flex items-center justify-center">
              <div className="relative w-full max-w-sm">
                <div className="rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 border border-border p-8 text-center shadow-lg">
                  <div className="text-6xl mb-4">🏫</div>
                  <h3 className="text-2xl font-extrabold mb-2">
                    Academia Chonji
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Gurabo, Santiago, República Dominicana
                  </p>
                  <div className="flex justify-center gap-4 text-center">
                    <div>
                      <p className="text-2xl font-extrabold text-primary">4</p>
                      <p className="text-xs text-muted-foreground">Disciplinas</p>
                    </div>
                    <div className="w-px bg-border" />
                    <div>
                      <p className="text-2xl font-extrabold text-primary">
                        500+
                      </p>
                      <p className="text-xs text-muted-foreground">Estudiantes</p>
                    </div>
                    <div className="w-px bg-border" />
                    <div>
                      <p className="text-2xl font-extrabold text-primary">
                        10+
                      </p>
                      <p className="text-xs text-muted-foreground">Años</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-2xl">
                  ⭐
                </div>
                <div className="absolute -bottom-4 -left-4 h-14 w-14 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-xl">
                  🎓
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-[var(--brand-surface)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block rounded-full bg-accent/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-accent mb-4">
              Nuestros Valores
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Lo que nos define
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="flex flex-col items-start rounded-3xl border border-border bg-card p-7 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-5">
                  <v.icon size={22} />
                </div>
                <h3 className="text-lg font-extrabold mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-accent to-blue-500 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="text-3xl font-extrabold text-white">
            Únete a la familia Chonji
          </h2>
          <p className="mt-3 text-white/80">
            Más de 500 familias ya confían en nosotros. ¿Será la tuya la próxima?
          </p>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full font-bold bg-white text-accent hover:bg-white/90 px-8 h-9 text-sm transition-colors"
          >
            Inscribirse ahora <ArrowRight size={15} />
          </a>
        </div>
      </section>
    </>
  );
}
