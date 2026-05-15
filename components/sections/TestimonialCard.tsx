"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import type { Testimonial } from "@/lib/data";

type Props = {
  testimonial: Testimonial;
  index?: number;
};

export default function TestimonialCard({ testimonial, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className="relative flex flex-col rounded-3xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
    >
      {/* Stars */}
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
        ))}
      </div>

      <Quote size={24} className="text-primary/20 mb-3" />
      <p className="text-sm leading-relaxed text-muted-foreground flex-1 italic">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-5 flex items-center gap-3">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-full font-extrabold text-sm ${testimonial.color}`}
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="text-sm font-extrabold">{testimonial.author}</p>
          <p className="text-xs text-muted-foreground">{testimonial.role}</p>
        </div>
      </div>
    </motion.div>
  );
}
