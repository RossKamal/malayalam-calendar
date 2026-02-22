import { nakshatras, tithis } from "./constants";

// 2026 Nakshatra data per day (simplified mapping - cycles through 27 stars)
// In real calendar, nakshatra changes based on moon's position
// This provides approximate values cycling through the 27 nakshatras
export function getNakshatraForDate(year, month, day) {
    // Approximate calculation: nakshatra cycle repeats every 27 days
    // Starting from Jan 1, 2026 = Ashwati (index 0)
    const baseDate = new Date(2026, 0, 1);
    const currentDate = new Date(year, month, day);
    const diffDays = Math.floor((currentDate - baseDate) / (1000 * 60 * 60 * 24));
    // Each nakshatra lasts about 0.89 days; simplified to 1 day cycle through 27
    const nakshatraIndex = ((diffDays % 27) + 27) % 27;
    return nakshatras[nakshatraIndex];
}

export function getTithiForDate(year, month, day) {
    const baseDate = new Date(2026, 0, 1);
    const currentDate = new Date(year, month, day);
    const diffDays = Math.floor((currentDate - baseDate) / (1000 * 60 * 60 * 24));
    return tithis[((diffDays % 30) + 30) % 30];
}
