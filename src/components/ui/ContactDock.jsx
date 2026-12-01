import { useState, useEffect } from 'react';
import { useScene } from '../../context/SceneContext';
import { useAchievements } from '../../context/AchievementsContext';
import { PERSON_PROFILE } from '../../data/portfolioData';
import '../../styles/GlobalOverlay.scss';

/**
 * ContactDock — Accessible hand-drawn overlay displayed inside the Contact room.
 * Exposes email, phone, location, all resume links, and the Download Resume button.
 */
const ContactDock = () => {
    const { hasEntered, isInRoom, currentRoom } = useScene();
    const { unlockAchievement } = useAchievements();
    const [collapsed, setCollapsed] = useState(false);

    useEffect(() => {
        if (isInRoom && currentRoom === 'contact') {
            setCollapsed(false);
        }
    }, [isInRoom, currentRoom]);

    if (!hasEntered || !isInRoom || currentRoom !== 'contact') {
        return null;
    }

    const markContacted = () => unlockAchievement('contact_choose');

    if (collapsed) {
        return (
            <div style={{
                position: 'fixed',
                bottom: '1.25rem',
                right: '1.25rem',
                zIndex: 1200,
                pointerEvents: 'auto',
            }}>
                <button
                    type="button"
                    onClick={() => setCollapsed(false)}
                    className="studio-paper-card"
                    style={{
                        padding: '0.6rem 1.1rem',
                        border: '2px solid #1a1a1a',
                        fontFamily: "'Cabin Sketch', cursive",
                        fontWeight: 700,
                        fontSize: '0.95rem',
                        cursor: 'pointer',
                        color: '#1a1a1a',
                    }}
                >
                    Contact &amp; Resume ↗
                </button>
            </div>
        );
    }

    const profileEntries = [
        { label: 'GitHub', href: PERSON_PROFILE.links.github },
        { label: 'LinkedIn', href: PERSON_PROFILE.links.linkedin },
        { label: 'LeetCode', href: PERSON_PROFILE.links.leetcode },
        { label: 'CodeChef', href: PERSON_PROFILE.links.codechef },
        { label: 'Codeforces', href: PERSON_PROFILE.links.codeforces },
    ];

    return (
        <aside
            aria-label="Contact details and resume download"
            className="studio-paper-card"
            style={{
                position: 'fixed',
                bottom: '1.25rem',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 'min(92vw, 680px)',
                padding: '1.1rem 1.35rem',
                border: '2px solid #1a1a1a',
                boxShadow: '6px 8px 0 rgba(0, 0, 0, 0.14)',
                zIndex: 1200,
                fontFamily: "'Cabin Sketch', cursive",
                color: '#1a1a1a',
                pointerEvents: 'auto',
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', marginBottom: '0.55rem' }}>
                <div>
                    <h2 style={{ margin: 0, fontSize: '1.2rem', fontFamily: "'Rubik Scribble', cursive" }}>
                        {PERSON_PROFILE.name}
                    </h2>
                    <p style={{ margin: '0.1rem 0 0 0', fontSize: '0.88rem', color: '#444' }}>
                        {PERSON_PROFILE.location}
                    </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <a
                        href={PERSON_PROFILE.resumeUrl}
                        download="Harshit_Ranjan_Resume.pdf"
                        onClick={markContacted}
                        className="studio-action-button"
                        style={{ padding: '0.45rem 0.9rem', fontSize: '0.9rem' }}
                    >
                        Download Resume (PDF) ⬇
                    </a>
                    <button
                        type="button"
                        onClick={() => setCollapsed(true)}
                        aria-label="Minimize contact card"
                        className="studio-close-btn"
                    >
                        <svg viewBox="0 0 24 24">
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem 1.2rem', fontSize: '0.95rem', marginBottom: '0.65rem' }}>
                <a href={`mailto:${PERSON_PROFILE.email}`} onClick={markContacted} style={{ color: '#1a1a1a', fontWeight: 700 }}>
                    ✉ {PERSON_PROFILE.email}
                </a>
                <a href={PERSON_PROFILE.phoneHref} onClick={markContacted} style={{ color: '#1a1a1a', fontWeight: 700 }}>
                    ☎ {PERSON_PROFILE.phone}
                </a>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {profileEntries.map((item) => (
                    <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={markContacted}
                        style={{
                            padding: '0.28rem 0.7rem',
                            border: '1.5px solid #1a1a1a',
                            borderRadius: '999px',
                            backgroundColor: '#fafafa',
                            color: '#1a1a1a',
                            fontSize: '0.84rem',
                            fontWeight: 700,
                            textDecoration: 'none',
                        }}
                    >
                        {item.label} ↗
                    </a>
                ))}
            </div>
        </aside>
    );
};

export default ContactDock;
