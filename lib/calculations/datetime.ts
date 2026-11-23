/**
 * CalcoloSmart.com - Modulo Data e Tempo
 * Età, Giorni tra date, Scadenza, Giorni Lavorativi, Ore Lavorate, Settimane
 */

/**
 * Calcola la Pasqua cattolica (e Pasquetta) per un dato anno secondo l'algoritmo di Meeus/Jones/Butcher
 */
export function getEasterSunday(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31); // 3 = marzo, 4 = aprile
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}

/**
 * Restituisce le festività nazionali ufficiali italiane per un dato anno
 */
export function getItalianHolidays(year: number): { name: string; dateStr: string }[] {
  const pad = (n: number) => String(n).padStart(2, '0');
  const easter = getEasterSunday(year);
  const easterMonday = new Date(easter);
  easterMonday.setUTCDate(easter.getUTCDate() + 1);

  const holidays = [
    { name: 'Capodanno', dateStr: `${year}-01-01` },
    { name: 'Epifania', dateStr: `${year}-01-06` },
    {
      name: 'Lunedì dell’Angelo (Pasquetta)',
      dateStr: `${easterMonday.getUTCFullYear()}-${pad(easterMonday.getUTCMonth() + 1)}-${pad(easterMonday.getUTCDate())}`,
    },
    { name: 'Festa della Liberazione', dateStr: `${year}-04-25` },
    { name: 'Festa del Lavoro', dateStr: `${year}-05-01` },
    { name: 'Festa della Repubblica', dateStr: `${year}-06-02` },
    { name: 'Ferragosto (Assunzione)', dateStr: `${year}-08-15` },
    { name: 'Tutti i Santi', dateStr: `${year}-11-01` },
    { name: 'Immacolata Concezione', dateStr: `${year}-12-08` },
    { name: 'Natale', dateStr: `${year}-12-25` },
    { name: 'Santo Stefano', dateStr: `${year}-12-26` },
  ];

  return holidays;
}

// --- 1. CALCOLO ETÀ ---
export interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  totalHours: number;
  daysUntilNextBirthday: number;
  nextBirthdayDayOfWeek: string;
  dayOfWeekBorn: string;
}

const ITALIAN_DAYS = ['Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 'Giovedì', 'Venerdì', 'Sabato'];
const ITALIAN_MONTHS = [
  'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
  'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'
];

export function calculateAge(birthDateInput: string | Date, referenceDateInput: string | Date = new Date()): AgeResult {
  const birth = new Date(birthDateInput);
  const ref = new Date(referenceDateInput);

  if (isNaN(birth.getTime()) || isNaN(ref.getTime())) {
    throw new Error('Data di nascita o data di riferimento non valida.');
  }

  if (ref < birth) {
    throw new Error('La data di riferimento non può essere anteriore alla data di nascita.');
  }

  let years = ref.getFullYear() - birth.getFullYear();
  let months = ref.getMonth() - birth.getMonth();
  let days = ref.getDate() - birth.getDate();

  if (days < 0) {
    months -= 1;
    // Giorni nel mese precedente
    const prevMonthDays = new Date(ref.getFullYear(), ref.getMonth(), 0).getDate();
    days += prevMonthDays;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const diffTimeMs = ref.getTime() - birth.getTime();
  const totalDays = Math.floor(diffTimeMs / (1000 * 60 * 60 * 24));
  const totalWeeks = Math.floor(totalDays / 7);
  const totalHours = totalDays * 24;

  // Prossimo compleanno
  const currentYearBirthday = new Date(ref.getFullYear(), birth.getMonth(), birth.getDate());
  let nextBirthday: Date;
  if (currentYearBirthday >= ref) {
    nextBirthday = currentYearBirthday;
  } else {
    nextBirthday = new Date(ref.getFullYear() + 1, birth.getMonth(), birth.getDate());
  }

  const daysUntilNext = Math.ceil((nextBirthday.getTime() - ref.getTime()) / (1000 * 60 * 60 * 24));

  return {
    years,
    months,
    days,
    totalDays,
    totalWeeks,
    totalHours,
    daysUntilNextBirthday: Math.max(0, daysUntilNext),
    nextBirthdayDayOfWeek: ITALIAN_DAYS[nextBirthday.getDay()],
    dayOfWeekBorn: ITALIAN_DAYS[birth.getDay()],
  };
}

// --- 2. GIORNI TRA DUE DATE ---
export interface DaysBetweenResult {
  totalDays: number;
  weeks: number;
  remainingDays: number;
  monthsApprox: number;
  hours: number;
  isNegative: boolean;
}

export function calculateDaysBetween(
  startDateStr: string,
  endDateStr: string,
  includeStartDate: boolean = false
): DaysBetweenResult {
  const d1 = new Date(startDateStr);
  const d2 = new Date(endDateStr);

  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) {
    throw new Error('Formato date non valido.');
  }

  const diffTime = d2.getTime() - d1.getTime();
  const isNegative = diffTime < 0;
  let totalDays = Math.round(Math.abs(diffTime) / (1000 * 60 * 60 * 24));

  if (includeStartDate) {
    totalDays += 1;
  }

  const weeks = Math.floor(totalDays / 7);
  const remainingDays = totalDays % 7;
  const monthsApprox = Number((totalDays / 30.4375).toFixed(1));

  return {
    totalDays,
    weeks,
    remainingDays,
    monthsApprox,
    hours: totalDays * 24,
    isNegative,
  };
}

// --- 3. DATA DI SCADENZA (Aggiunta giorni/settimane/mesi) ---
export interface DateAddResult {
  resultDate: Date;
  formattedItalian: string;
  dayOfWeek: string;
}

export function addTimeToDate(
  startDateStr: string,
  amount: number,
  unit: 'days' | 'weeks' | 'months' | 'years'
): DateAddResult {
  const date = new Date(startDateStr);
  if (isNaN(date.getTime())) throw new Error('Data di inizio non valida.');

  switch (unit) {
    case 'days':
      date.setDate(date.getDate() + amount);
      break;
    case 'weeks':
      date.setDate(date.getDate() + amount * 7);
      break;
    case 'months':
      date.setMonth(date.getMonth() + amount);
      break;
    case 'years':
      date.setFullYear(date.getFullYear() + amount);
      break;
  }

  const dayOfWeek = ITALIAN_DAYS[date.getDay()];
  const formattedItalian = `${dayOfWeek} ${date.getDate()} ${ITALIAN_MONTHS[date.getMonth()]} ${date.getFullYear()}`;

  return {
    resultDate: date,
    formattedItalian,
    dayOfWeek,
  };
}

// --- 4. GIORNI LAVORATIVI ---
export interface WorkingDaysResult {
  totalCalendarDays: number;
  workingDays: number;
  weekendDays: number;
  holidaysCount: number;
  holidaysEncountered: string[];
}

export function calculateWorkingDays(
  startDateStr: string,
  endDateStr: string,
  excludeHolidays: boolean = true,
  customHolidaysStr: string[] = []
): WorkingDaysResult {
  const start = new Date(startDateStr);
  const end = new Date(endDateStr);

  if (isNaN(start.getTime()) || isNaN(end.getTime())) {
    throw new Error('Date fornite non valide.');
  }

  if (end < start) {
    throw new Error('La data finale non può essere precedente alla data iniziale.');
  }

  const pad = (n: number) => String(n).padStart(2, '0');
  const holidaysMap = new Map<string, string>();

  if (excludeHolidays) {
    const startYear = start.getFullYear();
    const endYear = end.getFullYear();
    for (let y = startYear; y <= endYear; y++) {
      for (const h of getItalianHolidays(y)) {
        holidaysMap.set(h.dateStr, h.name);
      }
    }
  }

  for (const c of customHolidaysStr) {
    if (c) holidaysMap.set(c, 'Festività personalizzata');
  }

  let workingDays = 0;
  let weekendDays = 0;
  let holidaysCount = 0;
  let totalCalendarDays = 0;
  const holidaysEncountered: string[] = [];

  const cur = new Date(start);
  while (cur <= end) {
    totalCalendarDays++;
    const dayOfWeek = cur.getDay(); // 0 = dom, 6 = sab
    const dateStr = `${cur.getFullYear()}-${pad(cur.getMonth() + 1)}-${pad(cur.getDate())}`;

    if (dayOfWeek === 0 || dayOfWeek === 6) {
      weekendDays++;
    } else if (holidaysMap.has(dateStr)) {
      holidaysCount++;
      holidaysEncountered.push(`${dateStr} (${holidaysMap.get(dateStr)})`);
    } else {
      workingDays++;
    }

    cur.setDate(cur.getDate() + 1);
  }

  return {
    totalCalendarDays,
    workingDays,
    weekendDays,
    holidaysCount,
    holidaysEncountered,
  };
}

// --- 5. CALCOLO ORE LAVORATE ---
export interface HoursResult {
  totalMinutes: number;
  hours: number;
  minutes: number;
  decimalHours: number;
  estimatedEarnings?: number;
  formattedTime: string;
}

export function calculateShiftHours(
  startTimeStr: string, // "09:00"
  endTimeStr: string,   // "18:00"
  breakMinutes: number = 0,
  hourlyRate: number = 0
): HoursResult {
  const [sh, sm] = startTimeStr.split(':').map(Number);
  const [eh, em] = endTimeStr.split(':').map(Number);

  if (isNaN(sh) || isNaN(sm) || isNaN(eh) || isNaN(em)) {
    throw new Error('Formato orario non valido. Usa HH:mm.');
  }

  let startMins = sh * 60 + sm;
  let endMins = eh * 60 + em;

  // Supporto turno a cavallo della mezzanotte
  if (endMins < startMins) {
    endMins += 24 * 60;
  }

  const grossMinutes = endMins - startMins;
  const netMinutes = Math.max(0, grossMinutes - breakMinutes);

  const hours = Math.floor(netMinutes / 60);
  const minutes = netMinutes % 60;
  const decimalHours = Number((netMinutes / 60).toFixed(2));
  const estimatedEarnings = hourlyRate > 0 ? Number((decimalHours * hourlyRate).toFixed(2)) : undefined;

  return {
    totalMinutes: netMinutes,
    hours,
    minutes,
    decimalHours,
    estimatedEarnings,
    formattedTime: `${hours}h ${minutes}m`,
  };
}

// --- 6. SETTIMANE TRA DUE DATE ---
export interface WeeksBetweenResult {
  completeWeeks: number;
  remainingDays: number;
  totalDays: number;
  explanation: string;
}

export function calculateWeeksBetween(startDateStr: string, endDateStr: string): WeeksBetweenResult {
  const res = calculateDaysBetween(startDateStr, endDateStr, false);
  return {
    completeWeeks: res.weeks,
    remainingDays: res.remainingDays,
    totalDays: res.totalDays,
    explanation: `${res.totalDays} giorni corrispondono a ${res.weeks} settimane complete e ${res.remainingDays} giorni.`,
  };
}
