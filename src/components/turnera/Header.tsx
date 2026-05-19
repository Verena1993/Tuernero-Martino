"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Stethoscope } from "lucide-react";

const LOGO_URL = "https://cdn.chat2db-ai.com/app/avatar/custom/677e7e58-a34d-4e20-934f-305e50605897_unknown.png";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="w-full py-6 px-4 text-center border-b border-border/50 bg-gradient-to-b from-white to-secondary/30"
    >
      {/* Logo Container */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="inline-flex items-center justify-center gap-3 mb-4"
      >
        <div className="relative w-16 h-16 rounded-2xl overflow-hidden shadow-lg">
          <Image
            src={LOGO_URL}
            alt="Instituto Martino de la Visión"
            fill
            className="object-cover"
            priority
            sizes="64px"
          />
        </div>
        <div className="text-left">
          <h1 className="text-xl font-bold text-[#1e3a5f] leading-tight">
            Instituto Martino
          </h1>
          <p className="text-sm text-[#4fc3f7] font-medium">de la Visión</p>
        </div>
      </motion.div>

      {/* Title and Subtitle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="space-y-2"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-[#1e3a5f] tracking-tight">
          Solicitud de Turnos Online
        </h2>
        <div className="flex items-center justify-center gap-2">
          <Stethoscope className="w-4 h-4 text-[#4fc3f7]" />
          <p className="text-sm md:text-base text-muted-foreground font-medium">
            Centro Oftalmológico Integral
          </p>
        </div>
      </motion.div>

      {/* Decorative Elements */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#4fc3f7]/30 to-transparent" />
    </motion.header>
  );
}
