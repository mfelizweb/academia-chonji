"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export default function PageIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#c00000] overflow-hidden"
          exit={{ clipPath: "inset(0 0 100% 0)", transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] } }}
        >
          {/* Radiating glow rings */}
          <motion.div
            className="absolute rounded-full bg-[#ff2020] opacity-20"
            initial={{ width: 0, height: 0 }}
            animate={{ width: 900, height: 900 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            style={{ borderRadius: "50%" }}
          />
          <motion.div
            className="absolute rounded-full bg-[#ff0000] opacity-10"
            initial={{ width: 0, height: 0 }}
            animate={{ width: 1400, height: 1400 }}
            transition={{ duration: 2, ease: "easeOut" }}
            style={{ borderRadius: "50%" }}
          />

          {/* Logo */}
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.34, 1.56, 0.64, 1] }}
            className="relative z-10 mb-5"
          >
            <div className="relative h-24 w-24 overflow-hidden rounded-full ring-4 ring-white/30 shadow-2xl">
              <Image src="/logo.jpg" alt="Academia Chonji" fill className="object-cover" sizes="96px" priority />
            </div>
          </motion.div>

          {/* Name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.35 }}
            className="relative z-10 text-center"
          >
            <p className="text-xs font-black tracking-[0.35em] text-white/60 uppercase mb-1">Bienvenido a</p>
            <h1 className="text-4xl font-black text-white tracking-tight">Academia Chonji</h1>
          </motion.div>

          {/* Loading bar */}
          <motion.div
            className="absolute bottom-0 left-0 h-1 bg-white/40"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, ease: "linear" }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
