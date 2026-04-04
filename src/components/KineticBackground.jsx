/**
 * KineticBackground — Pure CSS floating squares.
 * Uses CSS @keyframes instead of framer-motion to avoid
 * per-frame JS calculations for 8 elements.
 */
export default function KineticBackground() {
    return (
        <div className="kinetic-bg" aria-hidden="true">
            {/* 8 CSS-animated squares — half the original 15, pure CSS */}
            <div className="kinetic-square" style={{ width: 40, height: 40, left: '8%',  animationDuration: '22s', animationDelay: '-3s' }} />
            <div className="kinetic-square" style={{ width: 60, height: 60, left: '22%', animationDuration: '28s', animationDelay: '-8s' }} />
            <div className="kinetic-square" style={{ width: 30, height: 30, left: '35%', animationDuration: '18s', animationDelay: '-12s' }} />
            <div className="kinetic-square" style={{ width: 50, height: 50, left: '50%', animationDuration: '25s', animationDelay: '-5s' }} />
            <div className="kinetic-square" style={{ width: 35, height: 35, left: '65%', animationDuration: '20s', animationDelay: '-15s' }} />
            <div className="kinetic-square" style={{ width: 55, height: 55, left: '78%', animationDuration: '30s', animationDelay: '-9s' }} />
            <div className="kinetic-square" style={{ width: 25, height: 25, left: '88%', animationDuration: '24s', animationDelay: '-18s' }} />
            <div className="kinetic-square" style={{ width: 45, height: 45, left: '95%', animationDuration: '26s', animationDelay: '-1s' }} />
        </div>
    );
}
