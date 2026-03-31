import { useNavigate, useLocation } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

export default function BackButton() {
    const navigate = useNavigate();
    const location = useLocation();

    // Do not show back button on the home page
    if (location.pathname === '/') return null;

    return (
        <button
            onClick={() => navigate('/')}
            style={{
                position: 'fixed',
                bottom: '2rem',
                left: '2rem',
                zIndex: 100,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '3.5rem',
                height: '3.5rem',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(0, 0, 0, 0.05)',
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.12)',
                color: '#1e293b',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px) scale(1.05)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(16, 185, 129, 0.25)';
                e.currentTarget.style.border = '1px solid rgba(16, 185, 129, 0.2)';
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.12)';
                e.currentTarget.style.border = '1px solid rgba(0, 0, 0, 0.05)';
            }}
            title="Go Back"
        >
            <ChevronLeft size={28} strokeWidth={2.5} />
        </button>
    );
}
