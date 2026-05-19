"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import {
  Calendar,
  Clock,
  User,
  Stethoscope,
  Shield,
  Check,
  Send,
  Eye,
  AlertCircle,
  Loader2,
} from "lucide-react";
import ConfirmationScreen from "./ConfirmationScreen";

interface AppointmentSummaryProps {
  specialty: string;
  specialtyName: string;
  professional: string;
  professionalName: string;
  date: Date | null;
  time: string | null;
  healthInsurance: string;
  insurancePlan?: string;
  affiliateNumber?: string;
  patientData: {
    nombre: string;
    apellido: string;
    dni: string;
    telefono: string;
    email: string;
    fechaNacimiento?: string;
    direccion?: string;
    ciudad?: string;
    isNewPatient: boolean;
    observaciones?: string;
    autorizacionContacto?: boolean;
  };
  onConfirm: () => void;
  isSubmitting: boolean;
  onAppointmentConfirmed: (confirmationCode: string) => void;
}

export default function AppointmentSummary({
  specialty,
  specialtyName,
  professional,
  professionalName,
  date,
  time,
  healthInsurance,
  insurancePlan,
  affiliateNumber,
  patientData,
  onConfirm,
  isSubmitting,
  onAppointmentConfirmed,
}: AppointmentSummaryProps) {
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  const handleConfirm = async () => {
    setError(null);
    setIsSaving(true);
    onConfirm();

    try {
      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          specialty_id: specialty,
          specialty_name: specialtyName,
          professional_id: professional,
          professional_name: professionalName,
          appointment_date: date ? format(date, "yyyy-MM-dd") : null,
          appointment_time: time,
          patient_name: patientData.nombre,
          patient_lastname: patientData.apellido,
          patient_dni: patientData.dni,
          patient_phone: patientData.telefono,
          patient_email: patientData.email,
          patient_birthdate: patientData.fechaNacimiento || null,
          patient_address: patientData.direccion || null,
          patient_city: patientData.ciudad || null,
          is_new_patient: patientData.isNewPatient,
          medical_observations: patientData.observaciones || null,
          health_insurance: healthInsurance || "Particular",
          insurance_plan: insurancePlan || null,
          affiliate_number: affiliateNumber || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Error al guardar el turno");
      }

      setConfirmationCode(data.confirmationCode);
      setConfirmed(true);
      onAppointmentConfirmed(data.confirmationCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al procesar la solicitud");
    } finally {
      setIsSaving(false);
    }
  };

  const handleNewAppointment = () => {
    // Reset everything and go back to step 1
    window.location.reload();
  };

  // Show confirmation screen after successful booking
  if (confirmed && confirmationCode) {
    return (
      <ConfirmationScreen
        confirmationCode={confirmationCode}
        specialtyName={specialtyName}
        professionalName={professionalName}
        date={date!}
        time={time!}
        healthInsurance={healthInsurance}
        patientName={patientData.nombre}
        patientLastname={patientData.apellido}
        onNewAppointment={handleNewAppointment}
      />
    );
  }

  return (
    <div className="w-full px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h3 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mb-2">
          Resumen del Turno
        </h3>
        <p className="text-sm text-muted-foreground">
          Verificá que todos los datos sean correctos
        </p>
      </motion.div>

      <div className="max-w-md mx-auto space-y-5">
        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-6 shadow-xl"
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border/50">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1e3a5f] to-[#4fc3f7] flex items-center justify-center">
              <Eye className="w-6 h-6 text-white" />
            </div>
            <div>
              <h4 className="font-bold text-[#1e3a5f]">Instituto Martino de la Visión</h4>
              <p className="text-xs text-muted-foreground">Centro Oftalmológico Integral</p>
            </div>
          </div>

          {/* Appointment Details */}
          <div className="space-y-4">
            {/* Specialty */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#4fc3f7]/10 flex items-center justify-center flex-shrink-0">
                <Stethoscope className="w-5 h-5 text-[#4fc3f7]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Especialidad</p>
                <p className="font-semibold text-[#1e3a5f]">{specialtyName}</p>
              </div>
            </div>

            {/* Professional */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#4fc3f7]/10 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-[#4fc3f7]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Profesional</p>
                <p className="font-semibold text-[#1e3a5f]">{professionalName}</p>
              </div>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#4fc3f7]/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-[#4fc3f7]" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Fecha</p>
                  <p className="font-semibold text-[#1e3a5f]">
                    {date ? format(date, "dd/MM/yyyy") : "-"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#4fc3f7]/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#4fc3f7]" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Horario</p>
                  <p className="font-semibold text-[#1e3a5f]">{time || "-"}</p>
                </div>
              </div>
            </div>

            {/* Health Insurance */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#4fc3f7]/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-[#4fc3f7]" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Obra Social</p>
                <p className="font-semibold text-[#1e3a5f]">{healthInsurance || "Particular"}</p>
                {insurancePlan && (
                  <p className="text-xs text-muted-foreground">Plan: {insurancePlan}</p>
                )}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Patient Data Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl p-5 border-2 border-dashed border-border"
        >
          <h4 className="font-semibold text-[#1e3a5f] mb-4 flex items-center gap-2">
            <User className="w-4 h-4 text-[#4fc3f7]" />
            Datos del Paciente
          </h4>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-xs text-muted-foreground">Nombre</p>
              <p className="font-medium text-foreground">
                {patientData.nombre} {patientData.apellido}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">DNI</p>
              <p className="font-medium text-foreground">{patientData.dni}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Teléfono</p>
              <p className="font-medium text-foreground">{patientData.telefono}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="font-medium text-foreground truncate">{patientData.email}</p>
            </div>
          </div>
        </motion.div>

        {/* Confirmation Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-200"
        >
          <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center flex-shrink-0">
            <Check className="w-4 h-4 text-green-600" />
          </div>
          <p className="text-xs text-green-800">
            Al confirmar, tu turno será registrado directamente en nuestro sistema. Recibirás un código de confirmación.
          </p>
        </motion.div>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200"
          >
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
            <p className="text-sm text-red-800">{error}</p>
          </motion.div>
        )}

        {/* Confirm Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="pt-2"
        >
          <button
            onClick={handleConfirm}
            disabled={isSaving || isSubmitting}
            className={`
              w-full py-4 rounded-xl font-semibold text-white text-center
              transition-all duration-300 flex items-center justify-center gap-3
              ${
                isSaving || isSubmitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#1e3a5f] to-[#0d47a1] hover:shadow-lg hover:shadow-[#1e3a5f]/30 hover:-translate-y-0.5"
              }
            `}
          >
            {isSaving || isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Procesando...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Confirmar Turno
              </>
            )}
          </button>
        </motion.div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-xs text-muted-foreground"
        >
          Tu turno será confirmado instantáneamente
        </motion.p>
      </div>
    </div>
  );
}
