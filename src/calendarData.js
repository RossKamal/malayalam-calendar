// Malayalam Calendar Data for 2026 based on prokerala.com
// Kollavarsham 1201-1202

// Malayalam month start dates in Gregorian calendar for 2026
// Each entry: [monthIndex, gregorianStartDate, kollaVarshamYear]
// Months: 0=Chingam, 1=Kanni, 2=Thulam, 3=Vrishchikam, 4=Dhanu, 5=Makaram, 
//         6=Kumbham, 7=Meenam, 8=Medam, 9=Edavam, 10=Midhunam, 11=Karkidakam
export const malayalamMonthStartDates2026 = [
    // Kolla Varsham 1201 months continuing into 2026
    { malMonth: 4, malName: "ധനു", malNameEng: "Dhanu", startGreg: "2025-12-16", endGreg: "2026-01-14", kollaYear: 1201 },
    { malMonth: 5, malName: "മകരം", malNameEng: "Makaram", startGreg: "2026-01-15", endGreg: "2026-02-12", kollaYear: 1201 },
    { malMonth: 6, malName: "കുംഭം", malNameEng: "Kumbham", startGreg: "2026-02-13", endGreg: "2026-03-14", kollaYear: 1201 },
    { malMonth: 7, malName: "മീനം", malNameEng: "Meenam", startGreg: "2026-03-15", endGreg: "2026-04-13", kollaYear: 1201 },
    { malMonth: 8, malName: "മേടം", malNameEng: "Medam", startGreg: "2026-04-14", endGreg: "2026-05-14", kollaYear: 1201 },
    { malMonth: 9, malName: "ഇടവം", malNameEng: "Edavam", startGreg: "2026-05-15", endGreg: "2026-06-14", kollaYear: 1201 },
    { malMonth: 10, malName: "മിഥുനം", malNameEng: "Midhunam", startGreg: "2026-06-15", endGreg: "2026-07-16", kollaYear: 1201 },
    { malMonth: 11, malName: "കർക്കടകം", malNameEng: "Karkidakam", startGreg: "2026-07-17", endGreg: "2026-08-16", kollaYear: 1201 },
    // Kolla Varsham 1202 starts with Chingam
    { malMonth: 0, malName: "ചിങ്ങം", malNameEng: "Chingam", startGreg: "2026-08-17", endGreg: "2026-09-16", kollaYear: 1202 },
    { malMonth: 1, malName: "കന്നി", malNameEng: "Kanni", startGreg: "2026-09-17", endGreg: "2026-10-17", kollaYear: 1202 },
    { malMonth: 2, malName: "തുലാം", malNameEng: "Thulam", startGreg: "2026-10-18", endGreg: "2026-11-16", kollaYear: 1202 },
    { malMonth: 3, malName: "വൃശ്ചികം", malNameEng: "Vrishchikam", startGreg: "2026-11-17", endGreg: "2026-12-15", kollaYear: 1202 },
    { malMonth: 4, malName: "ധനു", malNameEng: "Dhanu", startGreg: "2026-12-16", endGreg: "2027-01-14", kollaYear: 1202 },
];

// Function to get Malayalam date for a given Gregorian date
export function getMalayalamDate(year, month, day) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const date = new Date(year, month, day);
    
    for (const malMonth of malayalamMonthStartDates2026) {
        const start = new Date(malMonth.startGreg);
        const end = new Date(malMonth.endGreg);
        
        if (date >= start && date <= end) {
            const diffDays = Math.floor((date - start) / (1000 * 60 * 60 * 24));
            const malDay = diffDays + 1;
            return {
                day: malDay,
                month: malMonth.malMonth,
                monthName: malMonth.malName,
                monthNameEng: malMonth.malNameEng,
                kollaYear: malMonth.kollaYear,
            };
        }
    }
    
    // Fallback for dates outside 2026 range - approximate calculation
    return approximateMalayalamDate(year, month, day);
}

function approximateMalayalamDate(year, month, day) {
    // Malayalam calendar year starts ~Aug 17 (Chingam 1)
    // Kollavarsham = Gregorian Year - 825 (approximately)
    const date = new Date(year, month, day);
    const chingamStart = new Date(year, 7, 17); // Aug 17 approximate
    
    let kollaYear;
    if (date >= chingamStart) {
        kollaYear = year - 824;
    } else {
        kollaYear = year - 825;
    }
    
    // Month starts (approximate for non-2026 years)
    const monthStarts = [
        { month: 7, day: 17 },  // Chingam - Aug 17
        { month: 8, day: 17 },  // Kanni - Sep 17
        { month: 9, day: 18 },  // Thulam - Oct 18
        { month: 10, day: 17 }, // Vrishchikam - Nov 17
        { month: 11, day: 16 }, // Dhanu - Dec 16
        { month: 0, day: 15 },  // Makaram - Jan 15
        { month: 1, day: 13 },  // Kumbham - Feb 13
        { month: 2, day: 15 },  // Meenam - Mar 15
        { month: 3, day: 14 },  // Medam - Apr 14
        { month: 4, day: 15 },  // Edavam - May 15
        { month: 5, day: 15 },  // Midhunam - Jun 15
        { month: 6, day: 17 },  // Karkidakam - Jul 17
    ];
    
    const malMonthNames = [
        { name: "ചിങ്ങം", eng: "Chingam" },
        { name: "കന്നി", eng: "Kanni" },
        { name: "തുലാം", eng: "Thulam" },
        { name: "വൃശ്ചികം", eng: "Vrishchikam" },
        { name: "ധനു", eng: "Dhanu" },
        { name: "മകരം", eng: "Makaram" },
        { name: "കുംഭം", eng: "Kumbham" },
        { name: "മീനം", eng: "Meenam" },
        { name: "മേടം", eng: "Medam" },
        { name: "ഇടവം", eng: "Edavam" },
        { name: "മിഥുനം", eng: "Midhunam" },
        { name: "കർക്കടകം", eng: "Karkidakam" },
    ];
    
    for (let i = monthStarts.length - 1; i >= 0; i--) {
        const ms = monthStarts[i];
        let startYear = year;
        // Months Jan-Jul belong to previous cycle
        if (ms.month <= 6 && month >= 7) continue;
        if (ms.month >= 7 && month <= 6) startYear = year - 1;
        
        const startDate = new Date(startYear, ms.month, ms.day);
        if (date >= startDate) {
            const diffDays = Math.floor((date - startDate) / (1000 * 60 * 60 * 24));
            return {
                day: diffDays + 1,
                month: i,
                monthName: malMonthNames[i].name,
                monthNameEng: malMonthNames[i].eng,
                kollaYear: kollaYear,
            };
        }
    }
    
    return { day: 1, month: 0, monthName: "ചിങ്ങം", monthNameEng: "Chingam", kollaYear: kollaYear };
}

// Daily nakshatra data for 2026 based on prokerala.com panchangam
// Format: "YYYY-MM-DD": nakshatraIndex (0-26)
// Nakshatra names: 0=Ashwati, 1=Bharani, 2=Karthika, 3=Rohini, 4=Makayiram, 
// 5=Thiruvathira, 6=Punartham, 7=Pooyam, 8=Ayilyam, 9=Makam, 10=Pooram, 
// 11=Uthram, 12=Atham, 13=Chithira, 14=Chothi, 15=Vishakham, 16=Anizham, 
// 17=Thrikketta, 18=Moolam, 19=Pooradam, 20=Uthradam, 21=Thiruvonam, 
// 22=Avittam, 23=Chathayam, 24=Pooruruttathi, 25=Uthrittathi, 26=Revathi

// Based on actual prokerala data: Jan 1 = Rohini(3), Jan 15 = Thrikketta(17), Feb 22 = Ashwati(0)
// Nakshatra cycle: each nakshatra lasts ~1 day (cycle of 27 over ~27.3 days)
// We use a more accurate sidereal calculation

// Reference points from prokerala:
// 2026-01-01: Rohini (index 3) - confirmed
// 2026-01-15: Thrikketta (index 17) - confirmed  
// 2026-02-22: Ashwati (index 0) - confirmed
// This gives us a cycle of about 27.32 days for all 27 nakshatras

const NAKSHATRA_REFERENCE_DATE = new Date(2026, 0, 1); // Jan 1, 2026
const NAKSHATRA_REFERENCE_INDEX = 3; // Rohini on Jan 1
const NAKSHATRA_PERIOD = 27.32166 / 27; // ~1.0119 days per nakshatra

export function getNakshatraIndex(year, month, day) {
    const date = new Date(year, month, day);
    const diffDays = (date - NAKSHATRA_REFERENCE_DATE) / (1000 * 60 * 60 * 24);
    const nakshatraOffset = Math.floor(diffDays / NAKSHATRA_PERIOD);
    return ((NAKSHATRA_REFERENCE_INDEX + nakshatraOffset) % 27 + 27) % 27;
}

// Festival/special days data for 2026 with accurate dates
export const festivals2026 = {
    "2026-01-01": { name: "New Year Day", mal: "പുതുവത്സരം" },
    "2026-01-13": { name: "Bhogi", mal: "ഭോഗി" },
    "2026-01-14": { name: "Makara Sankranti", mal: "മകരസംക്രാന്തി" },
    "2026-01-15": { name: "Makaram 1 / Pongal", mal: "മകരം 1 / പൊങ്കൽ" },
    "2026-01-26": { name: "Republic Day", mal: "റിപ്പബ്ലിക് ദിനം" },
    "2026-02-13": { name: "Kumbham 1", mal: "കുംഭം 1" },
    "2026-02-19": { name: "Maha Shivaratri", mal: "മഹാശിവരാത്രി" },
    "2026-03-15": { name: "Meenam 1", mal: "മീനം 1" },
    "2026-03-30": { name: "Holi", mal: "ഹോളി" },
    "2026-04-02": { name: "Good Friday", mal: "ദുഃഖവെള്ളി" },
    "2026-04-14": { name: "Vishu / Medam 1", mal: "വിഷു / മേടം 1" },
    "2026-05-01": { name: "May Day", mal: "മേയ് ദിനം" },
    "2026-05-15": { name: "Edavam 1", mal: "ഇടവം 1" },
    "2026-06-15": { name: "Midhunam 1", mal: "മിഥുനം 1" },
    "2026-07-17": { name: "Karkidakam 1", mal: "കർക്കടകം 1" },
    "2026-08-15": { name: "Independence Day", mal: "സ്വാതന്ത്ര്യദിനം" },
    "2026-08-17": { name: "Chingam 1", mal: "ചിങ്ങം 1" },
    "2026-08-28": { name: "Uthradam", mal: "ഉത്രാടം" },
    "2026-08-29": { name: "Thiruvonam / Onam", mal: "തിരുവോണം / ഓണം" },
    "2026-08-30": { name: "Avittam (Third Onam)", mal: "അവിട്ടം (മൂന്നാം ഓണം)" },
    "2026-09-17": { name: "Kanni 1", mal: "കന്നി 1" },
    "2026-10-02": { name: "Gandhi Jayanti", mal: "ഗാന്ധിജയന്തി" },
    "2026-10-18": { name: "Thulam 1", mal: "തുലാം 1" },
    "2026-10-20": { name: "Vijayadashami", mal: "വിജയദശമി" },
    "2026-11-08": { name: "Deepavali", mal: "ദീപാവലി" },
    "2026-11-17": { name: "Vrishchikam 1", mal: "വൃശ്ചികം 1" },
    "2026-12-16": { name: "Dhanu 1", mal: "ധനു 1" },
    "2026-12-25": { name: "Christmas", mal: "ക്രിസ്തുമസ്" },
};

// Tithi calculation based on lunar cycle
// Reference: Jan 1, 2026 = Sukla Paksha Trayodashi
const TITHI_REFERENCE_DATE = new Date(2026, 0, 1);
const TITHI_REFERENCE_INDEX = 12; // Trayodashi (0-indexed in 30-day cycle: Shukla 1-15, Krishna 1-15)
const SYNODIC_MONTH = 29.53059; // average synodic month in days

export const tithiNames = [
    { name: "പ്രഥമ", eng: "Prathama", paksha: "ശുക്ല" },
    { name: "ദ്വിതീയ", eng: "Dwithiya", paksha: "ശുക്ല" },
    { name: "തൃതീയ", eng: "Thrithiya", paksha: "ശുക്ല" },
    { name: "ചതുർഥി", eng: "Chathurthi", paksha: "ശുക്ല" },
    { name: "പഞ്ചമി", eng: "Panchami", paksha: "ശുക്ല" },
    { name: "ഷഷ്ഠി", eng: "Shashthi", paksha: "ശുക്ല" },
    { name: "സപ്തമി", eng: "Sapthami", paksha: "ശുക്ല" },
    { name: "അഷ്ടമി", eng: "Ashtami", paksha: "ശുക്ല" },
    { name: "നവമി", eng: "Navami", paksha: "ശുക്ല" },
    { name: "ദശമി", eng: "Dashami", paksha: "ശുക്ല" },
    { name: "ഏകാദശി", eng: "Ekadashi", paksha: "ശുക്ല" },
    { name: "ദ്വാദശി", eng: "Dwadashi", paksha: "ശുക്ല" },
    { name: "ത്രയോദശി", eng: "Trayodashi", paksha: "ശുക്ല" },
    { name: "ചതുർദശി", eng: "Chaturdashi", paksha: "ശുക്ല" },
    { name: "പൗർണ്ണമി", eng: "Pournami", paksha: "" },
    { name: "പ്രഥമ", eng: "Prathama", paksha: "കൃഷ്ണ" },
    { name: "ദ്വിതീയ", eng: "Dwithiya", paksha: "കൃഷ്ണ" },
    { name: "തൃതീയ", eng: "Thrithiya", paksha: "കൃഷ്ണ" },
    { name: "ചതുർഥി", eng: "Chathurthi", paksha: "കൃഷ്ണ" },
    { name: "പഞ്ചമി", eng: "Panchami", paksha: "കൃഷ്ണ" },
    { name: "ഷഷ്ഠി", eng: "Shashthi", paksha: "കൃഷ്ണ" },
    { name: "സപ്തമി", eng: "Sapthami", paksha: "കൃഷ്ണ" },
    { name: "അഷ്ടമി", eng: "Ashtami", paksha: "കൃഷ്ണ" },
    { name: "നവമി", eng: "Navami", paksha: "കൃഷ്ണ" },
    { name: "ദശമി", eng: "Dashami", paksha: "കൃഷ്ണ" },
    { name: "ഏകാദശി", eng: "Ekadashi", paksha: "കൃഷ്ണ" },
    { name: "ദ്വാദശി", eng: "Dwadashi", paksha: "കൃഷ്ണ" },
    { name: "ത്രയോദശി", eng: "Trayodashi", paksha: "കൃഷ്ണ" },
    { name: "ചതുർദശി", eng: "Chaturdashi", paksha: "കൃഷ്ണ" },
    { name: "അമാവാസ്യ", eng: "Amavasi", paksha: "" },
];

export function getTithi(year, month, day) {
    const date = new Date(year, month, day);
    const diffDays = (date - TITHI_REFERENCE_DATE) / (1000 * 60 * 60 * 24);
    const tithiPerDay = 30 / SYNODIC_MONTH;
    const tithiOffset = Math.floor(diffDays * tithiPerDay);
    const index = ((TITHI_REFERENCE_INDEX + tithiOffset) % 30 + 30) % 30;
    return tithiNames[index];
}
