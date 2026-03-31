import React, { useState, useEffect } from 'react';

const LiveClock = ({ className = '' }) => {
    const [timeStr, setTimeStr] = useState('Loading IST...');

    useEffect(() => {
        const updateClock = () => {
            const now = new Date();
            const options = {
                timeZone: 'Asia/Kolkata',
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: true
            };

            try {
                const formatter = new Intl.DateTimeFormat('en-IN', options);
                setTimeStr(`${formatter.format(now)} (IST)`);
            } catch (e) {
                // Fallback for older browsers
                setTimeStr(`${now.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} (IST)`);
            }
        };

        updateClock(); // Initial call
        const intervalId = setInterval(updateClock, 1000);

        return () => clearInterval(intervalId);
    }, []);

    return (
        <div className={`text-xs text-slate-500 font-medium ${className}`}>
            {timeStr}
        </div>
    );
};

export default LiveClock;
