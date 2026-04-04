import React, { useRef, useState } from 'react';
import { Bell, AlertTriangle, Info, CheckCircle2, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const broadcasts = [
    {
        id: 1,
        type: 'alert',
        source: 'Delhi Jal Board',
        title: 'Water Supply Disruption',
        time: '2 hours ago',
        desc: 'Pipeline repair in South Delhi. Expect low pressure until 8 PM today.',
        icon: <AlertTriangle style={{ color: '#ef4444', width: '1.25rem', height: '1.25rem' }} />,
        color: '#ef4444',
    },
    {
        id: 2,
        type: 'info',
        source: 'Municipal Corp',
        title: 'New Waste Collection Route',
        time: '5 hours ago',
        desc: 'Ward 45 routes have been optimized. Check the Live Map for updated ETAs.',
        icon: <Info style={{ color: '#3b82f6', width: '1.25rem', height: '1.25rem' }} />,
        color: '#3b82f6',
    },
    {
        id: 3,
        type: 'success',
        source: 'Healthcare Dept',
        title: 'Blood Donation Drive Success',
        time: '1 day ago',
        desc: 'Over 500 units collected at AIIMS. Thank you to all Civic Heroes!',
        icon: <CheckCircle2 style={{ color: '#10b981', width: '1.25rem', height: '1.25rem' }} />,
        color: '#10b981',
    },
    {
        id: 4,
        type: 'info',
        source: 'Traffic Police',
        title: 'Road Closure on Ring Road',
        time: '1 day ago',
        desc: 'Construction from Lajpat Nagar to Ashram. Please use alternate routes.',
        icon: <Info style={{ color: '#f59e0b', width: '1.25rem', height: '1.25rem' }} />,
        color: '#f59e0b',
    },
    {
        id: 5,
        type: 'alert',
        source: 'NDMC',
        title: 'Power Outage Scheduled',
        time: '3 hours ago',
        desc: 'Maintenance work in Connaught Place area. Power will be restored by 6 PM.',
        icon: <AlertTriangle style={{ color: '#ef4444', width: '1.25rem', height: '1.25rem' }} />,
        color: '#ef4444',
    },
];

const marqueeItems = [...broadcasts, ...broadcasts];

export default function BroadcastSlider() {
    const navigate = useNavigate();
    const [readCards, setReadCards] = useState(new Set());
    const [isPaused, setIsPaused] = useState(false);

    const unreadCount = broadcasts.length - readCards.size;

    const handleCardClick = (b) => {
        setReadCards(prev => {
            const next = new Set(prev);
            next.add(b.id);
            return next;
        });
        navigate('/portal/broadcast');
    };

    return (
        <section className="broadcast-section">
            <div className="broadcast-container">
                {/* Left — Header */}
                <div className="broadcast-header">
                    <div className="broadcast-icon-pulse">
                        <Bell style={{ width: '1.25rem', height: '1.25rem', color: '#fff' }} />
                        {unreadCount > 0 && (
                            <span className="broadcast-badge">{unreadCount}</span>
                        )}
                    </div>
                    <div>
                        <h3 className="broadcast-title">
                            City Broadcasts
                            {unreadCount > 0 && (
                                <span className="broadcast-new-pill">{unreadCount} New</span>
                            )}
                        </h3>
                        <p className="broadcast-subtitle">
                            <span className="broadcast-live-dot" />
                            Live Updates
                        </p>
                    </div>
                </div>

                {/* Right — Scrolling Track */}
                <div
                    className="broadcast-track-container"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className={`broadcast-track ${isPaused ? 'paused' : ''}`}>
                        {marqueeItems.map((b, i) => {
                            const isUnread = !readCards.has(b.id);
                            return (
                                <div
                                    key={`broadcast-${b.id}-${i}`}
                                    onClick={() => handleCardClick(b)}
                                    className={`broadcast-card ${isUnread ? 'unread' : ''}`}
                                >
                                    {isUnread && <div className="broadcast-card-new">NEW</div>}
                                    <div className="broadcast-card-glow" style={{
                                        background: `radial-gradient(circle, ${b.color}15 0%, transparent 70%)`,
                                    }} />
                                    <div className="broadcast-card-header">
                                        <div className="broadcast-card-icon" style={{
                                            background: `${b.color}15`,
                                        }}>
                                            {b.icon}
                                        </div>
                                        <div className="broadcast-card-meta">
                                            <div className="broadcast-card-source" style={{ color: b.color }}>{b.source}</div>
                                            <div className="broadcast-card-time">{b.time}</div>
                                        </div>
                                    </div>
                                    <h4 className="broadcast-card-title">{b.title}</h4>
                                    <p className="broadcast-card-desc">{b.desc}</p>
                                    <div className="broadcast-card-action" style={{ color: b.color }}>
                                        View Details <ChevronRight style={{ width: '0.75rem', height: '0.75rem' }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Edge fades */}
            <div className="broadcast-fade-left" />
            <div className="broadcast-fade-right" />
        </section>
    );
}
