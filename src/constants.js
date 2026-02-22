// Malayalam month names (in order: Chingam to Karkidakam)
export const malayalamMonths = [
    "ചിങ്ങം", "കന്നി", "തുലാം", "വൃശ്ചികം", "ധനു", "മകരം",
    "കുംഭം", "മീനം", "മേടം", "ഇടവം", "മിഥുനം", "കർക്കടകം"
];

export const malayalamMonthsEng = [
    "Chingam", "Kanni", "Thulam", "Vrishchikam", "Dhanu", "Makaram",
    "Kumbham", "Meenam", "Medam", "Edavam", "Midhunam", "Karkidakam"
];

export const englishMonths = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

export const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const weekDaysMal = ["ഞായർ", "തിങ്കൾ", "ചൊവ്വ", "ബുധൻ", "വ്യാഴം", "വെള്ളി", "ശനി"];
export const weekDaysShortMal = ["ഞാ", "തി", "ചൊ", "ബു", "വ്യ", "വെ", "ശ"];

// 27 Malayalam Nakshatras (stars)
export const nakshatras = [
    { name: "അശ്വതി", eng: "Ashwati", symbol: "♈", color: "#FF6B6B" },
    { name: "ഭരണി", eng: "Bharani", symbol: "🌸", color: "#FF8E53" },
    { name: "കാർത്തിക", eng: "Karthika", symbol: "⭐", color: "#FFC947" },
    { name: "രോഹിണി", eng: "Rohini", symbol: "🌹", color: "#F7DC6F" },
    { name: "മകയിരം", eng: "Makayiram", symbol: "🦌", color: "#82E0AA" },
    { name: "തിരുവാതിര", eng: "Thiruvathira", symbol: "💫", color: "#76D7C4" },
    { name: "പുണർതം", eng: "Punartham", symbol: "♊", color: "#7FB3D3" },
    { name: "പൂയം", eng: "Pooyam", symbol: "🌺", color: "#A9CCE3" },
    { name: "ആയില്യം", eng: "Ayilyam", symbol: "🐍", color: "#C39BD3" },
    { name: "മകം", eng: "Makam", symbol: "👑", color: "#F1948A" },
    { name: "പൂരം", eng: "Pooram", symbol: "🌻", color: "#F0B27A" },
    { name: "ഉത്രം", eng: "Uthram", symbol: "🌟", color: "#F9E79F" },
    { name: "അത്തം", eng: "Atham", symbol: "✋", color: "#A9DFBF" },
    { name: "ചിത്തിര", eng: "Chithira", symbol: "💎", color: "#76D7C4" },
    { name: "ചോതി", eng: "Chothi", symbol: "⚖️", color: "#85C1E9" },
    { name: "വിശാഖം", eng: "Vishakham", symbol: "🌠", color: "#BB8FCE" },
    { name: "അനിഴം", eng: "Anizham", symbol: "🦟", color: "#EC407A" },
    { name: "തൃക്കേട്ട", eng: "Thrikketta", symbol: "🦂", color: "#EF5350" },
    { name: "മൂലം", eng: "Moolam", symbol: "🌿", color: "#66BB6A" },
    { name: "പൂരാടം", eng: "Pooradam", symbol: "🐘", color: "#FFA726" },
    { name: "ഉത്രാടം", eng: "Uthradam", symbol: "🐃", color: "#FFCA28" },
    { name: "തിരുവോണം", eng: "Thiruvonam", symbol: "🦅", color: "#26C6DA" },
    { name: "അവിട്ടം", eng: "Avittam", symbol: "🥁", color: "#7E57C2" },
    { name: "ചതയം", eng: "Chathayam", symbol: "💊", color: "#26A69A" },
    { name: "പൂരൂരുട്ടാതി", eng: "Pooruruttathi", symbol: "🛏️", color: "#EC407A" },
    { name: "ഉത്തൃട്ടാതി", eng: "Uthrittathi", symbol: "🌊", color: "#42A5F5" },
    { name: "രേവതി", eng: "Revathi", symbol: "🐟", color: "#AB47BC" },
];

// Malayalam number digits
export const malayalamDigits = ['൦', '൧', '൨', '൩', '൪', '൫', '൬', '൭', '൮', '൯'];

export function toMalayalamNumeral(num) {
    return String(num).split('').map(d => malayalamDigits[parseInt(d)]).join('');
}
