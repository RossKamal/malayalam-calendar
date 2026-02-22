// Animated Nakshatra Symbol
export default function NakshatraDisplay({ nakshatra, animate }) {
    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            padding: "16px 20px",
            background: `linear-gradient(135deg, ${nakshatra.color}22, ${nakshatra.color}44)`,
            borderRadius: 20,
            border: `1px solid ${nakshatra.color}66`,
            position: "relative",
            overflow: "hidden",
            animation: animate ? "nakshatraIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)" : "none",
        }}>
            {/* Glow ring */}
            <div style={{
                position: "absolute",
                inset: -20,
                background: `radial-gradient(circle, ${nakshatra.color}22 0%, transparent 70%)`,
                animation: "pulse 2s ease-in-out infinite",
                pointerEvents: "none",
            }} />
            <div style={{
                fontSize: 42,
                animation: animate ? "starSpin 0.6s ease-out" : "starFloat 3s ease-in-out infinite",
                filter: `drop-shadow(0 0 12px ${nakshatra.color})`,
                position: "relative",
                zIndex: 1,
            }}>
                {nakshatra.symbol}
            </div>
            <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
                <div style={{
                    fontFamily: "'Noto Serif Malayalam', serif",
                    fontSize: 20,
                    fontWeight: 700,
                    color: nakshatra.color,
                    textShadow: `0 0 20px ${nakshatra.color}88`,
                    letterSpacing: 1,
                }}>
                    {nakshatra.name}
                </div>
                <div style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.6)",
                    fontFamily: "'Crimson Pro', serif",
                    letterSpacing: 2,
                    textTransform: "uppercase",
                    marginTop: 2,
                }}>
                    {nakshatra.eng}
                </div>
            </div>
        </div>
    );
}
