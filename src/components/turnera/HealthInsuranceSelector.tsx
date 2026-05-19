"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Search, ChevronDown, Check } from "lucide-react";

interface HealthInsuranceSelectorProps {
  selectedInsurance: string | null;
  onSelect: (insurance: string) => void;
  affiliateNumber: string;
  onAffiliateNumberChange: (value: string) => void;
  plan: string;
  onPlanChange: (value: string) => void;
  otherInsurance: string;
  onOtherInsuranceChange: (value: string) => void;
  onBack: () => void;
  onNext: () => void;
  canProceed: boolean;
}

const healthInsurances = [
  "Amur",
  "Avalian",
  "Caja de Seguridad Social para Profesionales del Arte de Curar",
  "Caja Forense",
  "Caja de Ingeniería",
  "Centro Asistencial",
  "Consejo Profesional Ciencias Económicas",
  "D.A.S.U.Te.N",
  "Sancor Salud",
  "Federada Salud",
  "SM Salud",
  "Galeno",
  "Jerárquicos Salud",
  "Medicus",
  "Medifé",
  "Medycin",
  "Omint",
  "Opdea",
  "Swiss Medical",
  "OSFATLYF",
  "OSPEDYC",
  "Ospil",
  "Prevención Salud",
  "Particular",
  "Otra",
];

export default function HealthInsuranceSelector({
  selectedInsurance,
  onSelect,
  otherInsurance,
  onOtherInsuranceChange,
  onBack,
  onNext,
  canProceed,
}: HealthInsuranceSelectorProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const filteredInsurances = healthInsurances.filter((insurance) =>
    insurance.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isParticular = selectedInsurance === "Particular";
  const isOther = selectedInsurance === "Otra";

  const handleInsuranceSelect = (insurance: string) => {
    onSelect(insurance);
    setSearchQuery("");
    setShowDropdown(false);
  };

  return (
    <div className="w-full px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h3 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mb-2">
          Obra Social / Prepaga
        </h3>
        <p className="text-sm text-muted-foreground">
          Seleccioná tu obra social o prepaga
        </p>
      </motion.div>

      <div className="max-w-md mx-auto space-y-5">
        {/* Search and Select */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
            <Shield className="w-4 h-4 text-[#4fc3f7]" />
            Obra Social / Prepaga
          </label>

          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setShowDropdown(true)}
              placeholder="Buscar obra social..."
              className="w-full pl-12 pr-12 py-3 rounded-xl border-2 border-border bg-white focus:border-[#4fc3f7] transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowDropdown(!showDropdown)}
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              <ChevronDown
                className={`w-5 h-5 text-muted-foreground transition-transform ${
                  showDropdown ? "rotate-180" : ""
                }`}
              />
            </button>
          </div>

          {/* Dropdown */}
          <AnimatePresence>
            {showDropdown && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute z-20 w-full mt-2 bg-white rounded-xl border-2 border-border shadow-xl max-h-64 overflow-y-auto"
              >
                {filteredInsurances.length === 0 ? (
                  <div className="p-4 text-center text-muted-foreground">
                    No se encontraron resultados
                  </div>
                ) : (
                  filteredInsurances.map((insurance) => (
                    <button
                      key={insurance}
                      type="button"
                      onClick={() => handleInsuranceSelect(insurance)}
                      className={`
                        w-full px-4 py-3 text-left flex items-center justify-between
                        hover:bg-secondary transition-colors
                        ${selectedInsurance === insurance ? "bg-[#1e3a5f]/5" : ""}
                      `}
                    >
                      <span className="text-sm">{insurance}</span>
                      {selectedInsurance === insurance && (
                        <Check className="w-5 h-5 text-[#4fc3f7]" />
                      )}
                    </button>
                  ))
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Selected Value Display */}
        {selectedInsurance && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="p-4 rounded-xl bg-gradient-to-r from-[#1e3a5f]/5 to-[#4fc3f7]/10 border border-[#4fc3f7]/30"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1e3a5f] to-[#4fc3f7] flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#1e3a5f]">
                  {selectedInsurance}
                </p>
                <p className="text-xs text-muted-foreground">
                  {isParticular ? "Sin obra social" : "Obra social seleccionada"}
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Other Insurance Input */}
        <AnimatePresence>
          {isOther && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                <Shield className="w-4 h-4 text-[#4fc3f7]" />
                Nombre de la Obra Social
              </label>
              <input
                type="text"
                value={otherInsurance}
                onChange={(e) => onOtherInsuranceChange(e.target.value)}
                placeholder="Escribí el nombre de tu obra social"
                className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-[#4fc3f7] transition-colors"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-3 pt-6"
        >
          <button
            onClick={onBack}
            className="flex-1 py-4 rounded-xl font-semibold text-[#1e3a5f] bg-white border-2 border-[#1e3a5f]/20 hover:border-[#1e3a5f] transition-colors"
          >
            Volver
          </button>
          <button
            onClick={onNext}
            disabled={!canProceed || (isOther && !otherInsurance.trim())}
            className={`
              flex-1 py-4 rounded-xl font-semibold text-white transition-all duration-300
              ${canProceed || (isOther && otherInsurance.trim())
                ? "bg-gradient-to-r from-[#1e3a5f] to-[#0d47a1] hover:shadow-lg hover:shadow-[#1e3a5f]/30 hover:-translate-y-0.5"
                : "bg-gray-300 cursor-not-allowed"
              }
            `}
          >
            Continuar
          </button>
        </motion.div>
      </div>
    </div>
  );
}
