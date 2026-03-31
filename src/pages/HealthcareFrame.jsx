import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function HealthcareFrame({ src, title }) {
    const location = useLocation();

    // Scroll to top when frame loads
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div style={{
            width: '100vw',
            height: 'calc(100vh - 4rem)',
            marginTop: '4rem', // Space for Navbar
            overflow: 'hidden',
            backgroundColor: '#f8fafc' // Fallback
        }}>
            <iframe
                src={`${src}${src.includes('?') ? '&' : '?'}v=6`}
                title={title}
                style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    display: 'block'
                }}
                allow="geolocation"
            />
        </div>
    );
}
