"use client";

import { motion } from "framer-motion";
import { format } from "date-fns";
import { CheckCircle, Calendar, Clock, User, Stethoscope, Shield, Home, Copy, RotateCcw } from "lucide-react";

interface ConfirmationScreenProps {
  confirmationCode: string;
  specialtyName: string;
  professionalName: string;
  date: Date;
  time: string;
  healthInsurance: string;
  patientName: string;
  patientLastname: string;
  onNewAppointment: () => void;
}

export default function ConfirmationScreen({
  confirmationCode,
  specialtyName,
  professionalName,
  date,
  time,
  healthInsurance,
  patientName,
  patientLastname,
  onNewAppointment,
}: ConfirmationScreenProps) {

  const handleCopyCode = () => {
    navigator.clipboard.writeText(confirmationCode);
  };

  return (
    <div className="w-full px-4 py-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-md mx-auto"
      >
        {/* Success Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="flex justify-center mb-6"
        >
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center shadow-xl shadow-green-500/30">
              <CheckCircle className="w-14 h-14 text-white" />
            </div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: "spring" }}
              className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-white shadow-lg flex items-center justify-center"
            >
              <CheckCircle className="w-5 h-5 text-green-500" />
            </motion.div>
          </div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-[#1e3a5f] mb-2">
            Turno Solicitado
          </h2>
          <p className="text-muted-foreground">
            Tu turno ha sido registrado exitosamente
          </p>
        </motion.div>

        {/* Confirmation Code Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass rounded-2xl p-6 mb-6 text-center"
        >
          <p className="text-sm text-muted-foreground mb-2">Código de Confirmación</p>
          <div className="flex items-center justify-center gap-3">
            <span className="text-3xl font-bold tracking-wider text-[#1e3a5f]">
              {confirmationCode}
            </span>
            <button
              onClick={handleCopyCode}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
              title="Copiar código"
            >
              <Copy className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Guardá este código para cualquier consulta
          </p>
        </motion.div>

        {/* Appointment Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border-2 border-border bg-white overflow-hidden mb-6 shadow-lg"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1e3a5f] to-[#0d47a1] p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <Stethoscope className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold">Instituto Martino de la Visión</h3>
                <p className="text-xs text-white/80">Centro Oftalmológico Integral</p>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="p-5 space-y-4">
            {/* Patient */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#4fc3f7]/10 flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-[#4fc3f7]" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Paciente</p>
                <p className="font-semibold text-[#1e3a5f]">{patientName} {patientLastname}</p>
              </div>
            </div>

            {/* Specialty & Professional */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#4fc3f7]/10 flex items-center justify-center flex-shrink-0">
                <Stethoscope className="w-5 h-5 text-[#4fc3f7]" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Especialidad</p>
                <p className="font-semibold text-[#1e3a5f]">{specialtyName}</p>
                <p className="text-sm text-muted-foreground">{professionalName}</p>
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#4fc3f7]/10 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-[#4fc3f7]" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Fecha</p>
                  <p className="font-semibold text-[#1e3a5f]">
                    {format(date, "dd/MM/yyyy")}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#4fc3f7]/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#4fc3f7]" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Horario</p>
                  <p className="font-semibold text-[#1e3a5f]">{time}</p>
                </div>
              </div>
            </div>

            {/* Health Insurance */}
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#4fc3f7]/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-5 h-5 text-[#4fc3f7]" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">Obra Social</p>
                <p className="font-semibold text-[#1e3a5f]">{healthInsurance || "Particular"}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="p-4 rounded-xl bg-amber-50 border border-amber-200 mb-6"
        >
          <div className="flex gap-3">
            <Home className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-800">
              <p className="font-semibold mb-1">¿Dónde estamos?</p>
              <p>Av. Brasil 456, Reconquista, Santa Fe</p>
              <p className="mt-2 text-xs">
                Te esperamos con tu DNI y credencial de obra social.
              </p>
            </div>
          </div>
        </motion.div>

        {/* New Appointment Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <button
            onClick={onNewAppointment}
            className="w-full py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-[#1e3a5f] to-[#0d47a1] hover:shadow-lg hover:shadow-[#1e3a5f]/30 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Solicitar Otro Turno
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
