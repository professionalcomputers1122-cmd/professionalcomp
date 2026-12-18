"use client";

import React, { useEffect, useRef, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight } from "lucide-react";

interface CalendarDatePickerProps {
  value: string; // YYYY-MM-DD or ""
  onChange: (dateStr: string) => void;
  placeholder?: string;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const SHORT_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function formatDisplayDate(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return `${String(d).padStart(2, "0")} ${SHORT_MONTHS[m - 1]} ${y}`;
}

export default function CalendarDatePicker({
  value,
  onChange,
  placeholder = "Select date",
}: CalendarDatePickerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayISO = toISODate(today);

  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  useEffect(() => {
    if (value) {
      const [y, m] = value.split("-").map(Number);
      if (y && m) {
        setViewYear(y);
        setViewMonth(m - 1);
      }
    }
  }, [value]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const selectDate = (iso: string) => {
    onChange(iso);
    setOpen(false);
  };

  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const tomorrowISO = toISODate(tomorrow);

  return (
    <div ref={containerRef} className="relative">
      {/* Hidden input for native required form validation */}
      <input
        type="text"
        value={value}
        onChange={() => {}}
        required
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
      />

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full pl-10 pr-3 py-2.5 rounded-xl border text-sm text-left flex items-center justify-between bg-white transition cursor-pointer ${
          open
            ? "border-[#0b63e5] ring-2 ring-blue-100"
            : "border-[#d6e2f5] hover:border-[#0b63e5]"
        }`}
      >
        <Calendar className="w-4 h-4 text-[#0b63e5] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <span className={value ? "text-[#0f1e3a] font-medium" : "text-slate-400"}>
          {value ? formatDisplayDate(value) : placeholder}
        </span>
        <span className="w-7 h-7 rounded-lg bg-[#eef4ff] text-[#0b63e5] flex items-center justify-center shrink-0">
          <Calendar className="w-3.5 h-3.5" />
        </span>
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-2 z-40 w-72 bg-white rounded-2xl border border-[#dce6f7] shadow-2xl p-4">
          {/* Month / Year Header */}
          <div className="flex items-center justify-between mb-3">
            <button
              type="button"
              onClick={prevMonth}
              aria-label="Previous month"
              className="w-8 h-8 rounded-lg hover:bg-[#eef4ff] text-[#1d2d4a] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="text-sm font-extrabold text-[#0f1e3a]">
              {MONTHS[viewMonth]} {viewYear}
            </div>
            <button
              type="button"
              onClick={nextMonth}
              aria-label="Next month"
              className="w-8 h-8 rounded-lg hover:bg-[#eef4ff] text-[#1d2d4a] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekday Labels */}
          <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="text-[11px] font-bold text-[#4b5e7c] py-1"
              >
                {day}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-1 text-center">
            {Array.from({ length: firstDayOfMonth }).map((_, idx) => (
              <div key={`empty-${idx}`} />
            ))}
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const dayNum = idx + 1;
              const cellDate = new Date(viewYear, viewMonth, dayNum);
              const cellISO = toISODate(cellDate);
              const isPast = cellDate < today;
              const isSelected = value === cellISO;
              const isToday = cellISO === todayISO;

              return (
                <button
                  key={cellISO}
                  type="button"
                  disabled={isPast}
                  onClick={() => selectDate(cellISO)}
                  className={`h-8 w-8 mx-auto rounded-full text-xs font-bold flex items-center justify-center transition ${
                    isPast
                      ? "text-slate-300 cursor-not-allowed"
                      : isSelected
                      ? "bg-[#0b63e5] text-white shadow-sm cursor-pointer"
                      : isToday
                      ? "bg-[#eef4ff] text-[#0b63e5] ring-1 ring-[#0b63e5] cursor-pointer"
                      : "text-[#1d2d4a] hover:bg-[#eef4ff] hover:text-[#0b63e5] cursor-pointer"
                  }`}
                >
                  {dayNum}
                </button>
              );
            })}
          </div>

          {/* Quick Shortcuts */}
          <div className="mt-3 pt-3 border-t border-[#eef3fb] flex items-center justify-between text-xs font-bold">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => selectDate(todayISO)}
                className="px-2.5 py-1 rounded-lg bg-[#eef4ff] hover:bg-[#dce9ff] text-[#0b63e5] cursor-pointer"
              >
                Today
              </button>
              <button
                type="button"
                onClick={() => selectDate(tomorrowISO)}
                className="px-2.5 py-1 rounded-lg bg-[#eef4ff] hover:bg-[#dce9ff] text-[#0b63e5] cursor-pointer"
              >
                Tomorrow
              </button>
            </div>
            {value && (
              <button
                type="button"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
                className="text-slate-400 hover:text-red-500 cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
