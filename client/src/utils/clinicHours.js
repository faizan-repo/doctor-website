export const WEEKDAYS = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
];

export const ORDERED_WEEKDAYS = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
];

export const WEEKDAY_LABELS = {
  sunday: 'Sunday',
  monday: 'Monday',
  tuesday: 'Tuesday',
  wednesday: 'Wednesday',
  thursday: 'Thursday',
  friday: 'Friday',
  saturday: 'Saturday',
};

const SHORT_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const SHORT_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const DEFAULT_TIMEZONE = 'Asia/Kolkata';
const DEFAULT_LOOKAHEAD_DAYS = 60;

/**
 * Parse a 24-hour "HH:MM" time string into minutes since midnight.
 * Allows "24:00" as end-of-day (1440 minutes).
 */
export function parseTimeToMinutes(timeStr) {
  if (typeof timeStr !== 'string') {
    throw new Error(`Invalid time value: ${String(timeStr)}`);
  }

  const match = /^(\d{2}):(\d{2})$/.exec(timeStr.trim());
  if (!match) {
    throw new Error(`Time must be in HH:MM format, received "${timeStr}"`);
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2]);

  if (hours === 24 && minutes === 0) {
    return 1440;
  }
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) {
    throw new Error(`Time out of range: "${timeStr}"`);
  }

  return hours * 60 + minutes;
}

/**
 * Format a "HH:MM" 24-hour string into a compact 12-hour label.
 * Examples: "09:00" -> "9 AM", "21:00" -> "9 PM", "13:30" -> "1:30 PM".
 */
export function formatTimeLabel(timeStr) {
  const totalMinutes = parseTimeToMinutes(timeStr);
  const normalized = totalMinutes % 1440;
  const hours24 = Math.floor(normalized / 60);
  const minutes = normalized % 60;
  const period = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = hours24 % 12 === 0 ? 12 : hours24 % 12;

  if (minutes === 0) {
    return `${hours12} ${period}`;
  }
  return `${hours12}:${String(minutes).padStart(2, '0')} ${period}`;
}

/**
 * Format a day's slot array for display in the weekly hours table.
 */
export function formatDayRange(slots) {
  const sorted = normalizeSlots(slots);
  if (sorted.length === 0) {
    return 'Closed';
  }
  return sorted
    .map((slot) => `${formatTimeLabel(slot.open)} – ${formatTimeLabel(slot.close)}`)
    .join(', ');
}

function normalizeSlots(slots) {
  if (!Array.isArray(slots)) {
    return [];
  }

  return slots
    .map((slot) => {
      const openMinutes = parseTimeToMinutes(slot.open);
      const closeMinutes = parseTimeToMinutes(slot.close);

      if (closeMinutes <= openMinutes) {
        throw new Error(
          `Invalid clinic hours slot "${slot.open} - ${slot.close}": close time must be after open time`
        );
      }

      return {
        open: slot.open,
        close: slot.close,
        openMinutes,
        closeMinutes,
      };
    })
    .sort((a, b) => a.openMinutes - b.openMinutes);
}

function normalizeClosedDates(closedDates) {
  if (!Array.isArray(closedDates)) {
    return new Set();
  }
  return new Set(
    closedDates
      .filter((entry) => typeof entry === 'string')
      .map((entry) => entry.trim())
      .filter((entry) => /^\d{4}-\d{2}-\d{2}$/.test(entry))
  );
}

/**
 * Extract wall-clock date/time components in the target IANA timezone.
 */
export function getZonedParts(date = new Date(), timeZone = DEFAULT_TIMEZONE) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });

  const parts = {};
  for (const part of formatter.formatToParts(date)) {
    if (part.type !== 'literal') {
      parts[part.type] = part.value;
    }
  }

  const year = Number(parts.year);
  const month = Number(parts.month);
  const day = Number(parts.day);
  const hour = Number(parts.hour) === 24 ? 0 : Number(parts.hour);
  const minute = Number(parts.minute);
  const weekdayKey = String(parts.weekday).toLowerCase();
  const dateKey = `${String(year).padStart(4, '0')}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

  return {
    year,
    month,
    day,
    dateKey,
    weekdayKey,
    hour,
    minute,
    minutesSinceMidnight: hour * 60 + minute,
  };
}

function addCalendarDays(year, month, day, offset) {
  const utcDate = new Date(Date.UTC(year, month - 1, day + offset));
  const nextYear = utcDate.getUTCFullYear();
  const nextMonth = utcDate.getUTCMonth() + 1;
  const nextDay = utcDate.getUTCDate();
  const weekdayIndex = utcDate.getUTCDay();
  const dateKey = `${String(nextYear).padStart(4, '0')}-${String(nextMonth).padStart(2, '0')}-${String(nextDay).padStart(2, '0')}`;

  return {
    year: nextYear,
    month: nextMonth,
    day: nextDay,
    dateKey,
    weekdayIndex,
    weekdayKey: WEEKDAYS[weekdayIndex],
  };
}

function formatNextOpeningText(nextOpening) {
  if (!nextOpening) {
    return null;
  }

  if (nextOpening.dayOffset === 0) {
    return `Opens today at ${nextOpening.timeLabel}`;
  }
  if (nextOpening.dayOffset === 1) {
    return `Opens tomorrow at ${nextOpening.timeLabel}`;
  }
  if (nextOpening.dayOffset <= 6) {
    return `Opens ${WEEKDAY_LABELS[nextOpening.weekdayKey]} at ${nextOpening.timeLabel}`;
  }

  const shortWeekday = SHORT_WEEKDAYS[nextOpening.weekdayIndex];
  const shortMonth = SHORT_MONTHS[nextOpening.month - 1];
  return `Opens ${shortWeekday}, ${nextOpening.day} ${shortMonth} at ${nextOpening.timeLabel}`;
}

function findNextOpening(zoned, weekly, closedDatesSet, startDayOffset, maxLookaheadDays) {
  for (let offset = startDayOffset; offset <= maxLookaheadDays; offset += 1) {
    const candidate = addCalendarDays(zoned.year, zoned.month, zoned.day, offset);
    if (closedDatesSet.has(candidate.dateKey)) {
      continue;
    }

    const daySlots = normalizeSlots(weekly?.[candidate.weekdayKey]);
    if (daySlots.length === 0) {
      continue;
    }

    const firstSlot = daySlots[0];
    return {
      dateKey: candidate.dateKey,
      weekdayKey: candidate.weekdayKey,
      weekdayIndex: candidate.weekdayIndex,
      day: candidate.day,
      month: candidate.month,
      year: candidate.year,
      dayOffset: offset,
      time: firstSlot.open,
      timeLabel: formatTimeLabel(firstSlot.open),
    };
  }

  return null;
}

/**
 * Compute whether the clinic is currently open in Asia/Kolkata (or configured timezone).
 *
 * Precedence:
 * 1. temporaryClosureMessage (non-empty string) -> closed, no nextOpening
 * 2. closedDates containing today's IST date -> closed today, skips closedDates for nextOpening
 * 3. Weekly shift schedule -> open if inside a shift, otherwise next shift today or future open date
 */
export function getClinicOpenStatus(
  hoursConfig,
  now = new Date(),
  { maxLookaheadDays = DEFAULT_LOOKAHEAD_DAYS } = {}
) {
  const timeZone = hoursConfig?.timezone || DEFAULT_TIMEZONE;
  const weekly = hoursConfig?.weekly || {};
  const closedDatesSet = normalizeClosedDates(hoursConfig?.closedDates);
  const temporaryClosureMessage =
    typeof hoursConfig?.temporaryClosureMessage === 'string'
      ? hoursConfig.temporaryClosureMessage.trim()
      : '';

  const zoned = getZonedParts(now, timeZone);

  if (temporaryClosureMessage.length > 0) {
    return {
      isOpen: false,
      reason: 'temporary_closure',
      statusText: 'Temporarily closed',
      message: temporaryClosureMessage,
      closesAt: null,
      nextOpening: null,
      nextOpeningText: null,
      todayKey: zoned.weekdayKey,
      dateKey: zoned.dateKey,
      timeZone,
    };
  }

  if (closedDatesSet.has(zoned.dateKey)) {
    const nextOpening = findNextOpening(
      zoned,
      weekly,
      closedDatesSet,
      1,
      maxLookaheadDays
    );
    const nextOpeningText = formatNextOpeningText(nextOpening);

    return {
      isOpen: false,
      reason: 'closed_date',
      statusText: 'Closed today',
      message: nextOpeningText || 'Closed today',
      closesAt: null,
      nextOpening,
      nextOpeningText,
      todayKey: zoned.weekdayKey,
      dateKey: zoned.dateKey,
      timeZone,
    };
  }

  const todaySlots = normalizeSlots(weekly[zoned.weekdayKey]);

  for (const slot of todaySlots) {
    if (
      zoned.minutesSinceMidnight >= slot.openMinutes &&
      zoned.minutesSinceMidnight < slot.closeMinutes
    ) {
      const closesAt = formatTimeLabel(slot.close);
      const statusText = `Open now, till ${closesAt}`;
      return {
        isOpen: true,
        reason: 'open',
        statusText,
        message: statusText,
        closesAt,
        nextOpening: null,
        nextOpeningText: null,
        todayKey: zoned.weekdayKey,
        dateKey: zoned.dateKey,
        timeZone,
      };
    }
  }

  const laterSlotToday = todaySlots.find(
    (slot) => zoned.minutesSinceMidnight < slot.openMinutes
  );

  let nextOpening;
  if (laterSlotToday) {
    nextOpening = {
      dateKey: zoned.dateKey,
      weekdayKey: zoned.weekdayKey,
      weekdayIndex: WEEKDAYS.indexOf(zoned.weekdayKey),
      day: zoned.day,
      month: zoned.month,
      year: zoned.year,
      dayOffset: 0,
      time: laterSlotToday.open,
      timeLabel: formatTimeLabel(laterSlotToday.open),
    };
  } else {
    nextOpening = findNextOpening(
      zoned,
      weekly,
      closedDatesSet,
      1,
      maxLookaheadDays
    );
  }

  const nextOpeningText = formatNextOpeningText(nextOpening);
  const statusText = nextOpening ? 'Closed now' : 'Closed';

  return {
    isOpen: false,
    reason: todaySlots.length === 0 ? 'closed_day' : 'outside_hours',
    statusText,
    message: nextOpeningText || statusText,
    closesAt: null,
    nextOpening,
    nextOpeningText,
    todayKey: zoned.weekdayKey,
    dateKey: zoned.dateKey,
    timeZone,
  };
}
