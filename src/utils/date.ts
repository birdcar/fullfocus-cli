/**
 * Custom quarter definitions for the Full Focus system.
 * Q1 = Feb-Apr, Q2 = May-Jul, Q3 = Aug-Oct, Q4 = Nov-Jan
 */

export interface Quarter {
  label: string; // e.g. "Q2 2026"
  number: 1 | 2 | 3 | 4;
  year: number; // the "primary" year (the year the quarter mostly falls in)
  start: Date;
  end: Date;
  months: string; // e.g. "May-Jul"
}

interface QuarterDef {
  number: 1 | 2 | 3 | 4;
  startMonth: number; // 0-indexed
  endMonth: number; // 0-indexed (inclusive)
  months: string;
}

const QUARTER_DEFS: QuarterDef[] = [
  { number: 1, startMonth: 1, endMonth: 3, months: "Feb-Apr" },
  { number: 2, startMonth: 4, endMonth: 6, months: "May-Jul" },
  { number: 3, startMonth: 7, endMonth: 9, months: "Aug-Oct" },
  { number: 4, startMonth: 10, endMonth: 0, months: "Nov-Jan" }, // crosses year boundary
];

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function endOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);
}

export function getCurrentQuarter(now: Date = new Date()): Quarter {
  const month = now.getMonth(); // 0-indexed
  const year = now.getFullYear();

  // Q4 spans Nov-Jan: Nov-Dec are in the starting year, Jan is in the next year
  if (month >= 10) {
    // Nov or Dec -> Q4, year = current year + 1 for labeling (Q4 spans into next year)
    // But label it with the year it starts in
    return {
      label: `Q4 ${year}`,
      number: 4,
      year,
      start: startOfDay(new Date(year, 10, 1)),
      end: endOfDay(new Date(year + 1, 0, 31)),
      months: "Nov-Jan",
    };
  }

  if (month === 0) {
    // January -> still Q4 of previous year
    return {
      label: `Q4 ${year - 1}`,
      number: 4,
      year: year - 1,
      start: startOfDay(new Date(year - 1, 10, 1)),
      end: endOfDay(new Date(year, 0, 31)),
      months: "Nov-Jan",
    };
  }

  // Q1: Feb(1)-Apr(3), Q2: May(4)-Jul(6), Q3: Aug(7)-Oct(9)
  for (const def of QUARTER_DEFS) {
    if (def.number === 4) continue; // handled above
    if (month >= def.startMonth && month <= def.endMonth) {
      return {
        label: `Q${def.number} ${year}`,
        number: def.number,
        year,
        start: startOfDay(new Date(year, def.startMonth, 1)),
        end: endOfDay(lastDayOfMonth(year, def.endMonth)),
        months: def.months,
      };
    }
  }

  // Should never reach here
  throw new Error(`Unable to determine quarter for month ${month}`);
}

export function getNextQuarter(now: Date = new Date()): Quarter {
  const current = getCurrentQuarter(now);
  const nextNumber = ((current.number % 4) + 1) as 1 | 2 | 3 | 4;
  const def = QUARTER_DEFS.find((d) => d.number === nextNumber)!;

  let year: number;
  if (nextNumber === 1) {
    // Next Q1 starts in Feb of current.year if current is Q4, otherwise current.year + 1
    year = current.number === 4 ? current.year + 1 : current.year;
  } else if (nextNumber === 4) {
    year = current.year;
  } else {
    year = current.number === 4 ? current.year + 1 : current.year;
  }

  if (def.number === 4) {
    return {
      label: `Q4 ${year}`,
      number: 4,
      year,
      start: startOfDay(new Date(year, 10, 1)),
      end: endOfDay(new Date(year + 1, 0, 31)),
      months: "Nov-Jan",
    };
  }

  return {
    label: `Q${def.number} ${year}`,
    number: def.number,
    year,
    start: startOfDay(new Date(year, def.startMonth, 1)),
    end: endOfDay(lastDayOfMonth(year, def.endMonth)),
    months: def.months,
  };
}

export function parseQuarterString(input: string): Quarter {
  const match = input.match(/^Q([1-4])-(\d{4})$/);
  if (!match) {
    throw new Error(
      `Invalid quarter format: "${input}". Expected format: Q1-2026`,
    );
  }
  const number = parseInt(match[1]!, 10) as 1 | 2 | 3 | 4;
  const year = parseInt(match[2]!, 10);
  const def = QUARTER_DEFS.find((d) => d.number === number)!;

  if (def.number === 4) {
    return {
      label: `Q4 ${year}`,
      number: 4,
      year,
      start: startOfDay(new Date(year, 10, 1)),
      end: endOfDay(new Date(year + 1, 0, 31)),
      months: "Nov-Jan",
    };
  }

  return {
    label: `Q${def.number} ${year}`,
    number: def.number,
    year,
    start: startOfDay(new Date(year, def.startMonth, 1)),
    end: endOfDay(lastDayOfMonth(year, def.endMonth)),
    months: def.months,
  };
}

export function getPreviousQuarter(now: Date = new Date()): Quarter {
  const current = getCurrentQuarter(now);
  const prevNumber = (((current.number - 2 + 4) % 4) + 1) as 1 | 2 | 3 | 4;
  const def = QUARTER_DEFS.find((d) => d.number === prevNumber)!;

  let year: number;
  if (current.number === 1) {
    // Previous to Q1 is Q4 of previous year
    year = current.year - 1;
  } else {
    year = current.year;
  }

  if (def.number === 4) {
    return {
      label: `Q4 ${year}`,
      number: 4,
      year,
      start: startOfDay(new Date(year, 10, 1)),
      end: endOfDay(new Date(year + 1, 0, 31)),
      months: "Nov-Jan",
    };
  }

  return {
    label: `Q${def.number} ${year}`,
    number: def.number,
    year,
    start: startOfDay(new Date(year, def.startMonth, 1)),
    end: endOfDay(lastDayOfMonth(year, def.endMonth)),
    months: def.months,
  };
}

export function getWeekRange(now: Date = new Date()): {
  start: Date;
  end: Date;
} {
  const d = new Date(now);
  const day = d.getDay(); // 0=Sun
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(d);
  monday.setDate(d.getDate() + diffToMonday);
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  return {
    start: startOfDay(monday),
    end: endOfDay(sunday),
  };
}

export function formatDate(d: Date): string {
  return d.toISOString().split("T")[0]!;
}

export function formatDateRange(start: Date, end: Date): string {
  return `${formatDate(start)} to ${formatDate(end)}`;
}

export function daysAgo(n: number, now: Date = new Date()): Date {
  const d = new Date(now);
  d.setDate(d.getDate() - n);
  return startOfDay(d);
}

function lastDayOfMonth(year: number, month: number): Date {
  // month+1 day 0 = last day of month
  return new Date(year, month + 1, 0);
}

export function quarterSectionName(q: Quarter): string {
  return `${q.label} (${q.months})`;
}
