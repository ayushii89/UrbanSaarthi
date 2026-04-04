import React, { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function HealthcareFrame({ src, title }) {
    const location = useLocation();
    const { isDark } = useTheme();
    const iframeRef = useRef(null);
    const [loaded, setLoaded] = useState(false);

    const getCitizenName = () => {
        try {
            const data = sessionStorage.getItem('urbansaarthi_citizen');
            return data ? JSON.parse(data).name : '';
        } catch { return ''; }
    };

    const citizenName = getCitizenName();
    const finalSrc = `${src}${src.includes('?') ? '&' : '?'}v=10${citizenName ? `&name=${encodeURIComponent(citizenName)}` : ''}`;

    useEffect(() => {
        window.scrollTo(0, 0);
        setLoaded(false);
    }, [location.pathname]);

    // Send dark mode state to iframe
    const syncTheme = () => {
        if (iframeRef.current?.contentWindow) {
            try {
                iframeRef.current.contentWindow.postMessage(
                    { type: 'theme-change', isDark },
                    '*'
                );
            } catch (e) {
                console.warn('Cross origin theme sync blocked', e);
            }
        }
    };

    useEffect(() => {
        if (loaded) syncTheme();
    }, [isDark, loaded]);

    // Give a fallback timeout just in case onLoad fails
    useEffect(() => {
        const timer = setTimeout(() => {
            setLoaded(true);
            syncTheme();
        }, 1500);
        return () => clearTimeout(timer);
    }, [location.pathname]);

    return (
        <div style={{
            width: '100%',
            height: 'calc(100vh - 130px)',
            paddingTop: '0',
            overflow: 'hidden',
            backgroundColor: isDark ? '#0f172a' : '#f8fafc',
            position: 'relative',
        }}>
            {/* Loading indicator overlay (fades out when loaded) */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: isDark ? '#0f172a' : '#f8fafc',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 10,
                transition: 'opacity 0.4s ease-out',
                opacity: loaded ? 0 : 1,
                pointerEvents: loaded ? 'none' : 'auto'
            }}>
                <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    <div style={{
                        width: '40px',
                        height: '40px',
                        border: `3px solid ${isDark ? '#334155' : '#e2e8f0'}`,
                        borderTopColor: '#10b981',
                        borderRadius: '50%',
                        animation: 'spin 0.8s linear infinite',
                    }} />
                    <p style={{
                        color: isDark ? '#94a3b8' : '#64748b',
                        fontSize: '0.875rem',
                        fontWeight: 500,
                    }}>Connecting to {title}...</p>
                </div>
            </div>

            <iframe
                key={location.pathname} // Mounts explicitly on route change without infinite loop
                ref={iframeRef}
                src={finalSrc}
                title={title}
                onLoad={() => {
                    setLoaded(true);
                    syncTheme();
                }}
                style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    display: 'block',
                }}
                allow="geolocation; camera; microphone"
            />
        </div>
    );
}


