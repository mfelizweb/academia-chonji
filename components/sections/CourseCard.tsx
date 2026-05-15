"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Course } from "@/lib/data";

const colorMap = {
  red: {
    bg: "bg-[var(--brand-red-light)]",
    pill: "bg-primary/10 text-primary",
    cta: "text-primary hover:text-primary/80",
    ring: "group-hover:ring-primary/30",
    badge: "bg-primary text-white",
  },
  yellow: {
    bg: "bg-yellow-50",
    pill: "bg-yellow-100 text-yellow-700",
    cta: "text-yellow-600 hover:text-yellow-500",
    ring: "group-hover:ring-yellow-300/50",
    badge: "bg-yellow-400 text-white",
  },
  green: {
    bg: "bg-emerald-50",
    pill: "bg-emerald-100 text-emerald-700",
    cta: "text-emerald-600 hover:text-emerald-500",
    ring: "group-hover:ring-emerald-300/50",
    badge: "bg-emerald-500 text-white",
  },
  blue: {
    bg: "bg-blue-50",
    pill: "bg-blue-100 text-blue-700",
    cta: "text-blue-600 hover:text-blue-500",
    ring: "group-hover:ring-blue-300/50",
    badge: "bg-blue-500 text-white",
  },
};

type Props = {
  course: Course;
  index?: number;
};

export default function CourseCard({ course, index = 0 }: Props) {
  const colors = colorMap[course.color];

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      id={course.slug}
      className={cn(
        "group relative flex flex-col rounded-3xl border border-border bg-card shadow-sm transition-all hover:shadow-xl overflow-hidden",
        colors.ring,
        "ring-2 ring-transparent transition-shadow"
      )}
    >
      {/* Image */}
      <div className="relative h-44 w-full overflow-hidden">
        <Image
          src={course.image}
          alt={course.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

        {/* Age badge */}
        <span className={cn("absolute top-3 right-3 rounded-full px-2.5 py-1 text-xs font-bold shadow-sm", colors.badge)}>
          {course.ageRange}
        </span>

        {/* Big emoji */}
        <span className="absolute bottom-3 left-3 text-3xl drop-shadow-md">
          {course.icon}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-xl font-extrabold tracking-tight">{course.title}</h3>
        <p className="mt-0.5 text-xs font-bold text-muted-foreground">
          {course.tagline}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground flex-1">
          {course.description}
        </p>

        {/* Benefits */}
        <ul className="mt-4 space-y-1.5">
          {course.benefits.map((b) => (
            <li key={b} className="flex items-center gap-2 text-xs font-semibold">
              <CheckCircle2 size={13} className="shrink-0 text-primary" />
              <span>{b}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a
          href={course.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold transition-all",
            colors.cta
          )}
        >
          ¡Me interesa!
          <ArrowRight
            size={14}
            className="transition-transform group-hover:translate-x-1"
          />
        </a>
      </div>
    </motion.article>
  );
}
