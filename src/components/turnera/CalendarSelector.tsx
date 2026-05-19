"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  format,
  addDays,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isToday,
  startOfWeek,
  endOfWeek,
  addMonths,
  subMonths,
} from "date-fns";
import { es } from "date-fns/locale";
import { ChevronLeft, ChevronRight, Clock, Check } from "lucide-react";

interface CalendarSelectorProps {
  selectedDate: Date | null;
  selectedTime: string | null;
  onDateSelect: (date: Date) => void;
  onTimeSelect: (time: string) => void;
}

const timeSlots = [
  "08:00",
  "08:30",
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
];

// Simulated blocked times (in real app, this would come from an API)
const blockedDates = [3, 7, 12, 15, 22]; // Days of current month that are fully booked
const blockedTimes = ["09:30", "10:00", "14:00", "15:30"]; // Some blocked time slots

export default function CalendarSelector({
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
}: CalendarSelectorProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const days = useMemo(() => {
    const start = startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 1 });
    const end = endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 1 });
    return eachDayOfInterval({ start, end });
  }, [currentMonth]);

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const isDateBlocked = (date: Date) => {
    const dayOfMonth = date.getDate();
    return blockedDates.includes(dayOfMonth);
  };

  const isDateSelectable = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date >= today && !isDateBlocked(date) && date.getDay() !== 0;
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
          Seleccioná Fecha y Horario
        </h3>
        <p className="text-sm text-muted-foreground">
          Elegí el día y horario de tu preferencia
        </p>
      </motion.div>

      <div className="max-w-md mx-auto">
        {/* Calendar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="glass rounded-2xl p-5 mb-6"
        >
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={handlePrevMonth}
              className="p-2 rounded-xl hover:bg-secondary transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-[#1e3a5f]" />
            </button>
            <h4 className="text-lg font-semibold text-[#1e3a5f] capitalize">
              {format(currentMonth, "MMMM yyyy", { locale: es })}
            </h4>
            <button
              onClick={handleNextMonth}
              className="p-2 rounded-xl hover:bg-secondary transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-[#1e3a5f]" />
            </button>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1 mb-2">
            {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((day) => (
              <div
                key={day}
                className="text-center text-xs font-medium text-muted-foreground py-2"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1">
            {days.map((day, index) => {
              const isCurrentMonth = isSameMonth(day, currentMonth);
              const isSelected = selectedDate && isSameDay(day, selectedDate);
              const isTodayDate = isToday(day);
              const isBlocked = isDateBlocked(day);
              const isSelectable = isDateSelectable(day);
              const isSunday = day.getDay() === 0;

              return (
                <motion.button
                  key={day.toISOString()}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.01, duration: 0.2 }}
                  disabled={!isSelectable || !isCurrentMonth}
                  onClick={() => isSelectable && onDateSelect(day)}
                  className={`
                    relative aspect-square flex items-center justify-center rounded-xl text-sm font-medium
                    transition-all duration-200
                    ${
                      !isCurrentMonth || !isSelectable
                        ? "text-muted-foreground/30 cursor-not-allowed"
                        : isBlocked || isSunday
                        ? "text-muted-foreground/50 line-through"
                        : isSelected
                        ? "bg-gradient-to-br from-[#1e3a5f] to-[#4fc3f7] text-white shadow-lg"
                        : isTodayDate
                        ? "bg-[#4fc3f7]/20 text-[#1e3a5f] font-bold ring-2 ring-[#4fc3f7]"
                        : "hover:bg-secondary text-foreground"
                    }
                  `}
                >
                  {day.getDate()}
                  {isSelected && (
                    <motion.div
                      layoutId="selectedDate"
                      className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#1e3a5f] to-[#4fc3f7] -z-10"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>
        </motion.div>

        {/* Time Slots */}
        {selectedDate && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="glass rounded-2xl p-5"
          >
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-5 h-5 text-[#4fc3f7]" />
              <h4 className="text-base font-semibold text-[#1e3a5f]">
                Horarios disponibles
              </h4>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {timeSlots.map((time) => {
                const isBlocked = blockedTimes.includes(time);
                const isSelected = selectedTime === time;

                return (
                  <motion.button
                    key={time}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    disabled={isBlocked}
                    onClick={() => !isBlocked && onTimeSelect(time)}
                    className={`
                      relative py-3 px-2 rounded-xl text-sm font-medium transition-all duration-200
                      ${
                        isBlocked
                          ? "bg-muted text-muted-foreground/50 line-through cursor-not-allowed"
                          : isSelected
                          ? "bg-gradient-to-br from-[#1e3a5f] to-[#4fc3f7] text-white shadow-lg"
                          : "bg-secondary hover:bg-[#4fc3f7]/20 text-foreground"
                      }
                    `}
                  >
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-green-500 flex items-center justify-center"
                      >
                        <Check className="w-3 h-3 text-white" />
                      </motion.div>
                    )}
                    {time}
                  </motion.button>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 mt-4 pt-4 border-t border-border/50 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded bg-gradient-to-br from-[#1e3a5f] to-[#4fc3f7]" />
                <span>Seleccionado</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded bg-secondary" />
                <span>Disponible</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded bg-muted line-through" />
                <span>Ocupado</span>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
