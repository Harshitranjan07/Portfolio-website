import { useScene } from '../../context/SceneContext';
import {
    PERSON_PROFILE,
    GALLERY_PROJECTS,
    STUDIO_ITEMS,
    ABOUT_AWARDS_PLACEHOLDER,
    EDUCATION_ENTRIES,
    SKILL_CATEGORIES,
} from '../../data/portfolioData';
import '../../styles/ScreenReaderOverlay.scss';

/**
 * ScreenReaderOverlay — Accessibility DOM layer
 *
 * Visually hidden semantic navigation mirror for screen readers and keyboard navigation.
 */
const ScreenReaderOverlay = () => {
    const { hasEntered, isInRoom, currentRoom, teleportTo, requestExit } = useScene();

    const projects = GALLERY_PROJECTS;
    const studio = STUDIO_ITEMS;
    const awards = ABOUT_AWARDS_PLACEHOLDER;

    return (
        <div className="sr-overlay" role="complementary" aria-label="Accessible navigation for 3D portfolio">
            <a href="#sr-main-nav" className="sr-only sr-focusable">
                Skip to accessible navigation
            </a>

            <nav id="sr-main-nav" className="sr-only" aria-label="Portfolio rooms">
                <h1>{PERSON_PROFILE.name} — {PERSON_PROFILE.title} Portfolio</h1>
                <h2>Portfolio Navigation</h2>

                {!hasEntered && (
                    <p>
                        Welcome to {PERSON_PROFILE.name}&apos;s interactive 3D portfolio. Press Enter or click the entrance doors to enter.
                    </p>
                )}

                {hasEntered && !isInRoom && (
                    <>
                        <p>You are in the 3D corridor. Choose a room to explore:</p>
                        <ul>
                            <li>
                                <button onClick={() => teleportTo('about')} type="button">
                                    About — Bio, education, and interactive skills
                                </button>
                            </li>
                            <li>
                                <button onClick={() => teleportTo('gallery')} type="button">
                                    The Gallery — Selected and featured engineering projects
                                </button>
                            </li>
                            <li>
                                <button onClick={() => teleportTo('contact')} type="button">
                                    Contact — Email, links, and resume download
                                </button>
                            </li>
                            <li>
                                <button onClick={() => teleportTo('studio')} type="button">
                                    The Studio — Experience, skills, education, and certifications
                                </button>
                            </li>
                        </ul>
                    </>
                )}

                {hasEntered && isInRoom && (
                    <>
                        <p>
                            You are in the {currentRoom === 'about' ? 'About' :
                                currentRoom === 'gallery' ? 'Gallery' :
                                    currentRoom === 'contact' ? 'Contact' :
                                        currentRoom === 'studio' ? 'Studio' : currentRoom} room.
                        </p>
                        <button onClick={requestExit} type="button">
                            Go back to corridor
                        </button>

                        {currentRoom === 'about' && (
                            <div aria-label="About room content">
                                <h3>About {PERSON_PROFILE.name}</h3>
                                <p>{PERSON_PROFILE.summary}</p>
                                <h4>Skills &amp; Tech Stack</h4>
                                <ul>
                                    {SKILL_CATEGORIES.map((cat) => (
                                        <li key={cat.id}>
                                            <strong>{cat.label}:</strong> {cat.items.join(', ')}
                                        </li>
                                    ))}
                                </ul>
                                {awards?.sotd?.items && (
                                    <section>
                                        <h4>{awards.sotd.title}</h4>
                                        <ul>
                                            {awards.sotd.items.map((a, i) => (
                                                <li key={i}>{a.label} ({a.date})</li>
                                            ))}
                                        </ul>
                                    </section>
                                )}
                            </div>
                        )}

                        {currentRoom === 'gallery' && (
                            <div aria-label="Gallery room content">
                                <h3>Projects</h3>
                                <p>Inspect engineering project cards, view tech tags, and open GitHub repositories or live demos.</p>
                                <ul>
                                    {projects.map((p) => (
                                        <li key={p.id}>
                                            <h4>{p.title} — {p.subtitle}</h4>
                                            <p>{p.description}</p>
                                            {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noopener noreferrer">{p.title} GitHub</a>}
                                            {p.url && p.url !== p.githubUrl && (
                                                <a href={p.url} target="_blank" rel="noopener noreferrer">{p.liveLabel || 'Live Demo'}</a>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {currentRoom === 'contact' && (
                            <div aria-label="Contact room content">
                                <h3>Contact &amp; Links</h3>
                                <p>Location: {PERSON_PROFILE.location}</p>
                                <ul>
                                    <li><a href={`mailto:${PERSON_PROFILE.email}`}>Email: {PERSON_PROFILE.email}</a></li>
                                    <li><a href={PERSON_PROFILE.phoneHref}>Phone: {PERSON_PROFILE.phone}</a></li>
                                    <li><a href={PERSON_PROFILE.resumeUrl} download="Harshit_Ranjan_Resume.pdf">Download Resume (PDF)</a></li>
                                    {Object.entries(PERSON_PROFILE.links).map(([label, href]) => (
                                        <li key={label}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {currentRoom === 'studio' && (
                            <div aria-label="Studio room content">
                                <h3>Experience, Skills, Education &amp; Certifications</h3>
                                <ul>
                                    {studio.map((s) => (
                                        <li key={s.id}>
                                            <h4>{s.title} ({s.platform})</h4>
                                            <p>{s.description}</p>
                                        </li>
                                    ))}
                                </ul>
                                <h4>Education</h4>
                                <ul>
                                    {EDUCATION_ENTRIES.map((edu) => (
                                        <li key={edu.id}>{edu.degree} — {edu.institution} ({edu.status})</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <h3>Quick Navigation</h3>
                        <ul>
                            {currentRoom !== 'about' && (
                                <li><button onClick={() => teleportTo('about')} type="button">Go to About</button></li>
                            )}
                            {currentRoom !== 'gallery' && (
                                <li><button onClick={() => teleportTo('gallery')} type="button">Go to Gallery</button></li>
                            )}
                            {currentRoom !== 'contact' && (
                                <li><button onClick={() => teleportTo('contact')} type="button">Go to Contact</button></li>
                            )}
                            {currentRoom !== 'studio' && (
                                <li><button onClick={() => teleportTo('studio')} type="button">Go to Studio</button></li>
                            )}
                        </ul>
                    </>
                )}
            </nav>

            <div aria-live="polite" aria-atomic="true" className="sr-only">
                {isInRoom && `Entered ${currentRoom} room`}
            </div>
        </div>
    );
};

export default ScreenReaderOverlay;
