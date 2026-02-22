import { useState, useEffect } from "react";
import {
    malayalamMonths, englishMonths, weekDays, weekDaysMal,
    nakshatras, specialDays,
} from "./constants";
import { getNakshatraForDate, getTithiForDate } from "./utils";
import StarParticle from "./StarParticle";
import NakshatraDisplay from "./NakshatraDisplay";

export default function MalayalamCalendar() {
    const today = new Date();
    const [currentYear, setCurrentYear] = useState(2026);
    const [currentMonth, setCurrentMonth] = useState(today.getFullYear() === 2026 ? today.getMonth() : 0);
    const [selectedDate, setSelectedDate] = useState(null);
    const [animatingDate, setAnimatingDate] = useState(null);
    const [nakshatraAnimate, setNakshatraAnimate] = useState(false);
    const [stars, setStars] = useState([]);
    const [showDetails, setShowDetails] = useState(false);

    useEffect(() => {
        const s = Array.from({ length: 40 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 3 + 1,
            delay: Math.random() * 3,
            color: nakshatras[i % 27].color,
        }));
        setStars(s);
    }, []);

    const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
    const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

    const handleDateSelect = (day) => {
        setAnimatingDate(day);
        setNakshatraAnimate(true);
        setTimeout(() => setAnimatingDate(null), 600);
        setTimeout(() => setNakshatraAnimate(false), 700);
        setSelectedDate(day);
        setShowDetails(true);
    };

    const navigate = (dir) => {
        setShowDetails(false);
        setSelectedDate(null);
        let newMonth = currentMonth + dir;
        let newYear = currentYear;
        if (newMonth > 11) { newMonth = 0; newYear++; }
        if (newMonth < 0) { newMonth = 11; newYear--; }
        setCurrentMonth(newMonth);
        setCurrentYear(newYear);
    };

    const daysInMonth = getDaysInMonth(currentYear, currentMonth);
    const firstDay = getFirstDayOfMonth(currentYear, currentMonth);
    const selectedNakshatra = selectedDate
        ? getNakshatraForDate(currentYear, currentMonth, selectedDate)
        : getNakshatraForDate(currentYear, currentMonth, 1);

    const todayKey = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;

    // Get approximate Malayalam month
    const malMonthIndex = ((currentMonth - 4) + 12) % 12;

    return (
        <div style={{
            minHeight: "100vh",
            background: "linear-gradient(160deg, #0a0a1a 0%, #0d1b2a 40%, #1a0a2e 100%)",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            padding: "20px 16px 40px",
            position: "relative",
            overflow: "hidden",
            fontFamily: "'Crimson Pro', Georgia, serif",
        }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@300;400;600;700&family=Noto+Serif+Malayalam:wght@400;600;700&display=swap');

        @keyframes twinkle {
          0% { opacity: 0.2; transform: scale(0.8); }
          100% { opacity: 0.9; transform: scale(1.2); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.5; }
          50% { transform: scale(1.1); opacity: 1; }
        }
        @keyframes starFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-6px) rotate(10deg); }
        }
        @keyframes starSpin {
          0% { transform: scale(0.5) rotate(-180deg); }
          60% { transform: scale(1.3) rotate(15deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        @keyframes nakshatraIn {
          0% { transform: scale(0.8) translateY(10px); opacity: 0; }
          60% { transform: scale(1.05) translateY(-2px); opacity: 1; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
        @keyframes dateSelect {
          0% { transform: scale(1); }
          40% { transform: scale(1.4); }
          70% { transform: scale(0.9); }
          100% { transform: scale(1); }
        }
        @keyframes ripple {
          0% { transform: scale(0); opacity: 0.8; }
          100% { transform: scale(3); opacity: 0; }
        }
        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes orbitRing {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(180,120,255,0.3); }
          50% { box-shadow: 0 0 40px rgba(180,120,255,0.6); }
        }
        .date-cell:hover {
          transform: scale(1.15) !important;
          z-index: 10;
        }
        .nav-btn:hover {
          transform: scale(1.1);
          background: rgba(255,255,255,0.15) !important;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.2); border-radius: 2px; }
      `}</style>

            {/* Background stars */}
            <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
                {stars.map(s => <StarParticle key={s.id} {...s} />)}
            </div>

            {/* Main card */}
            <div style={{
                width: "100%",
                maxWidth: 420,
                position: "relative",
                zIndex: 1,
            }}>
                {/* Header */}
                <div style={{
                    textAlign: "center",
                    marginBottom: 20,
                    animation: "slideUp 0.6s ease-out",
                }}>
                    <div style={{
                        fontSize: 11,
                        letterSpacing: 4,
                        color: "rgba(200,160,255,0.7)",
                        textTransform: "uppercase",
                        marginBottom: 4,
                    }}>Malayalam</div>
                    <div style={{
                        fontFamily: "'Noto Serif Malayalam', serif",
                        fontSize: 28,
                        fontWeight: 700,
                        background: "linear-gradient(135deg, #e8b4ff, #b4d4ff, #ffe4b4)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                        filter: "drop-shadow(0 0 20px rgba(200,160,255,0.5))",
                    }}>
                        നക്ഷത്ര കലണ്ടർ
                    </div>
                    <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginTop: 2 }}>
                        Nakshatra Calendar 2026
                    </div>
                </div>

                {/* Calendar card */}
                <div style={{
                    background: "rgba(255,255,255,0.04)",
                    borderRadius: 28,
                    border: "1px solid rgba(255,255,255,0.1)",
                    backdropFilter: "blur(20px)",
                    overflow: "hidden",
                    boxShadow: "0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)",
                    animation: "glow 3s ease-in-out infinite",
                }}>
                    {/* Month navigator */}
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "20px 20px 16px",
                        borderBottom: "1px solid rgba(255,255,255,0.06)",
                    }}>
                        <button
                            className="nav-btn"
                            onClick={() => navigate(-1)}
                            style={{
                                width: 40, height: 40,
                                borderRadius: "50%",
                                border: "1px solid rgba(255,255,255,0.15)",
                                background: "rgba(255,255,255,0.07)",
                                color: "white",
                                fontSize: 18,
                                cursor: "pointer",
                                transition: "all 0.2s",
                                display: "flex", alignItems: "center", justifyContent: "center",
                            }}>
                            ‹
                        </button>

                        <div style={{ textAlign: "center" }}>
                            <div style={{
                                fontFamily: "'Noto Serif Malayalam', serif",
                                fontSize: 20,
                                fontWeight: 700,
                                color: "white",
                                lineHeight: 1.2,
                            }}>
                                {malayalamMonths[malMonthIndex]}
                            </div>
                            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", letterSpacing: 1 }}>
                                {englishMonths[currentMonth]} {currentYear}
                            </div>
                        </div>

                        <button
                            className="nav-btn"
                            onClick={() => navigate(1)}
                            style={{
                                width: 40, height: 40,
                                borderRadius: "50%",
                                border: "1px solid rgba(255,255,255,0.15)",
                                background: "rgba(255,255,255,0.07)",
                                color: "white",
                                fontSize: 18,
                                cursor: "pointer",
                                transition: "all 0.2s",
                                display: "flex", alignItems: "center", justifyContent: "center",
                            }}>
                            ›
                        </button>
                    </div>

                    {/* Weekday headers */}
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(7, 1fr)",
                        padding: "10px 12px 4px",
                        gap: 2,
                    }}>
                        {weekDays.map((d, i) => (
                            <div key={d} style={{
                                textAlign: "center",
                                fontSize: 10,
                                fontWeight: 600,
                                color: i === 0 ? "#FF6B6B" : i === 6 ? "#7EB8FF" : "rgba(255,255,255,0.4)",
                                letterSpacing: 1,
                                padding: "4px 0",
                            }}>
                                {weekDaysMal[i]}
                            </div>
                        ))}
                    </div>

                    {/* Days grid */}
                    <div style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(7, 1fr)",
                        padding: "4px 12px 16px",
                        gap: 4,
                    }}>
                        {/* Empty cells */}
                        {Array.from({ length: firstDay }, (_, i) => (
                            <div key={`empty-${i}`} />
                        ))}

                        {/* Day cells */}
                        {Array.from({ length: daysInMonth }, (_, i) => {
                            const day = i + 1;
                            const dayKey = `${currentYear}-${currentMonth + 1}-${day}`;
                            const isToday = dayKey === todayKey;
                            const isSelected = selectedDate === day;
                            const isAnimating = animatingDate === day;
                            const special = specialDays[`${currentYear}-${currentMonth + 1}-${day}`];
                            const nakshatra = getNakshatraForDate(currentYear, currentMonth, day);
                            const dayOfWeek = (firstDay + i) % 7;
                            const isSunday = dayOfWeek === 0;
                            const isSaturday = dayOfWeek === 6;

                            return (
                                <div
                                    key={day}
                                    className="date-cell"
                                    onClick={() => handleDateSelect(day)}
                                    style={{
                                        position: "relative",
                                        aspectRatio: "1",
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        borderRadius: 12,
                                        cursor: "pointer",
                                        transition: "transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)",
                                        background: isSelected
                                            ? `linear-gradient(135deg, ${nakshatra.color}88, ${nakshatra.color}44)`
                                            : isToday
                                                ? "rgba(255,255,255,0.12)"
                                                : "transparent",
                                        border: isSelected
                                            ? `1px solid ${nakshatra.color}aa`
                                            : isToday
                                                ? "1px solid rgba(255,255,255,0.25)"
                                                : "1px solid transparent",
                                        animation: isAnimating ? "dateSelect 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)" : "none",
                                        boxShadow: isSelected
                                            ? `0 4px 20px ${nakshatra.color}44, inset 0 1px 0 rgba(255,255,255,0.2)`
                                            : "none",
                                        overflow: "hidden",
                                    }}
                                >
                                    {/* Ripple on select */}
                                    {isAnimating && (
                                        <div style={{
                                            position: "absolute",
                                            width: "100%",
                                            height: "100%",
                                            borderRadius: 12,
                                            background: nakshatra.color,
                                            animation: "ripple 0.5s ease-out forwards",
                                            opacity: 0,
                                        }} />
                                    )}

                                    {/* Nakshatra dot */}
                                    <div style={{
                                        position: "absolute",
                                        top: 3,
                                        right: 3,
                                        width: 4,
                                        height: 4,
                                        borderRadius: "50%",
                                        background: nakshatra.color,
                                        boxShadow: `0 0 4px ${nakshatra.color}`,
                                        animation: "twinkle 2s ease-in-out infinite",
                                        animationDelay: `${day * 0.1}s`,
                                    }} />

                                    <span style={{
                                        fontSize: 15,
                                        fontWeight: isSelected || isToday ? 700 : 400,
                                        color: isSelected
                                            ? "white"
                                            : isSunday
                                                ? "#FF8A8A"
                                                : isSaturday
                                                    ? "#8AB4FF"
                                                    : "rgba(255,255,255,0.85)",
                                        lineHeight: 1,
                                        position: "relative",
                                        zIndex: 1,
                                    }}>
                                        {day}
                                    </span>

                                    {special && (
                                        <div style={{
                                            width: 4,
                                            height: 4,
                                            borderRadius: "50%",
                                            background: "#FFD700",
                                            boxShadow: "0 0 6px #FFD700",
                                            marginTop: 2,
                                            position: "relative",
                                            zIndex: 1,
                                        }} />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Selected date details */}
                {showDetails && selectedDate && (
                    <div style={{
                        marginTop: 16,
                        animation: "slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    }}>
                        {/* Date header */}
                        <div style={{
                            background: "rgba(255,255,255,0.04)",
                            borderRadius: 20,
                            border: "1px solid rgba(255,255,255,0.1)",
                            backdropFilter: "blur(20px)",
                            padding: "16px 20px",
                            marginBottom: 12,
                        }}>
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                                <div>
                                    <div style={{
                                        fontFamily: "'Noto Serif Malayalam', serif",
                                        fontSize: 16,
                                        color: "rgba(255,255,255,0.6)",
                                    }}>
                                        {malayalamMonths[malMonthIndex]} {selectedDate}
                                    </div>
                                    <div style={{
                                        fontSize: 13,
                                        color: "rgba(255,255,255,0.4)",
                                        marginTop: 2,
                                    }}>
                                        {englishMonths[currentMonth]} {selectedDate}, {currentYear}
                                    </div>
                                </div>
                                <div style={{
                                    textAlign: "right",
                                }}>
                                    <div style={{
                                        fontFamily: "'Noto Serif Malayalam', serif",
                                        fontSize: 13,
                                        color: "rgba(255,220,100,0.8)",
                                    }}>
                                        {getTithiForDate(currentYear, currentMonth, selectedDate)}
                                    </div>
                                    <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>
                                        Tithi
                                    </div>
                                </div>
                            </div>

                            {specialDays[`${currentYear}-${currentMonth + 1}-${selectedDate}`] && (
                                <div style={{
                                    marginTop: 10,
                                    padding: "8px 12px",
                                    background: "rgba(255,215,0,0.1)",
                                    borderRadius: 10,
                                    border: "1px solid rgba(255,215,0,0.3)",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 8,
                                }}>
                                    <span style={{ fontSize: 16 }}>🪔</span>
                                    <div>
                                        <div style={{
                                            fontFamily: "'Noto Serif Malayalam', serif",
                                            fontSize: 14,
                                            color: "#FFD700",
                                        }}>
                                            {specialDays[`${currentYear}-${currentMonth + 1}-${selectedDate}`].mal}
                                        </div>
                                        <div style={{ fontSize: 11, color: "rgba(255,215,0,0.6)" }}>
                                            {specialDays[`${currentYear}-${currentMonth + 1}-${selectedDate}`].name}
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Nakshatra display */}
                        <NakshatraDisplay nakshatra={selectedNakshatra} animate={nakshatraAnimate} />

                        {/* All 27 nakshatras mini list */}
                        <div style={{
                            marginTop: 12,
                            background: "rgba(255,255,255,0.03)",
                            borderRadius: 20,
                            border: "1px solid rgba(255,255,255,0.08)",
                            backdropFilter: "blur(20px)",
                            padding: "14px 16px",
                        }}>
                            <div style={{
                                fontSize: 10,
                                letterSpacing: 3,
                                color: "rgba(255,255,255,0.3)",
                                textTransform: "uppercase",
                                marginBottom: 10,
                                textAlign: "center",
                            }}>27 Nakshatras</div>
                            <div style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(3, 1fr)",
                                gap: 6,
                            }}>
                                {nakshatras.map((n, idx) => (
                                    <div
                                        key={n.eng}
                                        style={{
                                            padding: "6px 8px",
                                            borderRadius: 10,
                                            background: n.eng === selectedNakshatra.eng
                                                ? `${n.color}33`
                                                : "rgba(255,255,255,0.03)",
                                            border: `1px solid ${n.eng === selectedNakshatra.eng ? n.color + "66" : "rgba(255,255,255,0.05)"}`,
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 5,
                                            cursor: "default",
                                            transition: "all 0.2s",
                                        }}
                                    >
                                        <span style={{
                                            fontSize: 14,
                                            filter: n.eng === selectedNakshatra.eng ? `drop-shadow(0 0 6px ${n.color})` : "none",
                                            animation: n.eng === selectedNakshatra.eng ? "starFloat 2s ease-in-out infinite" : "none",
                                        }}>
                                            {n.symbol}
                                        </span>
                                        <div>
                                            <div style={{
                                                fontFamily: "'Noto Serif Malayalam', serif",
                                                fontSize: 9,
                                                color: n.eng === selectedNakshatra.eng ? n.color : "rgba(255,255,255,0.5)",
                                                lineHeight: 1.2,
                                            }}>
                                                {n.name}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* Footer hint */}
                {!showDetails && (
                    <div style={{
                        textAlign: "center",
                        marginTop: 16,
                        color: "rgba(255,255,255,0.2)",
                        fontSize: 12,
                        letterSpacing: 1,
                        animation: "float 3s ease-in-out infinite",
                    }}>
                        ✦ Tap a date to reveal its nakshatra ✦
                    </div>
                )}
            </div>
        </div>
    );
}
