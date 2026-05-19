"use client";

import { motion } from "framer-motion";
import {
  Eye,
  Microscope,
  Glasses,
  AlertCircle,
  Zap,
  Baby,
  FileSearch,
  Siren,
  LucideIcon,
} from "lucide-react";

interface Specialty {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
}

interface SpecialtySelectorProps {
  selectedSpecialty: string | null;
  onSelect: (specialtyId: string) => void;
}

const specialties: Specialty[] = [
  {
    id: "oftalmologia-general",
    name: "Oftalmología General",
    icon: Eye,
    description: "Consultas y controles generales",
  },
  {
    id: "retina",
    name: "Retina",
    icon: Microscope,
    description: "Diagnóstico y tratamiento retinal",
  },
  {
    id: "cataratas",
    name: "Cataratas",
    icon: Glasses,
    description: "Cirugía y seguimiento de cataratas",
  },
  {
    id: "glaucoma",
    name: "Glaucoma",
    icon: AlertCircle,
    description: "Control y tratamiento del glaucoma",
  },
  {
    id: "cirugia-refractiva",
    name: "Cirugía Refractiva",
    icon: Zap,
    description: "Corrección láser de la visión",
  },
  {
    id: "oftalmologia-infantil",
    name: "Oftalmología Infantil",
    icon: Baby,
    description: "Atención oftalmológica pediátrica",
  },
  {
    id: "estudios",
    name: "Estudios Oftalmológicos",
    icon: FileSearch,
    description: "Estudios diagnósticos especializados",
  },
  {
    id: "urgencias",
    name: "Urgencias Oftalmológicas",
    icon: Siren,
    description: "Atención inmediata 24 horas",
  },
];

export default function SpecialtySelector({
  selectedSpecialty,
  onSelect,
}: SpecialtySelectorProps) {
  return (
    <div className="w-full px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h3 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mb-2">
          Seleccioná tu Especialidad
        </h3>
        <p className="text-sm text-muted-foreground">
          Elegí el área de atención que necesitás
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
        {specialties.map((specialty, index) => {
          const Icon = specialty.icon;
          const isSelected = selectedSpecialty === specialty.id;

          return (
            <motion.button
              key={specialty.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.3 }}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelect(specialty.id)}
              className={`
                relative p-5 rounded-2xl border-2 text-left transition-all duration-300
                ${
                  isSelected
                    ? "border-[#1e3a5f] bg-gradient-to-br from-[#1e3a5f]/5 to-[#4fc3f7]/10 shadow-lg shadow-[#1e3a5f]/20"
                    : "border-border bg-white hover:border-[#4fc3f7] hover:shadow-md"
                }
              `}
            >
              {/* Selection Indicator */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-3 right-3 w-6 h-6 rounded-full bg-gradient-to-br from-[#4fc3f7] to-[#1e3a5f] flex items-center justify-center"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </motion.div>
              )}

              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className={`
                    w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0
                    ${
                      isSelected
                        ? "bg-gradient-to-br from-[#1e3a5f] to-[#4fc3f7] shadow-lg"
                        : "bg-secondary"
                    }
                  `}
                >
                  <Icon
                    className={`w-6 h-6 ${
                      isSelected ? "text-white" : "text-[#1e3a5f]"
                    }`}
                    strokeWidth={2}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h4
                    className={`font-semibold text-sm md:text-base mb-1 ${
                      isSelected ? "text-[#1e3a5f]" : "text-foreground"
                    }`}
                  >
                    {specialty.name}
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    {specialty.description}
                  </p>
                </div>
              </div>

              {/* Hover Glow Effect */}
              <div
                className={`
                  absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300
                  ${isSelected ? "opacity-100" : "group-hover:opacity-50"}
                  bg-gradient-to-br from-[#4fc3f7]/10 to-transparent pointer-events-none
                `}
              />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
