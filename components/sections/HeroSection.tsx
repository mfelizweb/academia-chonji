"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Shield, Star, Users } from "lucide-react";
import { CONTACT } from "@/lib/data";

function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// Foto real de Academia Chonji — guardar en /public/hero-bg.jpg
// (descargada del post: https://www.instagram.com/p/Crl_jzjPlYg/)
const BG_IMAGE = "/hero-bg.jpg";

// Joven practicante en postura baja, cinturón negro, fondo oscuro
const TKD_KID_IMAGE =
  "https://images.unsplash.com/photo-1541836567455-2d41eb6dd9b4?w=900&q=90&auto=format&fit=crop&crop=top";

const DISCIPLINES = ["Taekwondo", "Danza", "Teatro", "Música"];

const STATS = [
  { icon: Star,   value: "10+",  label: "Años de experiencia" },
  { icon: Users,  value: "500+", label: "Familias confiando" },
  { icon: Shield, value: "100%", label: "Ambiente seguro" },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden">

      {/* ── Background image ── */}
      <Image
        src={BG_IMAGE}
        alt="Niños en Academia Chonji"
        fill
        className="object-cover object-top scale-[1.03]"
        sizes="100vw"
        priority
      />

      {/* ── Overlay stack ──
           1. Dark scrim
           2. Left-to-right fade so copy pops left
           3. Blazing red wash from the bottom — más encendido
           4. Top vignette for nav             */}
      <div className="absolute inset-0 bg-black/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-[#cc0000]/80 via-[#ff1a1a]/30 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/50 to-transparent" />

      {/* ── TKD kid image — right side, responsive ── */}
      <motion.div
        initial={{ opacity: 0, x: 60, scale: 0.95 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute right-0 bottom-0 z-10
                   w-[clamp(160px,42vw,560px)]
                   md:w-[clamp(280px,38vw,560px)]"
        style={{
          maskImage:
            "linear-gradient(to top, transparent 0%, black 18%, black 82%, transparent 100%), linear-gradient(to left, black 55%, transparent 100%)",
          maskComposite: "intersect",
          WebkitMaskImage:
            "linear-gradient(to top, transparent 0%, black 18%, black 82%, transparent 100%), linear-gradient(to left, black 55%, transparent 100%)",
          WebkitMaskComposite: "source-in",
        }}
      >
        <div className="relative w-full aspect-[3/4]">
          <Image
            src={TKD_KID_IMAGE}
            alt="Niño practicando Taekwondo"
            fill
            className="object-cover object-top"
            sizes="(min-width: 768px) 38vw, 42vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#cc0000]/50 via-transparent to-transparent" />
          <div className="absolute inset-0 mix-blend-color bg-[#ff1a00]/20" />
        </div>
      </motion.div>

      {/* ── Blazing red side glow (desktop) ── */}
      <div
        className="absolute right-[28%] top-0 bottom-0 w-64 hidden md:block pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 80% at 50% 55%, rgba(220,0,0,0.25) 0%, transparent 70%)",
        }}
      />

      {/* ── Main content ── */}
      <div className="relative z-10 mx-auto w-full max-w-7xl
                      px-[env(safe-area-inset-left,1.5rem)] pr-[env(safe-area-inset-right,1.5rem)]
                      px-6 sm:px-8 lg:px-10
                      pb-[calc(env(safe-area-inset-bottom,0px)+3rem)] md:pb-[calc(env(safe-area-inset-bottom,0px)+6rem)] pt-28">
        <div className="max-w-[600px]">

          {/* Live badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/8 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ff1a00]" />
            </span>
            <span className="text-xs font-bold tracking-widest text-white/80 uppercase">
              Inscripciones abiertas · Santiago, RD
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2.6rem,7vw,5rem)] font-black tracking-[-0.02em] leading-[1.02] text-white"
          >
            Donde los niños
            <br />
            <span className="relative">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff3a1a] to-[#ff7a5a]">
                descubren
              </span>{" "}
              <span className="text-white">su talento</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
                className="absolute -bottom-1 left-0 h-[3px] w-[60%] rounded-full bg-gradient-to-r from-[#ff1a00] to-[#ff6644] origin-left"
              />
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-6 text-base sm:text-lg leading-relaxed text-white/70 max-w-lg font-medium"
          >
            Taekwondo · Danza · Teatro · Música — cuatro disciplinas en un
            ambiente profesional, seguro y lleno de energía para niños de
            4 a 18 años.
          </motion.p>

          {/* CTA group */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.46 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 rounded-full
                         bg-[#e00000] px-7 h-[52px] text-sm font-extrabold text-white
                         shadow-2xl shadow-[#e00000]/60
                         hover:bg-[#c20000] transition-all hover:shadow-[#e00000]/80 hover:scale-[1.03]
                         ring-2 ring-[#ff3a1a]/40"
            >
              <WhatsAppIcon size={18} />
              Inscribir por WhatsApp
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="/offerings"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/8 backdrop-blur-sm px-7 h-[52px] text-sm font-bold text-white hover:bg-white/15 transition-colors"
            >
              Ver clases
            </a>
          </motion.div>

          {/* Discipline tags */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.65 }}
            className="mt-7 flex flex-wrap gap-2"
          >
            {DISCIPLINES.map((d, i) => (
              <motion.span
                key={d}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 + i * 0.07 }}
                className={`rounded-full border px-3.5 py-1 text-xs font-semibold backdrop-blur-sm ${
                  d === "Taekwondo"
                    ? "border-[#ff3a1a]/50 bg-[#e00000]/25 text-[#ff9980]"
                    : "border-white/15 bg-white/8 text-white/75"
                }`}
              >
                {d}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Bottom stats bar ── */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.85 }}
        className="relative z-10 mx-auto w-full max-w-7xl
                   px-6 sm:px-8 lg:px-10
                   pb-[calc(env(safe-area-inset-bottom,0px)+2rem)]"
      >
        <div className="flex flex-wrap items-center gap-6 sm:gap-10">
          {/* Logo chip */}
          <div className="flex items-center gap-3 border-r border-white/15 pr-6 sm:pr-10">
            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full ring-2 ring-white/20">
              <Image src="/logo.jpg" alt="Logo" fill className="object-cover" sizes="36px" />
            </div>
            <div>
              <p className="text-xs font-extrabold text-white leading-tight">Academia Chonji</p>
              <p className="text-[10px] text-white/45 font-medium">Gurabo, Santiago</p>
            </div>
          </div>

          {/* Stats */}
          {STATS.map((s) => (
            <div key={s.label} className="flex items-center gap-2">
              <s.icon size={13} className="text-[#ff3a1a] shrink-0" />
              <span className="text-sm font-extrabold text-white">{s.value}</span>
              <span className="text-xs text-white/45 font-medium hidden sm:block">{s.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

    </section>
  );
}
