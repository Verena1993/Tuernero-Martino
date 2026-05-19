"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { BadgeCheck, Calendar, Award } from "lucide-react";

interface Professional {
  id: string;
  name: string;
  title: string;
  specialty: string;
  description: string;
  license: string;
  re: string;
  imageUrl: string;
  available: boolean;
}

interface ProfessionalSelectorProps {
  selectedProfessional: string | null;
  onSelect: (professionalId: string) => void;
}

const professionals: Professional[] = [
  {
    id: "dr-martino-carlos",
    name: "Dr. Martino Carlos E.",
    title: "Fundador del Instituto",
    specialty: "Oftalmólogo Cirujano",
    description: "Pionero en técnicas oftalmológicas avanzadas con más de 30 años de experiencia.",
    license: "",
    re: "",
    imageUrl: "https://cdn.chat2db-ai.com/app/avatar/custom/5d4b2172-7be4-46dd-9759-20fcbcc079b9_unknown.jpg",
    available: true,
  },
  {
    id: "dr-martino-claudio",
    name: "Dr. Martino Claudio E.",
    title: "Director Médico del Instituto",
    specialty: "Oftalmólogo Cirujano",
    description: "Especialista en cirugía refractiva y manejo integral de patologías oftalmológicas.",
    license: "Matrícula Provincial Nº 5917",
    re: "R.E Nº 02606484",
    imageUrl: "https://cdn.chat2db-ai.com/app/avatar/custom/a27da92f-44a2-4ce8-9f14-886fb7c355ad_unknown.jpg",
    available: true,
  },
  {
    id: "dr-giovannini-franco",
    name: "Dr. Giovannini Franco R.",
    title: "Subdirector Médico del Instituto",
    specialty: "Oftalmólogo Cirujano",
    description: "Experto en retina y vítreo con formación internacional en centros de excelencia.",
    license: "Matrícula Provincial Nº 8626",
    re: "R.E Nº 02617608",
    imageUrl: "https://cdn.chat2db-ai.com/app/avatar/custom/f61da32e-669d-49eb-a665-4ff2ce78d822_unknown.jpg",
    available: true,
  },
];

export default function ProfessionalSelector({
  selectedProfessional,
  onSelect,
}: ProfessionalSelectorProps) {
  return (
    <div className="w-full px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h3 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mb-2">
          Seleccioná tu Profesional
        </h3>
        <p className="text-sm text-muted-foreground">
          Nuestro equipo de especialistas está listo para atenderte
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
        {professionals.map((professional, index) => {
          const isSelected = selectedProfessional === professional.id;

          return (
            <motion.button
              key={professional.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => onSelect(professional.id)}
              className={`
                relative p-6 rounded-2xl border-2 text-left transition-all duration-300
                ${
                  isSelected
                    ? "border-[#1e3a5f] bg-gradient-to-br from-[#1e3a5f]/5 to-[#4fc3f7]/10 shadow-xl shadow-[#1e3a5f]/15"
                    : "border-border bg-white hover:border-[#4fc3f7] hover:shadow-lg"
                }
              `}
            >
              <div className="flex flex-col sm:flex-row gap-5">
                {/* Profile Image */}
                <motion.div
                  className={`
                    relative w-24 h-24 mx-auto sm:mx-0 rounded-full overflow-hidden flex-shrink-0
                    border-4 transition-all duration-300
                    ${
                      isSelected
                        ? "border-[#4fc3f7] shadow-lg shadow-[#4fc3f7]/30"
                        : "border-border"
                    }
                  `}
                >
                  <Image
                    src={professional.imageUrl}
                    alt={professional.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </motion.div>

                {/* Content */}
                <div className="flex-1 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 mb-2">
                    <h4 className="text-lg font-bold text-[#1e3a5f]">
                      {professional.name}
                    </h4>
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center gap-1"
                      >
                        <BadgeCheck className="w-5 h-5 text-[#4fc3f7]" />
                      </motion.div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 mb-3">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-[#1e3a5f]/10 text-[#1e3a5f]">
                      {professional.title}
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-[#4fc3f7]/20 text-[#1e3a5f]">
                      <Award className="w-3 h-3" />
                      {professional.specialty}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground mb-3">
                    {professional.description}
                  </p>

                  {/* License Info */}
                  {(professional.license || professional.re) && (
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      {professional.license && (
                        <span>{professional.license}</span>
                      )}
                      {professional.re && <span>{professional.re}</span>}
                    </div>
                  )}

                  {/* Availability */}
                  <div className="mt-4 flex items-center justify-center sm:justify-start gap-2">
                    <div
                      className={`
                        w-2 h-2 rounded-full
                        ${professional.available ? "bg-green-500 animate-pulse" : "bg-gray-400"}
                      `}
                    />
                    <span
                      className={`text-xs font-medium ${
                        professional.available ? "text-green-600" : "text-gray-500"
                      }`}
                    >
                      {professional.available ? "Disponible para turnos" : "No disponible"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Selection Border Glow */}
              {isSelected && (
                <div className="absolute inset-0 rounded-2xl pointer-events-none">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#4fc3f7]/5 to-transparent" />
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
