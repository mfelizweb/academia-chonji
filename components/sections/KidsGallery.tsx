"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80&auto=format&fit=crop",
    alt: "Niños en clase de karate",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1607453998774-d533f65dac99?w=500&q=80&auto=format&fit=crop",
    alt: "Niña bailando ballet",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1587271315524-e1f8e6ee8f64?w=500&q=80&auto=format&fit=crop",
    alt: "Niños felices jugando",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=500&q=80&auto=format&fit=crop",
    alt: "Niños en actividades artísticas",
    span: "col-span-2 row-span-1",
  },
];

export default function KidsGallery() {
  return (
    <section className="py-20 lg:py-28 bg-[var(--brand-surface)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-5">
              La vida en Chonji
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              ¡Aquí los niños{" "}
              <span className="text-primary">sonríen</span>{" "}
              siempre! 😄
            </h2>
            <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
              En Academia Chonji cada día es una aventura. Los niños aprenden,
              se hacen amigos y descubren lo que les apasiona en un ambiente
              cálido, seguro y lleno de energía positiva.
            </p>

            <div className="mt-8 space-y-4">
              {[
                { emoji: "🤸", title: "Clases activas y divertidas", desc: "Nunca un momento aburrido — aprendemos jugando." },
                { emoji: "🤝", title: "Amistades para toda la vida", desc: "Los niños forjan lazos increíbles con sus compañeros." },
                { emoji: "🎪", title: "Presentaciones y eventos", desc: "Actuaciones, torneos y celebraciones que llenan de orgullo." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-xl">
                    {item.emoji}
                  </div>
                  <div>
                    <p className="font-extrabold text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Photo grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-2 grid-rows-3 gap-3 h-[460px]"
          >
            {GALLERY_IMAGES.map((img, i) => (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
                className={`relative overflow-hidden rounded-2xl ${img.span}`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
