import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Shield, Users, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import HeroSection from "@/components/sections/HeroSection";
import StatsBar from "@/components/sections/StatsBar";
import CourseCard from "@/components/sections/CourseCard";
import TestimonialCard from "@/components/sections/TestimonialCard";
import KidsGallery from "@/components/sections/KidsGallery";
import InstagramFeed from "@/components/sections/InstagramFeed";
import { COURSES, TESTIMONIALS, CONTACT } from "@/lib/data";

export const metadata: Metadata = {
  title: "Inicio",
};

const VALUES = [
  {
    icon: Shield,
    emoji: "🛡️",
    title: "Tu hijo está seguro aquí",
    description:
      "Un espacio protegido donde los niños exploran y aprenden sin preocupaciones. La seguridad física y emocional es nuestra prioridad número uno.",
    bg: "bg-[var(--brand-red-light)]",
    iconColor: "text-primary",
  },
  {
    icon: Star,
    emoji: "⭐",
    title: "Instructores que inspiran",
    description:
      "Educadores certificados, apasionados y con vocación. Conocen a cada niño por nombre y guían su crecimiento con amor y profesionalismo.",
    bg: "bg-yellow-50",
    iconColor: "text-yellow-600",
  },
  {
    icon: Users,
    emoji: "🎯",
    title: "Crecimiento integral",
    description:
      "No solo enseñamos habilidades — formamos personas. Cada clase desarrolla carácter, confianza y valores que duran toda la vida.",
    bg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />

      {/* Why Chonji */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-4">
              ¿Por qué elegir Chonji?
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Más que clases —{" "}
              <span className="text-primary">una familia</span> 💕
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              En Academia Chonji nos importa el bienestar completo de cada niño:
              mente, cuerpo y corazón.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {VALUES.map((value) => (
              <div
                key={value.title}
                className="flex flex-col items-start rounded-3xl border border-border bg-card p-7 shadow-sm hover:shadow-md transition-shadow"
              >
                <div
                  className={cn(
                    "flex h-14 w-14 items-center justify-center rounded-2xl text-2xl mb-5",
                    value.bg
                  )}
                >
                  {value.emoji}
                </div>
                <h3 className="text-lg font-extrabold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses grid */}
      <section className="py-20 lg:py-28 bg-[var(--brand-surface)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-4">
              Nuestras Clases
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              ¿Cuál es el talento de tu hijo? 🌟
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Cuatro disciplinas increíbles para que cada niño encuentre su
              pasión y se enamore de aprender.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {COURSES.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/offerings"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "rounded-full border-2 font-extrabold"
              )}
            >
              Ver todas las clases <ArrowRight size={15} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <KidsGallery />

      {/* Instagram feed */}
      <InstagramFeed />

      {/* Testimonials */}
      <section className="py-20 lg:py-28 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-4">
              Familias Chonji
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Papás y mamás que ya confían en nosotros ❤️
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Nada nos llena más de orgullo que las palabras de nuestras familias.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            {TESTIMONIALS.map((testimonial, i) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA banner */}
      <section className="py-24 bg-primary relative overflow-hidden">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-4 left-8 text-6xl">🥋</div>
          <div className="absolute top-4 right-16 text-5xl">🎵</div>
          <div className="absolute bottom-4 left-24 text-5xl">💃</div>
          <div className="absolute bottom-6 right-8 text-6xl">🎭</div>
          <div className="absolute top-1/2 left-4 text-4xl">⭐</div>
          <div className="absolute top-1/2 right-4 text-4xl">✨</div>
        </div>

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            ¿Listo para dar el salto? 🚀
          </h2>
          <p className="mt-4 text-xl text-white/80 max-w-xl mx-auto">
            Inscribe a tu hijo hoy y regálale las mejores experiencias de su
            infancia. ¡El cupo es limitado!
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full text-base font-extrabold bg-white text-primary hover:bg-white/95 shadow-2xl px-8 h-12 transition-all hover:scale-105"
            >
              💬 Escríbenos por WhatsApp
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full text-base font-bold border-2 border-white text-white bg-transparent hover:bg-white/15 px-8 h-12 transition-colors"
            >
              Ver otras opciones
            </Link>
          </div>
          <p className="mt-6 text-white/60 text-sm font-semibold">
            📍 Gurabo, Santiago, Rep. Dom. &nbsp;·&nbsp; 📞 829-279-4006
          </p>
        </div>
      </section>
    </>
  );
}
