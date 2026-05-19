"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface Step {
  number: number;
  label: string;
}

interface StepIndicatorProps {
  currentStep: number;
  steps: Step[];
}

export default function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full px-4 py-6"
    >
      <div className="flex items-center justify-between max-w-md mx-auto">
        {steps.map((step, index) => {
          const isActive = step.number === currentStep;
          const isCompleted = step.number < currentStep;

          return (
            <div key={step.number} className="flex items-center">
              {/* Step Circle */}
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                className={`
                  relative w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm
                  transition-all duration-300
                  ${
                    isCompleted
                      ? "bg-gradient-to-br from-[#4fc3f7] to-[#1e3a5f] text-white shadow-lg shadow-[#4fc3f7]/30"
                      : isActive
                      ? "bg-gradient-to-br from-[#1e3a5f] to-[#0d47a1] text-white shadow-lg shadow-[#1e3a5f]/30"
                      : "bg-muted text-muted-foreground border-2 border-dashed border-[#4fc3f7]/30"
                  }
                `}
              >
                {isCompleted ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Check className="w-5 h-5" />
                  </motion.div>
                ) : (
                  step.number
                )}

                {/* Active Pulse Effect */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full bg-[#1e3a5f]/20"
                    animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                )}
              </motion.div>

              {/* Step Label */}
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className={`
                  hidden sm:block absolute -bottom-6 text-xs font-medium whitespace-nowrap
                  ${isActive ? "text-[#1e3a5f]" : "text-muted-foreground"}
                `}
              >
                {step.label}
              </motion.span>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="w-8 sm:w-16 md:w-24 h-1 mx-2 rounded-full overflow-hidden bg-muted">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: isCompleted ? "100%" : "0%" }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-[#4fc3f7] to-[#1e3a5f]"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Step Labels Row (Mobile) */}
      <div className="flex justify-between mt-8 max-w-md mx-auto">
        {steps.map((step) => (
          <span
            key={step.number}
            className={`
              text-xs font-medium text-center
              ${
                step.number === currentStep
                  ? "text-[#1e3a5f] font-semibold"
                  : "text-muted-foreground"
              }
            `}
          >
            {step.label}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
