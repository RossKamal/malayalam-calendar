import { nakshatras } from "./constants";
import { getNakshatraIndex, getMalayalamDate, getTithi, festivals2026 } from "./calendarData";

// Get nakshatra for a given date
export function getNakshatraForDate(year, month, day) {
    const index = getNakshatraIndex(year, month, day);
    return nakshatras[index];
}

// Get Malayalam date info for a given Gregorian date
export function getMalayalamDateInfo(year, month, day) {
    return getMalayalamDate(year, month, day);
}

// Get tithi for a given date
export function getTithiForDate(year, month, day) {
    return getTithi(year, month, day);
}

// Get festival/special day for a given date
export function getFestivalForDate(year, month, day) {
    const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return festivals2026[key] || null;
}
