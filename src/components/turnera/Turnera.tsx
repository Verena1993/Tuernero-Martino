"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./Header";
import StepIndicator from "./StepIndicator";
import SpecialtySelector from "./SpecialtySelector";
import ProfessionalSelector from "./ProfessionalSelector";
import CalendarSelector from "./CalendarSelector";
import PatientForm from "./PatientForm";
import HealthInsuranceSelector from "./HealthInsuranceSelector";
import AppointmentSummary from "./AppointmentSummary";
import WhatsAppFloatingButton from "./WhatsAppFloatingButton";

// Export types
export interface PatientFormData {
  nombre: string;
  apellido: string;
  dni: string;
  fechaNacimiento: string;
  telefono: string;
  email: string;
  direccion: string;
  ciudad: string;
  isNewPatient: boolean;
  observaciones: string;
  autorizacionContacto: boolean;
}

export interface RecurringPatientData {
  nombre: string;
  apellido: string;
  dni: string;
  telefono: string;
  email: string;
}

const STEPS = [
  { number: 1, label: "Especialidad" },
  { number: 2, label: "Profesional" },
  { number: 3, label: "Fecha" },
  { number: 4, label: "Datos" },
  { number: 5, label: "Obra Social" },
  { number: 6, label: "Confirmar" },
];

const SPECIALTIES: Record<string, string> = {
  "oftalmologia-general": "Oftalmología General",
  "retina": "Retina",
  "cataratas": "Cataratas",
  "glaucoma": "Glaucoma",
  "cirugia-refractiva": "Cirugía Refractiva",
  "oftalmologia-infantil": "Oftalmología Infantil",
  "estudios": "Estudios Oftalmológicos",
  "urgencias": "Urgencias Oftalmológicas",
};

const PROFESSIONALS: Record<string, string> = {
  "dr-martino-carlos": "Dr. Martino Carlos E.",
  "dr-martino-claudio": "Dr. Martino Claudio E.",
  "dr-giovannini-franco": "Dr. Giovannini Franco R.",
};

const STORAGE_KEY = "martino-patient-data";

export default function Turnera() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  // Selection states
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [selectedProfessional, setSelectedProfessional] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  // Form states
  const [patientData, setPatientData] = useState<PatientFormData | null>(null);
  const [selectedInsurance, setSelectedInsurance] = useState<string | null>(null);
  const [affiliateNumber, setAffiliateNumber] = useState("");
  const [plan, setPlan] = useState("");
  const [otherInsurance, setOtherInsurance] = useState("");

  // Recurring patient data (persisted in localStorage)
  const [savedPatientData, setSavedPatientData] = useState<RecurringPatientData | null>(null);

  // Load saved patient data on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setSavedPatientData(parsed);
      } catch (e) {
        console.error("Error parsing stored patient data");
      }
    }
  }, []);

  // Save recurring patient data
  const handleSavePatientData = useCallback((data: RecurringPatientData) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setSavedPatientData(data);
  }, []);

  const canProceed = useCallback(() => {
    switch (currentStep) {
      case 1:
        return !!selectedSpecialty;
      case 2:
        return !!selectedProfessional;
      case 3:
        return !!selectedDate && !!selectedTime;
      case 4:
        return !!patientData;
      case 5:
        return !!selectedInsurance && (selectedInsurance !== "Otra" || !!otherInsurance.trim());
      default:
        return true;
    }
  }, [currentStep, selectedSpecialty, selectedProfessional, selectedDate, selectedTime, patientData, selectedInsurance, otherInsurance]);

  const handleNext = useCallback(() => {
    if (canProceed() && currentStep < 6) {
      setCurrentStep((prev) => prev + 1);
    }
  }, [canProceed, currentStep]);

  const handleBack = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  }, [currentStep]);

  const handlePatientDataSubmit = useCallback((data: PatientFormData) => {
    setPatientData(data);
    setCurrentStep(5);
  }, []);

  const handleConfirm = useCallback(() => {
    setIsSubmitting(true);
    // Actual saving happens in AppointmentSummary
    // This just sets the submitting state
  }, []);

  const handleAppointmentConfirmed = useCallback((code: string) => {
    setConfirmationCode(code);
    setIsSubmitting(false);
  }, []);

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <SpecialtySelector
            selectedSpecialty={selectedSpecialty}
            onSelect={setSelectedSpecialty}
          />
        );
      case 2:
        return (
          <ProfessionalSelector
            selectedProfessional={selectedProfessional}
            onSelect={setSelectedProfessional}
          />
        );
      case 3:
        return (
          <CalendarSelector
            selectedDate={selectedDate}
            selectedTime={selectedTime}
            onDateSelect={setSelectedDate}
            onTimeSelect={setSelectedTime}
          />
        );
      case 4:
        return (
          <PatientForm
            onNext={handlePatientDataSubmit}
            initialData={patientData || undefined}
            savedPatientData={savedPatientData}
            onSavePatientData={handleSavePatientData}
          />
        );
      case 5:
        return (
          <HealthInsuranceSelector
            selectedInsurance={selectedInsurance}
            onSelect={setSelectedInsurance}
            affiliateNumber={affiliateNumber}
            onAffiliateNumberChange={setAffiliateNumber}
            plan={plan}
            onPlanChange={setPlan}
            otherInsurance={otherInsurance}
            onOtherInsuranceChange={setOtherInsurance}
            onBack={handleBack}
            onNext={handleNext}
            canProceed={!!selectedInsurance && (selectedInsurance !== "Otra" || !!otherInsurance.trim())}
          />
        );
      case 6:
        return (
          <AppointmentSummary
            specialty={selectedSpecialty || ""}
            specialtyName={SPECIALTIES[selectedSpecialty || ""] || ""}
            professional={selectedProfessional || ""}
            professionalName={PROFESSIONALS[selectedProfessional || ""] || ""}
            date={selectedDate}
            time={selectedTime}
            healthInsurance={selectedInsurance === "Otra" ? otherInsurance : selectedInsurance || ""}
            insurancePlan={plan}
            affiliateNumber={affiliateNumber}
            patientData={patientData || { nombre: "", apellido: "", dni: "", telefono: "", email: "", isNewPatient: true }}
            onConfirm={handleConfirm}
            isSubmitting={isSubmitting}
            onAppointmentConfirmed={handleAppointmentConfirmed}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-secondary/20 to-white">
      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#4fc3f7]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#1e3a5f]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <Header />

        {/* Step Indicator */}
        <StepIndicator currentStep={currentStep} steps={STEPS} />

        {/* Content */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Buttons - Solo para pasos 1, 2 y 3 */}
        {currentStep >= 1 && currentStep <= 3 && (
          <div className="fixed bottom-24 left-0 right-0 px-4 z-40">
            <div className="max-w-md mx-auto flex gap-3">
              {currentStep > 1 && (
                <button
                  onClick={handleBack}
                  className="flex-1 py-4 rounded-xl font-semibold text-[#1e3a5f] bg-white border-2 border-[#1e3a5f]/20 hover:border-[#1e3a5f] transition-colors"
                >
                  Volver
                </button>
              )}
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className={`
                  flex-1 py-4 rounded-xl font-semibold text-white transition-all duration-300
                  ${
                    canProceed()
                      ? "bg-gradient-to-r from-[#1e3a5f] to-[#0d47a1] hover:shadow-lg hover:shadow-[#1e3a5f]/30 hover:-translate-y-0.5"
                      : "bg-gray-300 cursor-not-allowed"
                  }
                `}
              >
                Continuar
              </button>
            </div>
          </div>
        )}

        {/* WhatsApp Floating Button */}
        <WhatsAppFloatingButton />
      </div>
    </div>
  );
}
