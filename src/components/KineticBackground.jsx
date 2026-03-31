import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function KineticBackground() {
    const [squares, setSquares] = useState([]);

    useEffect(() => {
        // Generate random squares on mount
        const initialSquares = Array.from({ length: 15 }).map((_, i) => ({
            id: i,
            size: Math.random() * 60 + 20, // 20px - 80px
            x: Math.random() * 100, // percentage
            delay: Math.random() * -20, // negative delay so they start already moving
            duration: Math.random() * 15 + 15, // 15s - 30s
            rotation: Math.random() * 360,
        }));
        setSquares(initialSquares);
    }, []);

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 10, // Above section backgrounds, below the 50 z-index Navbar
        }}>
            {squares.map((sq) => (
                <motion.div
                    key={sq.id}
                    initial={{
                        y: '-10%',
                        x: `${sq.x}vw`,
                        rotate: sq.rotation,
                        opacity: 0,
                    }}
                    animate={{
                        y: '110vh',
                        rotate: sq.rotation + 360,
                        opacity: [0, 0.4, 0.4, 0],
                    }}
                    transition={{
                        duration: sq.duration,
                        repeat: Infinity,
                        ease: "linear",
                        delay: sq.delay,
                    }}
                    style={{
                        position: 'absolute',
                        width: sq.size,
                        height: sq.size,
                        background: 'rgba(16, 185, 129, 0.05)',
                        border: '1px solid rgba(16, 185, 129, 0.15)',
                        borderRadius: '15%',
                    }}
                />
            ))}
        </div>
    );
}
