import { useState, type FormEvent } from 'react';
import { Clock, CheckCircle2, AlertCircle, Pencil, RotateCcw } from 'lucide-react';
import { DEALERSHIP, type WorkingHoursState } from '../data/dealership';

interface WorkingHoursControlProps {
  hours: WorkingHoursState;
  onUpdate: (next: WorkingHoursState) => void;
  onReset: () => void;
  variant?: 'light' | 'dark';
}

export function WorkingHoursControl({
  hours,
  onUpdate,
  onReset,
  variant = 'light',
}: WorkingHoursControlProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [scheduleInput, setScheduleInput] = useState(hours.schedule);
  const [sundayInput, setSundayInput] = useState(hours.sundayNote);
  const [confirmedInput, setConfirmedInput] = useState(hours.isConfirmed);

  const isDark = variant === 'dark';

  const handleOpenEdit = () => {
    setScheduleInput(hours.schedule);
    setSundayInput(hours.sundayNote);
    setConfirmedInput(hours.isConfirmed);
    setIsEditing(true);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedSchedule = scheduleInput.trim() || DEALERSHIP.defaultWorkingHours.schedule;
    const cleanedSunday = sundayInput.trim() || DEALERSHIP.defaultWorkingHours.sundayNote;

    onUpdate({
      schedule: cleanedSchedule,
      sundayNote: cleanedSunday,
      isConfirmed: confirmedInput,
      lastUpdatedNote: confirmedInput
        ? 'Confirmed directly on this session'
        : 'Edited locally — pending dealership confirmation',
    });
    setIsEditing(false);
  };

  const handleReset = () => {
    onReset();
    setIsEditing(false);
  };

  return (
    <div
      className={`border p-5 sm:p-6 ${
        isDark
          ? 'bg-[#141414] border-white/15 text-white'
          : 'bg-white border-neutral-200 text-[#0A0A0A]'
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#8C6A28]">
            <Clock className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
            <span>Working Hours</span>
          </div>
          <p className="text-base sm:text-lg font-semibold tracking-tight">{hours.schedule}</p>
          <p className={`text-xs ${isDark ? 'text-white/65' : 'text-neutral-600'}`}>
            {hours.sundayNote}
          </p>
        </div>

        <button
          type="button"
          onClick={() => (isEditing ? setIsEditing(false) : handleOpenEdit())}
          className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            isDark
              ? 'border-white/20 text-white hover:border-[#C5A059] hover:text-[#D4AF67]'
              : 'border-neutral-300 text-[#0A0A0A] hover:border-[#0A0A0A]'
          }`}
        >
          <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isEditing ? 'Cancel Edit' : 'Edit / Confirm Hours'}</span>
        </button>
      </div>

      {/* Explicit status indicator paired with icon and text (no color-only signaling) */}
      <div
        className={`mt-4 pt-3.5 border-t flex items-center justify-between gap-3 text-xs ${
          isDark ? 'border-white/10' : 'border-neutral-200'
        }`}
      >
        <div className="flex items-center gap-2">
          {hours.isConfirmed ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
          )}
          <span className={isDark ? 'text-white/80' : 'text-neutral-700'}>
            {hours.isConfirmed
              ? 'Confirmed dealership schedule'
              : 'Directory-listed schedule (editable for confirmation)'}
          </span>
        </div>
      </div>

      {isEditing && (
        <form
          onSubmit={handleSubmit}
          className={`mt-5 pt-5 border-t space-y-4 ${
            isDark ? 'border-white/10' : 'border-neutral-200'
          }`}
        >
          <div>
            <label
              htmlFor="working-hours-schedule"
              className={`block text-xs font-medium mb-1.5 ${
                isDark ? 'text-white/80' : 'text-neutral-700'
              }`}
            >
              Opening Days & Hours
            </label>
            <input
              id="working-hours-schedule"
              type="text"
              value={scheduleInput}
              onChange={(e) => setScheduleInput(e.target.value)}
              placeholder="e.g. Monday to Saturday, 8:00 AM – 6:00 PM"
              className={`w-full px-3 py-2.5 text-sm border focus:outline-none focus:border-[#C5A059] ${
                isDark
                  ? 'bg-[#0A0A0A] border-white/20 text-white'
                  : 'bg-[#FAFAFA] border-neutral-300 text-[#0A0A0A]'
              }`}
            />
          </div>

          <div>
            <label
              htmlFor="working-hours-sunday"
              className={`block text-xs font-medium mb-1.5 ${
                isDark ? 'text-white/80' : 'text-neutral-700'
              }`}
            >
              Sunday / Holiday Note
            </label>
            <input
              id="working-hours-sunday"
              type="text"
              value={sundayInput}
              onChange={(e) => setSundayInput(e.target.value)}
              placeholder="e.g. Closed on Sundays or By Appointment"
              className={`w-full px-3 py-2.5 text-sm border focus:outline-none focus:border-[#C5A059] ${
                isDark
                  ? 'bg-[#0A0A0A] border-white/20 text-white'
                  : 'bg-[#FAFAFA] border-neutral-300 text-[#0A0A0A]'
              }`}
            />
          </div>

          <label className="flex items-center gap-2.5 text-xs cursor-pointer select-none">
            <input
              type="checkbox"
              checked={confirmedInput}
              onChange={(e) => setConfirmedInput(e.target.checked)}
              className="w-4 h-4 accent-[#C5A059]"
            />
            <span className={isDark ? 'text-white/85' : 'text-neutral-800'}>
              Mark these working hours as confirmed by Ashmaz Autos Limited
            </span>
          </label>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={handleReset}
              className={`inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer ${
                isDark
                  ? 'text-white/60 hover:text-white'
                  : 'text-neutral-500 hover:text-[#0A0A0A]'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restore directory default</span>
            </button>

            <button
              type="submit"
              className="px-4 py-2 text-xs font-semibold bg-[#C5A059] text-[#0A0A0A] hover:bg-[#D4AF67] transition-colors cursor-pointer"
            >
              Save Hours
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
