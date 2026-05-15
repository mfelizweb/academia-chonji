import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import CourseCard from "@/components/sections/CourseCard";
import { COURSES, CONTACT } from "@/lib/data";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Clases",
  description:
    "Conoce todas las disciplinas de Academia Chonji: Taekwondo, Danza, Teatro y Música para niños y jóvenes en Santiago, RD.",
};

export default function OfferingsPage() {
  return (
    <>
      {/* Page hero */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-[var(--brand-orange-light)] via-background to-[var(--brand-blue-light)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-5">
            Nuestras Clases
          </span>
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight">
            Algo para cada talento
          </h1>
          <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
            Cuatro disciplinas diseñadas para despertar la pasión, desarrollar
            habilidades de vida y formar personas íntegras.
          </p>
        </div>
      </section>

      {/* Courses card grid */}
      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COURSES.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Extended course descriptions */}
      <section className="py-20 lg:py-28 bg-[var(--brand-surface)]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-20">
          {COURSES.map((course, i) => (
            <div
              key={course.id}
              id={course.slug}
              className={`flex flex-col gap-8 ${
                i % 2 === 1 ? "sm:flex-row-reverse" : "sm:flex-row"
              } items-center`}
            >
              <div className="flex-1 flex items-center justify-center">
                <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-card border border-border shadow-lg text-6xl">
                  {course.icon}
                </div>
              </div>
              <div className="flex-[2]">
                <span className="inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-3">
                  {course.ageRange}
                </span>
                <h2 className="text-3xl font-extrabold tracking-tight mb-2">
                  {course.title}
                </h2>
                <p className="text-muted-foreground font-semibold mb-4">
                  {course.tagline}
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  {course.longDescription}
                </p>
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants(),
                    "mt-6 rounded-full font-bold shadow-md shadow-primary/20 inline-flex items-center gap-2"
                  )}
                >
                  Inscribirse ahora <ArrowRight size={15} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-orange-500 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="text-3xl font-extrabold text-white">
            ¿No sabes cuál elegir?
          </h2>
          <p className="mt-3 text-white/80">
            Escríbenos y te ayudamos a encontrar la clase perfecta para tu hijo.
          </p>
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center rounded-full font-bold bg-white text-primary hover:bg-white/90 px-8 h-9 text-sm transition-colors"
          >
            Hablar con nosotros
          </a>
        </div>
      </section>
    </>
  );
}
