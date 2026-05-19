"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, Phone, Mail, MapPin, Calendar, FileText, MessageSquare, Eye } from "lucide-react";
import { format } from "date-fns";
import { PatientFormData, RecurringPatientData } from "./Turnera";

// Schema para paciente nuevo (completo)
const newPatientSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  apellido: z.string().min(2, "El apellido debe tener al menos 2 caracteres"),
  dni: z.string().regex(/^\d{7,8}$/, "Ingresá un DNI válido (7-8 dígitos)"),
  fechaNacimiento: z.string().min(1, "La fecha de nacimiento es obligatoria"),
  telefono: z.string().regex(/^\d{10}$/, "Ingresá un número válido (10 dígitos sin 0 ni 15)"),
  email: z.string().email("Ingresá un email válido"),
  direccion: z.string().min(5, "La dirección es obligatoria"),
  ciudad: z.string().min(2, "La ciudad es obligatoria"),
  observaciones: z.string().optional(),
  autorizacionContacto: z.boolean().refine((val) => val === true, {
    message: "Debés autorizar el contacto para continuar",
  }),
});

// Schema para paciente recurrente (simplificado)
const recurringPatientSchema = z.object({
  nombre: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  apellido: z.string().min(2, "El apellido debe tener al menos 2 caracteres"),
  dni: z.string().regex(/^\d{7,8}$/, "Ingresá un DNI válido (7-8 dígitos)"),
  telefono: z.string().regex(/^\d{10}$/, "Ingresá un número válido (10 dígitos sin 0 ni 15)"),
  email: z.string().email("Ingresá un email válido"),
  observaciones: z.string().optional(),
  autorizacionContacto: z.boolean().refine((val) => val === true, {
    message: "Debés autorizar el contacto para continuar",
  }),
});

interface PatientFormProps {
  onNext: (data: PatientFormData) => void;
  initialData?: Partial<PatientFormData>;
  savedPatientData?: RecurringPatientData | null;
  onSavePatientData?: (data: RecurringPatientData) => void;
}

export default function PatientForm({ onNext, initialData, savedPatientData, onSavePatientData }: PatientFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isNewPatient, setIsNewPatient] = useState(initialData?.isNewPatient ?? true);

  // Form para paciente nuevo
  const newPatientForm = useForm<Omit<PatientFormData, 'isNewPatient'>>({
    resolver: zodResolver(newPatientSchema),
    mode: "onChange",
    defaultValues: {
      nombre: initialData?.nombre || savedPatientData?.nombre || "",
      apellido: initialData?.apellido || savedPatientData?.apellido || "",
      dni: initialData?.dni || savedPatientData?.dni || "",
      fechaNacimiento: initialData?.fechaNacimiento || "",
      telefono: initialData?.telefono || savedPatientData?.telefono || "",
      email: initialData?.email || savedPatientData?.email || "",
      direccion: initialData?.direccion || "",
      ciudad: initialData?.ciudad || "",
      observaciones: initialData?.observaciones || "",
      autorizacionContacto: initialData?.autorizacionContacto ?? false,
    },
  });

  // Form para paciente recurrente
  const recurringPatientForm = useForm<RecurringPatientData>({
    resolver: zodResolver(recurringPatientSchema),
    mode: "onChange",
    defaultValues: {
      nombre: savedPatientData?.nombre || "",
      apellido: savedPatientData?.apellido || "",
      dni: savedPatientData?.dni || "",
      telefono: savedPatientData?.telefono || "",
      email: savedPatientData?.email || "",
      observaciones: "",
      autorizacionContacto: false,
    },
  });

  const inputClass = (hasError: boolean) => `
    w-full px-4 py-3 rounded-xl border-2 transition-all duration-200
    bg-white text-foreground placeholder:text-muted-foreground
    focus:outline-none focus:ring-0
    ${
      hasError
        ? "border-red-400 focus:border-red-500 bg-red-50/30"
        : "border-border focus:border-[#4fc3f7] hover:border-[#4fc3f7]/50"
    }
  `;

  const handleSubmit = async (data: Omit<PatientFormData, 'isNewPatient'> | RecurringPatientData) => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 500));

    const fullData = {
      ...data,
      isNewPatient
    } as PatientFormData;

    // Si es paciente recurrente y eligió guardar datos, guardar
    if (!isNewPatient && onSavePatientData) {
      const recurringData: RecurringPatientData = {
        nombre: data.nombre,
        apellido: data.apellido,
        dni: data.dni,
        telefono: data.telefono,
        email: data.email,
      };
      onSavePatientData(recurringData);
    }

    onNext(fullData);
    setIsSubmitting(false);
  };

  // Watch forms for validation state
  const newFormValid = newPatientForm.formState.isValid;
  const recurringFormValid = recurringPatientForm.formState.isValid;

  return (
    <div className="w-full px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h3 className="text-xl md:text-2xl font-bold text-[#1e3a5f] mb-2">
          Datos del Paciente
        </h3>
        <p className="text-sm text-muted-foreground">
          Completá tus datos para el turno
        </p>
      </motion.div>

      {/* Patient Type Selector - Premium Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="max-w-md mx-auto mb-8"
      >
        <div className="grid grid-cols-2 gap-4">
          {/* Nuevo Paciente Card */}
          <button
            type="button"
            onClick={() => setIsNewPatient(true)}
            className={`
              relative p-4 rounded-2xl border-2 text-center transition-all duration-300
              ${isNewPatient
                ? "border-[#1e3a5f] bg-gradient-to-br from-[#1e3a5f]/5 to-[#4fc3f7]/10 shadow-lg"
                : "border-border bg-white hover:border-[#4fc3f7]"
              }
            `}
          >
            {isNewPatient && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-[#4fc3f7] to-[#1e3a5f] flex items-center justify-center"
              >
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>
            )}
            <div className={`
              w-12 h-12 mx-auto mb-2 rounded-xl flex items-center justify-center
              ${isNewPatient ? "bg-gradient-to-br from-[#1e3a5f] to-[#4fc3f7]" : "bg-secondary"}
            `}>
              <User className={`w-6 h-6 ${isNewPatient ? "text-white" : "text-[#1e3a5f]"}`} />
            </div>
            <p className={`font-semibold text-sm ${isNewPatient ? "text-[#1e3a5f]" : "text-foreground"}`}>
              Paciente Nuevo
            </p>
          </button>

          {/* Paciente Recurrente Card */}
          <button
            type="button"
            onClick={() => setIsNewPatient(false)}
            className={`
              relative p-4 rounded-2xl border-2 text-center transition-all duration-300
              ${!isNewPatient
                ? "border-[#1e3a5f] bg-gradient-to-br from-[#1e3a5f]/5 to-[#4fc3f7]/10 shadow-lg"
                : "border-border bg-white hover:border-[#4fc3f7]"
              }
            `}
          >
            {!isNewPatient && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-[#4fc3f7] to-[#1e3a5f] flex items-center justify-center"
              >
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </motion.div>
            )}
            <div className={`
              w-12 h-12 mx-auto mb-2 rounded-xl flex items-center justify-center
              ${!isNewPatient ? "bg-gradient-to-br from-[#1e3a5f] to-[#4fc3f7]" : "bg-secondary"}
            `}>
              <Eye className={`w-6 h-6 ${!isNewPatient ? "text-white" : "text-[#1e3a5f]"}`} />
            </div>
            <p className={`font-semibold text-sm ${!isNewPatient ? "text-[#1e3a5f]" : "text-foreground"}`}>
              Ya fui antes
            </p>
          </button>
        </div>
      </motion.div>

      {/* Form Container */}
      <AnimatePresence mode="wait">
        {isNewPatient ? (
          <motion.div
            key="new-patient"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <form onSubmit={newPatientForm.handleSubmit(handleSubmit)} className="max-w-md mx-auto space-y-5">
              {/* Nombre */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <User className="w-4 h-4 text-[#4fc3f7]" />
                  Nombre
                </label>
                <input
                  {...newPatientForm.register("nombre")}
                  type="text"
                  placeholder="Juan"
                  className={inputClass(!!newPatientForm.formState.errors.nombre)}
                />
                {newPatientForm.formState.errors.nombre && (
                  <p className="text-red-500 text-xs mt-1">{newPatientForm.formState.errors.nombre.message}</p>
                )}
              </motion.div>

              {/* Apellido */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <User className="w-4 h-4 text-[#4fc3f7]" />
                  Apellido
                </label>
                <input
                  {...newPatientForm.register("apellido")}
                  type="text"
                  placeholder="Pérez"
                  className={inputClass(!!newPatientForm.formState.errors.apellido)}
                />
                {newPatientForm.formState.errors.apellido && (
                  <p className="text-red-500 text-xs mt-1">{newPatientForm.formState.errors.apellido.message}</p>
                )}
              </motion.div>

              {/* DNI */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <FileText className="w-4 h-4 text-[#4fc3f7]" />
                  DNI
                </label>
                <input
                  {...newPatientForm.register("dni")}
                  type="text"
                  placeholder="12345678"
                  maxLength={8}
                  className={inputClass(!!newPatientForm.formState.errors.dni)}
                />
                {newPatientForm.formState.errors.dni && (
                  <p className="text-red-500 text-xs mt-1">{newPatientForm.formState.errors.dni.message}</p>
                )}
              </motion.div>

              {/* Fecha de Nacimiento */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <Calendar className="w-4 h-4 text-[#4fc3f7]" />
                  Fecha de Nacimiento
                </label>
                <input
                  {...newPatientForm.register("fechaNacimiento")}
                  type="date"
                  max={format(new Date(), "yyyy-MM-dd")}
                  className={inputClass(!!newPatientForm.formState.errors.fechaNacimiento)}
                />
                {newPatientForm.formState.errors.fechaNacimiento && (
                  <p className="text-red-500 text-xs mt-1">{newPatientForm.formState.errors.fechaNacimiento.message}</p>
                )}
              </motion.div>

              {/* Teléfono */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <Phone className="w-4 h-4 text-[#4fc3f7]" />
                  Teléfono Celular
                </label>
                <input
                  {...newPatientForm.register("telefono")}
                  type="tel"
                  placeholder="3492123456"
                  className={inputClass(!!newPatientForm.formState.errors.telefono)}
                />
                {newPatientForm.formState.errors.telefono && (
                  <p className="text-red-500 text-xs mt-1">{newPatientForm.formState.errors.telefono.message}</p>
                )}
              </motion.div>

              {/* Email */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <Mail className="w-4 h-4 text-[#4fc3f7]" />
                  Correo Electrónico
                </label>
                <input
                  {...newPatientForm.register("email")}
                  type="email"
                  placeholder="juan.perez@email.com"
                  className={inputClass(!!newPatientForm.formState.errors.email)}
                />
                {newPatientForm.formState.errors.email && (
                  <p className="text-red-500 text-xs mt-1">{newPatientForm.formState.errors.email.message}</p>
                )}
              </motion.div>

              {/* Dirección */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <MapPin className="w-4 h-4 text-[#4fc3f7]" />
                  Dirección
                </label>
                <input
                  {...newPatientForm.register("direccion")}
                  type="text"
                  placeholder="Av. Brasil 123"
                  className={inputClass(!!newPatientForm.formState.errors.direccion)}
                />
                {newPatientForm.formState.errors.direccion && (
                  <p className="text-red-500 text-xs mt-1">{newPatientForm.formState.errors.direccion.message}</p>
                )}
              </motion.div>

              {/* Ciudad */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <MapPin className="w-4 h-4 text-[#4fc3f7]" />
                  Ciudad
                </label>
                <input
                  {...newPatientForm.register("ciudad")}
                  type="text"
                  placeholder="Reconquista, Santa Fe"
                  className={inputClass(!!newPatientForm.formState.errors.ciudad)}
                />
                {newPatientForm.formState.errors.ciudad && (
                  <p className="text-red-500 text-xs mt-1">{newPatientForm.formState.errors.ciudad.message}</p>
                )}
              </motion.div>

              {/* Observaciones */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <MessageSquare className="w-4 h-4 text-[#4fc3f7]" />
                  Observaciones Médicas (Opcional)
                </label>
                <textarea
                  {...newPatientForm.register("observaciones")}
                  rows={3}
                  placeholder="Indicá si tenés alguna dolencia o necesitás algún estudio específico..."
                  className={`${inputClass(false)} resize-none`}
                />
              </motion.div>

              {/* Autorización de Contacto */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.55 }} className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer p-4 rounded-xl bg-secondary/50 border border-border hover:border-[#4fc3f7]/50 transition-colors">
                  <input
                    type="checkbox"
                    {...newPatientForm.register("autorizacionContacto")}
                    className="w-5 h-5 mt-0.5 accent-[#1e3a5f] cursor-pointer"
                  />
                  <span className="text-sm text-foreground">
                    Autorizo el contacto vía WhatsApp y correo electrónico para confirmar mi turno y recibir recordatorios.
                  </span>
                </label>
                {newPatientForm.formState.errors.autorizacionContacto && (
                  <p className="text-red-500 text-xs mt-2">{newPatientForm.formState.errors.autorizacionContacto.message}</p>
                )}
              </motion.div>

              {/* Submit Button */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting || !newFormValid}
                  className={`
                    w-full py-4 rounded-xl font-semibold text-white transition-all duration-300
                    ${isSubmitting || !newFormValid
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-[#1e3a5f] to-[#0d47a1] hover:shadow-lg hover:shadow-[#1e3a5f]/30 hover:-translate-y-0.5"
                    }
                  `}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Continuando...
                    </span>
                  ) : (
                    "Continuar"
                  )}
                </button>
              </motion.div>
            </form>
          </motion.div>
        ) : (
          <motion.div
            key="recurring-patient"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {/* Info Card */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="max-w-md mx-auto mb-6 p-4 rounded-xl bg-[#4fc3f7]/10 border border-[#4fc3f7]/30"
            >
              <p className="text-sm text-[#1e3a5f] text-center">
                Completá solo tus datos básicos. El resto de tu información ya está guardada.
              </p>
            </motion.div>

            <form onSubmit={recurringPatientForm.handleSubmit(handleSubmit)} className="max-w-md mx-auto space-y-5">
              {/* Nombre */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <User className="w-4 h-4 text-[#4fc3f7]" />
                  Nombre
                </label>
                <input
                  {...recurringPatientForm.register("nombre")}
                  type="text"
                  placeholder="Juan"
                  className={inputClass(!!recurringPatientForm.formState.errors.nombre)}
                />
                {recurringPatientForm.formState.errors.nombre && (
                  <p className="text-red-500 text-xs mt-1">{recurringPatientForm.formState.errors.nombre.message}</p>
                )}
              </motion.div>

              {/* Apellido */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <User className="w-4 h-4 text-[#4fc3f7]" />
                  Apellido
                </label>
                <input
                  {...recurringPatientForm.register("apellido")}
                  type="text"
                  placeholder="Pérez"
                  className={inputClass(!!recurringPatientForm.formState.errors.apellido)}
                />
                {recurringPatientForm.formState.errors.apellido && (
                  <p className="text-red-500 text-xs mt-1">{recurringPatientForm.formState.errors.apellido.message}</p>
                )}
              </motion.div>

              {/* DNI */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <FileText className="w-4 h-4 text-[#4fc3f7]" />
                  DNI
                </label>
                <input
                  {...recurringPatientForm.register("dni")}
                  type="text"
                  placeholder="12345678"
                  maxLength={8}
                  className={inputClass(!!recurringPatientForm.formState.errors.dni)}
                />
                {recurringPatientForm.formState.errors.dni && (
                  <p className="text-red-500 text-xs mt-1">{recurringPatientForm.formState.errors.dni.message}</p>
                )}
              </motion.div>

              {/* Teléfono */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <Phone className="w-4 h-4 text-[#4fc3f7]" />
                  Teléfono Celular
                </label>
                <input
                  {...recurringPatientForm.register("telefono")}
                  type="tel"
                  placeholder="3492123456"
                  className={inputClass(!!recurringPatientForm.formState.errors.telefono)}
                />
                {recurringPatientForm.formState.errors.telefono && (
                  <p className="text-red-500 text-xs mt-1">{recurringPatientForm.formState.errors.telefono.message}</p>
                )}
              </motion.div>

              {/* Email */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <Mail className="w-4 h-4 text-[#4fc3f7]" />
                  Correo Electrónico
                </label>
                <input
                  {...recurringPatientForm.register("email")}
                  type="email"
                  placeholder="juan.perez@email.com"
                  className={inputClass(!!recurringPatientForm.formState.errors.email)}
                />
                {recurringPatientForm.formState.errors.email && (
                  <p className="text-red-500 text-xs mt-1">{recurringPatientForm.formState.errors.email.message}</p>
                )}
              </motion.div>

              {/* Observaciones */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
                <label className="flex items-center gap-2 text-sm font-medium text-[#1e3a5f] mb-2">
                  <MessageSquare className="w-4 h-4 text-[#4fc3f7]" />
                  Observaciones Médicas (Opcional)
                </label>
                <textarea
                  {...recurringPatientForm.register("observaciones")}
                  rows={3}
                  placeholder="Indicá si hay algún cambio en tu condición o necesitás algún estudio específico..."
                  className={`${inputClass(false)} resize-none`}
                />
              </motion.div>

              {/* Autorización de Contacto */}
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45 }} className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer p-4 rounded-xl bg-secondary/50 border border-border hover:border-[#4fc3f7]/50 transition-colors">
                  <input
                    type="checkbox"
                    {...recurringPatientForm.register("autorizacionContacto")}
                    className="w-5 h-5 mt-0.5 accent-[#1e3a5f] cursor-pointer"
                  />
                  <span className="text-sm text-foreground">
                    Autorizo el contacto vía WhatsApp y correo electrónico para confirmar mi turno y recibir recordatorios.
                  </span>
                </label>
                {recurringPatientForm.formState.errors.autorizacionContacto && (
                  <p className="text-red-500 text-xs mt-2">{recurringPatientForm.formState.errors.autorizacionContacto.message}</p>
                )}
              </motion.div>

              {/* Submit Button */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting || !recurringFormValid}
                  className={`
                    w-full py-4 rounded-xl font-semibold text-white transition-all duration-300
                    ${isSubmitting || !recurringFormValid
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-[#1e3a5f] to-[#0d47a1] hover:shadow-lg hover:shadow-[#1e3a5f]/30 hover:-translate-y-0.5"
                    }
                  `}
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Continuando...
                    </span>
                  ) : (
                    "Continuar"
                  )}
                </button>
              </motion.div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
