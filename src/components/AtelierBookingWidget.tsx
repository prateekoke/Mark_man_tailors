import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Copy,
  ImagePlus,
  Loader2,
  PhoneCall,
  Scissors,
  Sparkles,
  Store,
  Video,
} from 'lucide-react';
import { SHOP_INFO } from '../data/atelierData';
import { trackEvent } from '../utils/analytics';
import { MagneticWrap } from './ui/LuxuryPrimitives';

export type BookingMode = 'booking' | 'call' | 'custom' | 'swatches';

interface AtelierBookingWidgetProps {
  mode: BookingMode;
  onModeChange: (mode: BookingMode) => void;
  prefillNote?: string;
  calendarVersion?: number;
  onBookingConfirmed?: () => void;
}

const WEBHOOK_URL = (import.meta.env.VITE_ATELIER_WEBHOOK_URL || '').trim();

interface CalendarMonth {
  name: string;
  year: number;
  month: number;
  days: number;
  startOffset: number;
}

const TIME_SLOTS = ['11:00 AM', '12:30 PM', '02:30 PM', '04:30 PM', '06:30 PM', '07:30 PM'];

function parseSlotMinutes(timeLabel: string): number {
  const match = timeLabel.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 0;
  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const ampm = match[3].toUpperCase();
  if (ampm === 'PM' && hour !== 12) hour += 12;
  if (ampm === 'AM' && hour === 12) hour = 0;
  return hour * 60 + minute;
}

function getNowInIst(): { year: number; month: number; day: number; minutesOfDay: number } {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const getNum = (type: string) =>
    parseInt(parts.find((p) => p.type === type)?.value || '0', 10);
  return {
    year: getNum('year'),
    month: getNum('month'),
    day: getNum('day'),
    minutesOfDay: (getNum('hour') % 24) * 60 + getNum('minute'),
  };
}

function getUpcomingMonths(startYear: number, startMonth: number, count = 4): CalendarMonth[] {
  const result: CalendarMonth[] = [];
  for (let i = 0; i < count; i++) {
    const d = new Date(Date.UTC(startYear, startMonth - 1 + i, 1));
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth() + 1;
    const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const startOffset = (d.getUTCDay() + 6) % 7; // Mon=0 .. Sun=6
    const name = new Intl.DateTimeFormat('en-US', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(d);
    result.push({ name, year: y, month: m, days, startOffset });
  }
  return result;
}

const OCCASION_OPTIONS = [
  'Wedding / Sherwani',
  'Bespoke Suit / Blazer',
  'Bandhgala / Indo-Western',
  'Daily Shirt & Trouser',
  'Farewell / Party',
  'Festive Kurta & Nehru',
];

const CLOTH_PREFS = [
  'Need Mahesh Gupta’s Advice',
  'Biella Super 150s Wool',
  'Huddersfield Worsted',
  'County Down Irish Linen',
  'Como Silk Velvet / Silk',
  'Banarasi Handloom Silk',
];

function toIsoDate(year: number, month: number, day: number): string {
  const mm = String(month).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

function buildClientCalendarUrl(
  isoDate: string,
  timeLabel: string,
  title: string,
  details: string,
  location: string
): string {
  const match = timeLabel.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 'https://calendar.google.com';
  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const ampm = match[3].toUpperCase();
  if (ampm === 'PM' && hour !== 12) hour += 12;
  if (ampm === 'AM' && hour === 12) hour = 0;

  const ymd = isoDate.replace(/-/g, '');
  const pad = (n: number) => String(n).padStart(2, '0');
  const startStr = `${ymd}T${pad(hour)}${pad(minute)}00`;
  const endStr = `${ymd}T${pad((hour + 1) % 24)}${pad(minute)}00`;

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${startStr}/${endStr}`,
    ctz: 'Asia/Kolkata',
    details,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function compressReferenceImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image'));
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        const maxDim = 1100;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

function safeHttpsUrl(rawUrl?: string): string {
  if (!rawUrl) return '';
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' ? parsed.href : '';
  } catch {
    return '';
  }
}

export const AtelierBookingWidget: React.FC<AtelierBookingWidgetProps> = ({
  mode,
  onModeChange,
  prefillNote = '',
  calendarVersion = 0,
  onBookingConfirmed,
}) => {
  const [nowIst] = useState(() => getNowInIst());
  const [months] = useState(() => getUpcomingMonths(nowIst.year, nowIst.month, 4));

  const hasOpenSlotToday = TIME_SLOTS.some(
    (s) => parseSlotMinutes(s) > nowIst.minutesOfDay + 30
  );
  const rollsToNextMonth = !hasOpenSlotToday && nowIst.day >= months[0].days;

  const [visitType, setVisitType] = useState<'studio' | 'design' | 'video'>('studio');
  const [monthIdx, setMonthIdx] = useState(() => (rollsToNextMonth ? 1 : 0));
  const [selectedDay, setSelectedDay] = useState<number>(() => {
    if (hasOpenSlotToday) return nowIst.day;
    return rollsToNextMonth ? 1 : nowIst.day + 1;
  });
  const [selectedTime, setSelectedTime] = useState<string>('04:30 PM');

  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [clientStatus, setClientStatus] = useState<'New client' | 'Returning client'>('New client');
  const [occasion, setOccasion] = useState(OCCASION_OPTIONS[0]);
  const [clothPref, setClothPref] = useState(CLOTH_PREFS[0]);
  const [callWindow, setCallWindow] = useState('Afternoon (1:00 PM – 4:00 PM)');
  const [customNotes, setCustomNotes] = useState(prefillNote);
  const [referencePreview, setReferencePreview] = useState<string | null>(null);
  const [referenceName, setReferenceName] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedInfo, setSubmittedInfo] = useState<{
    refId: string;
    calendarStatus?: string;
    driveFileUrl?: string;
    meetLink?: string;
    clientInvited?: boolean;
    syncedLive: boolean;
  } | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const fullNameInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (prefillNote) {
      setCustomNotes(prefillNote);
    }
  }, [prefillNote]);

  const activeMonth = months[monthIdx];
  const todayIso = toIsoDate(nowIst.year, nowIst.month, nowIst.day);
  const selectedIsoDate = toIsoDate(activeMonth.year, activeMonth.month, selectedDay);

  const isSlotPassed = useCallback(
    (slot: string) =>
      selectedIsoDate === todayIso && parseSlotMinutes(slot) <= nowIst.minutesOfDay + 30,
    [selectedIsoDate, todayIso, nowIst.minutesOfDay]
  );

  const fetchBookedSlots = useCallback(
    async (isoDate: string, signal?: AbortSignal) => {
      if (!WEBHOOK_URL) {
        setBookedSlots([]);
        setSelectedTime((curr) => {
          const isToday = isoDate === todayIso;
          const validCurr =
            curr && (!isToday || parseSlotMinutes(curr) > nowIst.minutesOfDay + 30);
          if (validCurr) return curr;
          return (
            TIME_SLOTS.find(
              (s) => !isToday || parseSlotMinutes(s) > nowIst.minutesOfDay + 30
            ) || ''
          );
        });
        return;
      }
      setLoadingSlots(true);
      try {
        const res = await fetch(`${WEBHOOK_URL}?date=${encodeURIComponent(isoDate)}`, {
          method: 'GET',
          signal,
        });
        const json = await res.json();
        if (json && json.ok && Array.isArray(json.bookedSlots)) {
          const busy: string[] = json.bookedSlots;
          setBookedSlots(busy);
          const isToday = isoDate === todayIso;
          setSelectedTime((curr) => {
            const currOpen =
              curr &&
              !busy.includes(curr) &&
              (!isToday || parseSlotMinutes(curr) > nowIst.minutesOfDay + 30);
            if (currOpen) return curr;
            return (
              TIME_SLOTS.find(
                (s) =>
                  !busy.includes(s) &&
                  (!isToday || parseSlotMinutes(s) > nowIst.minutesOfDay + 30)
              ) || ''
            );
          });
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setBookedSlots([]);
        }
      } finally {
        setLoadingSlots(false);
      }
    },
    [todayIso, nowIst.minutesOfDay]
  );

  useEffect(() => {
    if (mode !== 'booking') return;
    const controller = new AbortController();
    fetchBookedSlots(selectedIsoDate, controller.signal);
    return () => controller.abort();
  }, [mode, selectedIsoDate, calendarVersion, fetchBookedSlots]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setErrorMsg('Please upload a JPG, PNG, or WebP reference image.');
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setErrorMsg('Reference image must be under 8 MB.');
      return;
    }
    setErrorMsg('');
    setReferenceName(file.name);
    try {
      const compressed = await compressReferenceImage(file);
      setReferencePreview(compressed);
    } catch {
      setErrorMsg('Could not read the selected image file.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const phoneDigits = trimmedPhone.replace(/\D/g, '');
    if (!trimmedName || !trimmedPhone) {
      setErrorMsg('Please enter your full name and phone / WhatsApp number.');
      return;
    }
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      setErrorMsg('Please enter a valid phone / WhatsApp number (7–15 digits).');
      return;
    }
    if (mode === 'booking' && visitType === 'video' && !email.trim()) {
      setErrorMsg('Please enter your email so we can send your Video Consultation calendar invite.');
      return;
    }
    if (mode === 'booking' && !selectedTime) {
      setErrorMsg('All slots for this date are reserved. Please select another day.');
      return;
    }

    setErrorMsg('');
    const refId = `MMT-${Math.floor(1000 + Math.random() * 9000)}`;
    const visitTypeLabel =
      visitType === 'studio'
        ? 'In-Atelier Fitting'
        : visitType === 'design'
        ? 'Design Consultation'
        : 'Video Consultation';

    if (!WEBHOOK_URL) {
      trackEvent('booking_request_submitted', {
        mode,
        occasion,
        visit_type: mode === 'booking' ? visitType : undefined,
        synced_live: false,
      });
      setSubmittedInfo({ refId, syncedLive: false });
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        refId,
        mode,
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        clientStatus,
        date: selectedIsoDate,
        time: selectedTime,
        visitType,
        visitTypeLabel,
        callWindow,
        occasion,
        clothPref,
        notes: customNotes.trim(),
        referenceImageName: referenceName,
        referenceImageBase64: referencePreview || '',
      };

      // Use text/plain to stay a simple CORS request (Google Apps Script does not handle OPTIONS preflight)
      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!json.ok) {
        if (json.code === 'SLOT_TAKEN' && Array.isArray(json.bookedSlots)) {
          setBookedSlots(json.bookedSlots);
          const nextOpen = TIME_SLOTS.find((s) => !json.bookedSlots.includes(s)) || '';
          setSelectedTime(nextOpen);
        }
        setErrorMsg(json.error || 'Could not confirm your request. Please try again.');
        return;
      }

      if (mode === 'booking') {
        setBookedSlots((prev) => Array.from(new Set([...prev, selectedTime])));
        onBookingConfirmed?.();
      }

      trackEvent('booking_request_submitted', {
        mode,
        occasion,
        visit_type: mode === 'booking' ? visitType : undefined,
        synced_live: true,
      });

      setSubmittedInfo({
        refId: json.refId || refId,
        calendarStatus: json.calendarStatus,
        driveFileUrl: json.driveFileUrl,
        meetLink: json.meetLink,
        clientInvited: json.clientInvited,
        syncedLive: true,
      });
    } catch {
      setErrorMsg('Network issue reaching the booking calendar. Please try again in a moment.');
    } finally {
      setSubmitting(false);
    }
  };

  const buildSummaryText = () => {
    const modeLabel =
      mode === 'booking'
        ? 'Fitting Appointment'
        : mode === 'call'
        ? 'Master Cutter Callback'
        : mode === 'custom'
        ? 'Custom Stitch Design Brief'
        : 'Imported Cloth Swatch Advisory';
    return [
      `Mark Man Tailors — ${modeLabel} (${submittedInfo?.refId || ''})`,
      `Client: ${fullName} (${clientStatus})`,
      `Phone/WhatsApp: ${phone}`,
      mode === 'booking'
        ? `Slot: ${selectedDay} ${activeMonth.name} at ${selectedTime} (${visitType})`
        : mode === 'call'
        ? `Preferred Call Window: ${callWindow}`
        : `Occasion: ${occasion} · Cloth: ${clothPref}`,
      customNotes ? `Brief: ${customNotes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const copyConfirmation = () => {
    navigator.clipboard?.writeText(buildSummaryText());
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  if (submittedInfo) {
    return (
      <div className="rounded-[1.6rem] bg-[#FAF8F3] border border-[#9B7843]/40 p-6 sm:p-8 text-center">
        <div className="mx-auto w-12 h-12 rounded-full bg-[#F3EFE6] border border-[#9B7843]/40 flex items-center justify-center text-[#9B7843] mb-4">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9B7843]">
          {submittedInfo.syncedLive ? 'Confirmed & Synced' : 'Request Recorded'} · Ref{' '}
          {submittedInfo.refId}
        </p>
        <h3 className="mt-2 font-serif-editorial text-[2rem] font-medium text-[#1A1714]">
          Thank you, {fullName}.
        </h3>
        <p className="mt-2 font-sans-ui text-[14px] leading-relaxed text-[#575048] max-w-[440px] mx-auto">
          {submittedInfo.syncedLive ? (
            <>
              Your request has been logged for Master Cutter{' '}
              <strong className="text-[#1A1714]">{SHOP_INFO.owner}</strong>
              {mode === 'booking'
                ? submittedInfo.clientInvited
                  ? ` and a Google Calendar invite has been sent to ${email}.`
                  : ' and locked on the atelier Google Calendar.'
                : '.'}
            </>
          ) : (
            <>
              Your request summary is ready for Master Cutter{' '}
              <strong className="text-[#1A1714]">{SHOP_INFO.owner}</strong> at {SHOP_INFO.name},
              Gumti No. 5, Kanpur.
            </>
          )}
        </p>

        <div className="mt-6 rounded-2xl bg-[#F3EFE6] border border-[#1A1714]/10 p-4 text-left font-sans-ui text-[12.5px] text-[#1A1714] space-y-1.5 max-w-[460px] mx-auto">
          <p>
            <span className="text-[#7B7368]">Type:</span>{' '}
            {mode === 'booking'
              ? `${
                  visitType === 'studio'
                    ? 'In-Atelier Fitting'
                    : visitType === 'design'
                    ? 'Design Consultation'
                    : 'Video Consultation'
                } · ${selectedDay} ${activeMonth.name}, ${selectedTime}`
              : mode === 'call'
              ? `Callback · ${callWindow}`
              : `${occasion} · ${clothPref}`}
          </p>
          <p>
            <span className="text-[#7B7368]">Phone / WhatsApp:</span> {phone}
          </p>
          {safeHttpsUrl(submittedInfo.meetLink) && (
            <p>
              <span className="text-[#7B7368]">Google Meet:</span>{' '}
              <a
                href={safeHttpsUrl(submittedInfo.meetLink)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9B7843] underline font-semibold"
              >
                Join Video Consultation
              </a>
            </p>
          )}
          {safeHttpsUrl(submittedInfo.driveFileUrl) && (
            <p>
              <span className="text-[#7B7368]">Design Reference:</span>{' '}
              <a
                href={safeHttpsUrl(submittedInfo.driveFileUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9B7843] underline"
              >
                Saved to Atelier Drive
              </a>
            </p>
          )}
          {customNotes && (
            <p className="text-[#575048] pt-1 border-t border-[#1A1714]/10">{customNotes}</p>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {mode === 'booking' && selectedTime && (
            <a
              href={buildClientCalendarUrl(
                selectedIsoDate,
                selectedTime,
                `Mark Man Tailors — ${
                  visitType === 'studio'
                    ? 'In-Atelier Fitting'
                    : visitType === 'design'
                    ? 'Design Consultation'
                    : 'Video Consultation'
                }`,
                `Ref: ${submittedInfo.refId}\nMaster Cutter: ${SHOP_INFO.owner}\n${
                  safeHttpsUrl(submittedInfo.meetLink)
                    ? `Meet Link: ${safeHttpsUrl(submittedInfo.meetLink)}\n`
                    : ''
                }${customNotes ? `Notes: ${customNotes}` : ''}`,
                visitType === 'video'
                  ? safeHttpsUrl(submittedInfo.meetLink) || 'Video Consultation (Mark Man Tailors)'
                  : SHOP_INFO.fullAddress
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#9B7843] px-5 py-2.5 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF8F3] hover:bg-[#1A1714] transition-colors"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Add to My Calendar</span>
            </a>
          )}
          <button
            type="button"
            onClick={copyConfirmation}
            className="inline-flex items-center gap-2 rounded-full bg-[#1A1714] px-5 py-2.5 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
            <span>{copiedSummary ? 'Copied Summary' : 'Copy Atelier Summary'}</span>
          </button>
          <a
            href={SHOP_INFO.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#1A1714]/20 bg-[#FAF8F3] px-5 py-2.5 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1A1714] hover:border-[#9B7843] transition-colors"
          >
            Open Kanpur Map
          </a>
          <button
            type="button"
            onClick={() => setSubmittedInfo(null)}
            className="font-sans-ui text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7B7368] hover:text-[#1A1714] px-3 py-2 cursor-pointer"
          >
            New Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Mode Switcher Tabs + Live Sync Status Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'booking', label: 'Book a Fitting' },
              { id: 'call', label: 'Book a Call' },
              { id: 'custom', label: 'Custom Stitch Brief' },
              { id: 'swatches', label: 'Swatch Advisory' },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onModeChange(tab.id)}
                className={`rounded-full px-4 py-2 font-sans-ui text-[11px] font-semibold uppercase tracking-[0.13em] border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1A1714] text-[#FAF8F3] border-[#1A1714] shadow-xs'
                    : 'bg-[#F3EFE6] text-[#575048] border-[#1A1714]/10 hover:border-[#9B7843] hover:text-[#1A1714]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {WEBHOOK_URL && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3EFE6] border border-[#9B7843]/30 px-3 py-1 font-sans-ui text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#9B7843]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9B7843] animate-pulse" />
            Live Calendar Sync
          </span>
        )}
      </div>

      {/* Mode 1: Fitting Appointment */}
      {mode === 'booking' && (
        <>
          {/* Origin UI 3-Step Visual Progress Rail (all 3 pills styled cleanly; checks mark completed inputs) */}
          <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#F3EFE6]/75 border border-[#1A1714]/10 p-2 font-sans-ui text-[10px] font-semibold uppercase tracking-[0.12em]">
            <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FAF8F3] border border-[#9B7843]/40 py-1.5 px-2 text-[#1A1714] shadow-2xs">
              <Check className="w-3 h-3 text-[#9B7843] shrink-0" />
              <span>1. Date &amp; Mode</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FAF8F3] border border-[#9B7843]/40 py-1.5 px-2 text-[#1A1714] shadow-2xs">
              {selectedTime ? (
                <Check className="w-3 h-3 text-[#9B7843] shrink-0" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-[#9B7843]" />
              )}
              <span>2. Time Slot</span>
            </div>
            <button
              type="button"
              onClick={() => fullNameInputRef.current?.focus()}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-[#FAF8F3] border border-[#9B7843]/40 py-1.5 px-2 text-[#1A1714] uppercase tracking-[0.12em] shadow-2xs hover:border-[#9B7843] transition-colors cursor-pointer"
            >
              {fullName.trim() && phone.trim() ? (
                <Check className="w-3 h-3 text-[#9B7843] shrink-0" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-[#9B7843] animate-pulse" />
              )}
              <span>3. Details</span>
            </button>
          </div>

          <div>
            <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7B7368] mb-2.5">
              1 · Appointment Type
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                {
                  id: 'studio' as const,
                  title: 'In-Atelier Fitting',
                  meta: '60 min · Gumti No. 5',
                  icon: <Store className="w-4 h-4" />,
                },
                {
                  id: 'design' as const,
                  title: 'Design Consultation',
                  meta: '30 min · Cloth & Cut',
                  icon: <Scissors className="w-4 h-4" />,
                },
                {
                  id: 'video' as const,
                  title: 'Video Consultation',
                  meta: '20 min · Outstation',
                  icon: <Video className="w-4 h-4" />,
                },
              ].map((opt) => {
                const selected = visitType === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setVisitType(opt.id)}
                    className={`text-left rounded-2xl p-3.5 border transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#1A1714] text-[#FAF8F3] border-[#1A1714]'
                        : 'bg-[#F3EFE6]/70 text-[#1A1714] border-[#1A1714]/10 hover:border-[#9B7843]'
                    }`}
                  >
                    <div className={`mb-2 ${selected ? 'text-[#C4A26B]' : 'text-[#9B7843]'}`}>
                      {opt.icon}
                    </div>
                    <p className="font-sans-ui text-[12px] font-semibold">{opt.title}</p>
                    <p
                      className={`font-sans-ui text-[10.5px] mt-0.5 ${
                        selected ? 'text-[#FAF8F3]/75' : 'text-[#7B7368]'
                      }`}
                    >
                      {opt.meta}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7B7368] mb-2.5">
              2 · Choose a Date & Live Open Time Slot
            </p>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 rounded-2xl bg-[#F3EFE6]/75 border border-[#1A1714]/10 p-4">
              {/* Calendar */}
              <div className="md:col-span-7">
                <div className="flex items-center justify-between mb-3">
                  <button
                    type="button"
                    onClick={() => {
                      const next = Math.max(0, monthIdx - 1);
                      setMonthIdx(next);
                      const minValidDay = hasOpenSlotToday ? nowIst.day : nowIst.day + 1;
                      if (next === 0 && selectedDay < minValidDay) {
                        setSelectedDay(Math.min(months[0].days, minValidDay));
                      }
                    }}
                    disabled={monthIdx === 0}
                    aria-label="Previous month"
                    className="w-7 h-7 rounded-full border border-[#1A1714]/15 flex items-center justify-center disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="font-serif-editorial text-[1.15rem] font-medium text-[#1A1714]">
                    {activeMonth.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const next = Math.min(months.length - 1, monthIdx + 1);
                      setMonthIdx(next);
                      if (selectedDay > months[next].days) {
                        setSelectedDay(months[next].days);
                      }
                    }}
                    disabled={monthIdx === months.length - 1}
                    aria-label="Next month"
                    className="w-7 h-7 rounded-full border border-[#1A1714]/15 flex items-center justify-center disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
                  {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].map((d) => (
                    <span
                      key={d}
                      className="font-sans-ui text-[9px] font-semibold tracking-[0.1em] text-[#7B7368]"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1 text-center">
                  {Array.from({ length: activeMonth.startOffset }).map((_, i) => (
                    <span key={`empty-${i}`} />
                  ))}
                  {Array.from({ length: activeMonth.days }).map((_, idx) => {
                    const day = idx + 1;
                    const isPast =
                      monthIdx === 0 &&
                      (day < nowIst.day || (day === nowIst.day && !hasOpenSlotToday));
                    const isSunday = (idx + activeMonth.startOffset) % 7 === 6;
                    const selected = selectedDay === day;
                    return (
                      <button
                        key={day}
                        type="button"
                        disabled={isPast}
                        title={isSunday ? 'Sunday · By Prior Appointment' : undefined}
                        onClick={() => setSelectedDay(day)}
                        className={`relative h-8 rounded-lg font-sans-ui text-[12px] font-medium transition-colors cursor-pointer ${
                          isPast
                            ? 'text-[#7B7368]/35 cursor-not-allowed'
                            : selected
                            ? 'bg-[#1A1714] text-[#FAF8F3] font-semibold'
                            : isSunday
                            ? 'text-[#9B7843] hover:bg-[#FAF8F3]'
                            : 'text-[#1A1714] hover:bg-[#FAF8F3]'
                        }`}
                      >
                        {day}
                        {isSunday && !isPast && !selected && (
                          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#9B7843]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slots */}
              <div className="md:col-span-5 md:border-l md:border-[#1A1714]/10 md:pl-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <p className="font-sans-ui text-[11px] font-semibold text-[#1A1714]">
                    {selectedDay} {activeMonth.name.split(' ')[0]} · IST
                  </p>
                  {loadingSlots && (
                    <Loader2 className="w-3.5 h-3.5 text-[#9B7843] animate-spin" />
                  )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-1 gap-1.5">
                  {TIME_SLOTS.map((slot) => {
                    const isBusy = bookedSlots.includes(slot);
                    const isPassed = isSlotPassed(slot);
                    const disabled = isBusy || isPassed || loadingSlots;
                    const active = selectedTime === slot && !isBusy && !isPassed;
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={disabled}
                        onClick={() => setSelectedTime(slot)}
                        className={`flex items-center justify-between rounded-xl px-3 py-2 text-left font-sans-ui text-[11.5px] font-semibold border transition-colors ${
                          isBusy || isPassed
                            ? 'bg-[#EAE3D5]/60 text-[#7B7368]/60 border-[#1A1714]/8 cursor-not-allowed line-through'
                            : active
                            ? 'bg-[#9B7843] text-[#FAF8F3] border-[#9B7843] cursor-pointer'
                            : 'bg-[#FAF8F3] text-[#1A1714] border-[#1A1714]/10 hover:border-[#9B7843] cursor-pointer'
                        }`}
                      >
                        <span>{slot}</span>
                        {(isBusy || isPassed) && (
                          <span className="no-underline text-[9px] uppercase tracking-[0.12em] text-[#7B7368]">
                            {isBusy ? 'Booked' : 'Passed'}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Mode 2: Book a Call */}
      {mode === 'call' && (
        <div className="rounded-2xl bg-[#F3EFE6]/75 border border-[#1A1714]/10 p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2.5 text-[#9B7843]">
            <PhoneCall className="w-4 h-4" />
            <p className="font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em]">
              Direct Callback from {SHOP_INFO.owner}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#575048] mb-1.5">
                Preferred Call Window
              </label>
              <select
                value={callWindow}
                onChange={(e) => setCallWindow(e.target.value)}
                className="w-full rounded-xl border border-[#1A1714]/15 bg-[#FAF8F3] px-3.5 py-2.5 font-sans-ui text-[13px] text-[#1A1714] focus:border-[#9B7843] focus:outline-none"
              >
                <option>Morning (10:30 AM – 1:00 PM)</option>
                <option>Afternoon (1:00 PM – 4:00 PM)</option>
                <option>Evening (4:00 PM – 8:00 PM)</option>
              </select>
            </div>
            <div>
              <label className="block font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#575048] mb-1.5">
                Garment Interest
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full rounded-xl border border-[#1A1714]/15 bg-[#FAF8F3] px-3.5 py-2.5 font-sans-ui text-[13px] text-[#1A1714] focus:border-[#9B7843] focus:outline-none"
              >
                {OCCASION_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Mode 3 & 4: Custom Stitch Design Brief / Swatch Advisory */}
      {(mode === 'custom' || mode === 'swatches') && (
        <div className="rounded-2xl bg-[#F3EFE6]/75 border border-[#1A1714]/10 p-4 sm:p-5 space-y-4">
          <div className="flex items-center gap-2 text-[#9B7843]">
            <Sparkles className="w-4 h-4" />
            <p className="font-sans-ui text-[11px] font-semibold uppercase tracking-[0.16em]">
              {mode === 'custom'
                ? 'Custom Stitch Design Query · Client Demanded Cut'
                : 'Imported Cloth Swatch Advisory'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#575048] mb-1.5">
                Occasion / Garment Type
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full rounded-xl border border-[#1A1714]/15 bg-[#FAF8F3] px-3.5 py-2.5 font-sans-ui text-[13px] text-[#1A1714] focus:border-[#9B7843] focus:outline-none"
              >
                {OCCASION_OPTIONS.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#575048] mb-1.5">
                Preferred Imported Cloth
              </label>
              <select
                value={clothPref}
                onChange={(e) => setClothPref(e.target.value)}
                className="w-full rounded-xl border border-[#1A1714]/15 bg-[#FAF8F3] px-3.5 py-2.5 font-sans-ui text-[13px] text-[#1A1714] focus:border-[#9B7843] focus:outline-none"
              >
                {CLOTH_PREFS.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          {mode === 'custom' && (
            <div>
              <label className="block font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#575048] mb-1.5">
                Attach Inspiration Photo or Sketch (Optional)
              </label>
              <label className="flex items-center justify-between gap-3 rounded-xl border border-dashed border-[#9B7843]/50 bg-[#FAF8F3] px-4 py-3 cursor-pointer hover:border-[#9B7843] transition-colors">
                <div className="flex items-center gap-3">
                  <ImagePlus className="w-4 h-4 text-[#9B7843] shrink-0" />
                  <span className="font-sans-ui text-[12.5px] text-[#575048]">
                    {referenceName
                      ? referenceName
                      : 'Upload reference look, embroidery detail, or sketch'}
                  </span>
                </div>
                <span className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9B7843] shrink-0">
                  Browse
                </span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
              {referencePreview && (
                <div className="mt-2.5 flex items-center gap-3">
                  <img
                    src={referencePreview}
                    alt="Uploaded custom design reference"
                    className="w-14 h-14 rounded-lg object-cover border border-[#1A1714]/15"
                  />
                  <span className="font-sans-ui text-[11.5px] text-[#575048]">
                    Reference attached for {SHOP_INFO.owner}’s cutting review.
                  </span>
                </div>
              )}
            </div>
          )}

          <div>
            <label className="block font-sans-ui text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#575048] mb-1.5">
              Design Notes, Event Date & Fit Preferences
            </label>
            <textarea
              rows={3}
              maxLength={1200}
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="Describe lapel width, embroidery, trouser pleat, event date, or paste a reference URL..."
              className="w-full rounded-xl border border-[#1A1714]/15 bg-[#FAF8F3] px-3.5 py-2.5 font-sans-ui text-[13px] text-[#1A1714] placeholder:text-[#7B7368]/70 focus:border-[#9B7843] focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Client Details */}
      <div>
        <p className="font-sans-ui text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7B7368] mb-2.5">
          {mode === 'booking' ? '3 · Your Details' : 'Your Contact Details'}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            ref={fullNameInputRef}
            type="text"
            required
            maxLength={100}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full name *"
            aria-label="Full name"
            className="w-full rounded-xl border border-[#1A1714]/15 bg-[#FAF8F3] px-4 py-3 font-sans-ui text-[13.5px] text-[#1A1714] placeholder:text-[#7B7368]/75 focus:border-[#9B7843] focus:outline-none"
          />
          <div className="flex w-full rounded-xl border border-[#1A1714]/15 bg-[#FAF8F3] focus-within:border-[#9B7843] overflow-hidden">
            <span
              className="inline-flex items-center px-3 font-sans-ui text-[12px] font-semibold text-[#575048] bg-[#F3EFE6] border-r border-[#1A1714]/12 select-none shrink-0"
              aria-hidden="true"
            >
              IN +91
            </span>
            <input
              type="tel"
              required
              maxLength={24}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone / WhatsApp *"
              aria-label="Phone or WhatsApp number"
              className="w-full bg-transparent px-3.5 py-3 font-sans-ui text-[13.5px] text-[#1A1714] placeholder:text-[#7B7368]/75 focus:outline-none"
            />
          </div>
          <input
            type="email"
            maxLength={160}
            required={mode === 'booking' && visitType === 'video'}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={
              mode === 'booking' && visitType === 'video'
                ? 'Email * (for calendar invite & Meet link)'
                : mode === 'booking'
                ? 'Email (for calendar invite, optional)'
                : 'Email (optional)'
            }
            aria-label="Email address"
            className="w-full rounded-xl border border-[#1A1714]/15 bg-[#FAF8F3] px-4 py-3 font-sans-ui text-[13.5px] text-[#1A1714] placeholder:text-[#7B7368]/75 focus:border-[#9B7843] focus:outline-none"
          />
          <select
            value={clientStatus}
            onChange={(e) =>
              setClientStatus(e.target.value as 'New client' | 'Returning client')
            }
            aria-label="Client status"
            className="w-full rounded-xl border border-[#1A1714]/15 bg-[#FAF8F3] px-4 py-3 font-sans-ui text-[13.5px] text-[#1A1714] focus:border-[#9B7843] focus:outline-none"
          >
            <option value="New client">New client</option>
            <option value="Returning client">Returning client (measurements on file)</option>
          </select>
        </div>

        {(mode === 'booking' || mode === 'call') && (
          <div className="mt-3">
            <textarea
              rows={2}
              maxLength={800}
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder="Occasion, garment type, or notes for Mahesh Gupta (optional)"
              aria-label="Occasion or notes"
              className="w-full rounded-xl border border-[#1A1714]/15 bg-[#FAF8F3] px-4 py-2.5 font-sans-ui text-[13px] text-[#1A1714] placeholder:text-[#7B7368]/75 focus:border-[#9B7843] focus:outline-none"
            />
          </div>
        )}
      </div>

      {errorMsg && (
        <p className="font-sans-ui text-[12px] font-medium text-[#8A2C2C]">{errorMsg}</p>
      )}

      <MagneticWrap className="w-full" strength={0.08}>
        <button
          type="submit"
          disabled={submitting}
          className="luxury-sheen w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1A1714] px-6 py-4 font-sans-ui text-[11.5px] font-semibold uppercase tracking-[0.18em] text-[#FAF8F3] hover:bg-[#9B7843] transition-colors cursor-pointer shadow-md disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Calendar className="w-4 h-4" />
          )}
          <span>
            {submitting
              ? 'Confirming with Atelier...'
              : mode === 'booking'
              ? 'Confirm Atelier Appointment'
              : mode === 'call'
              ? 'Request Master Cutter Callback'
              : mode === 'custom'
              ? 'Submit Custom Stitch Brief'
              : 'Request Swatch Recommendation'}
          </span>
        </button>
      </MagneticWrap>
    </form>
  );
};
