// Star particle component
export default function StarParticle({ x, y, size, delay, color }) {
    return (
        <div
            style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                width: size,
                height: size,
                borderRadius: "50%",
                background: color,
                boxShadow: `0 0 ${size * 2}px ${color}`,
                animation: `twinkle ${1.5 + delay}s ease-in-out infinite alternate`,
                animationDelay: `${delay}s`,
                opacity: 0.7,
                pointerEvents: "none",
            }}
        />
    );
}
