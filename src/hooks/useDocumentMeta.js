import { useEffect, useRef } from 'react';
import { useScene } from '../context/SceneContext';

/**
 * useDocumentMeta — Dynamic Meta Tags & Virtual Routing (History API)
 * 
 * Updates the browser URL, page title, and meta description
 * whenever the user enters/exits a 3D room. Also handles the
 * browser back/forward buttons for seamless navigation.
 */

const ROOM_META = {
    null: {
        path: '/',
        title: 'Harshit Ranjan | Full-Stack & AI/ML Developer — 3D Portfolio',
        description:
            'Interactive 3D developer portfolio of Harshit Ranjan, a 2nd-year B.Tech Computer Science (AI/ML) student building full-stack MERN/Node.js web apps and native Kotlin Android applications.',
    },
    about: {
        path: '/about',
        title: 'About Me — Harshit Ranjan Portfolio',
        description:
            'Learn about Harshit Ranjan — 2nd-year B.Tech CSE (AI/ML) student at Mirai School of Technology specializing in full-stack Node.js, Express, MongoDB, Kotlin Android, and C++ DSA.',
    },
    gallery: {
        path: '/gallery',
        title: 'Projects Gallery — Harshit Ranjan Portfolio',
        description:
            'Explore Harshit Ranjan’s engineering projects: ORAEL, BRIO (Kotlin Android), BuyWise, Shop Inventory Stock Management System (MERN), and MeterRead.',
    },
    studio: {
        path: '/studio',
        title: 'Dev Lab (Skills, Education & Career) — Harshit Ranjan Portfolio',
        description:
            'View Harshit Ranjan’s technical skills (C++, JavaScript, Python, Kotlin, Node.js, Express, MongoDB, React), education, competitive programming links, and internship availability.',
    },
    contact: {
        path: '/contact',
        title: 'Contact & Resume — Harshit Ranjan Portfolio',
        description:
            'Get in touch with Harshit Ranjan via email (ara.harshitraj@gmail.com), GitHub, LinkedIn, LeetCode, CodeChef, Codeforces, or download his resume PDF.',
    },
};

// Map URL paths back to room IDs for deep linking
const PATH_TO_ROOM = {
    '/': null,
    '/about': 'about',
    '/gallery': 'gallery',
    '/studio': 'studio',
    '/contact': 'contact',
};

/**
 * Returns the room ID that the initial URL points to (for deep linking).
 * Call this once at app startup to determine if we need to auto-teleport.
 */
export function getInitialRoomFromUrl() {
    const path = window.location.pathname.replace(/\/+$/, '') || '/';
    return PATH_TO_ROOM[path] !== undefined ? PATH_TO_ROOM[path] : null;
}

export function useDocumentMeta() {
    const { currentRoom, teleportTo, hasEntered } = useScene();
    const isHandlingPopState = useRef(false);
    const lastPushedRoom = useRef(undefined); // Track what we last pushed to avoid duplicates

    // Update document meta and URL when room changes
    useEffect(() => {
        const roomKey = currentRoom === null ? 'null' : currentRoom;
        const meta = ROOM_META[roomKey] || ROOM_META['null'];

        // Update the page title
        document.title = meta.title;

        // Update meta description
        const descTag = document.querySelector('meta[name="description"]');
        if (descTag) {
            descTag.setAttribute('content', meta.description);
        }

        // Update OG meta tags
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', meta.title);

        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (ogDesc) ogDesc.setAttribute('content', meta.description);

        const origin = typeof window !== 'undefined' && window.location?.origin ? window.location.origin : '';
        const fullUrl = origin ? `${origin}${meta.path}` : meta.path;

        const ogUrl = document.querySelector('meta[property="og:url"]');
        if (ogUrl) ogUrl.setAttribute('content', fullUrl);

        // Update canonical link if present in document
        const canonicalTag = document.querySelector('link[rel="canonical"]');
        if (canonicalTag) {
            canonicalTag.setAttribute('href', fullUrl);
        }

        // Push to browser history (only if not handling a popstate event and room actually changed)
        if (!isHandlingPopState.current && lastPushedRoom.current !== currentRoom) {
            // Use replaceState for the very first load, pushState for subsequent navigations
            if (lastPushedRoom.current === undefined) {
                window.history.replaceState({ room: currentRoom }, '', meta.path);
            } else {
                window.history.pushState({ room: currentRoom }, '', meta.path);
            }
            lastPushedRoom.current = currentRoom;
        }

        isHandlingPopState.current = false;
    }, [currentRoom]);

    // Handle browser back/forward buttons
    useEffect(() => {
        const handlePopState = (event) => {
            isHandlingPopState.current = true;
            const targetRoom = event.state?.room ?? null;
            lastPushedRoom.current = targetRoom;

            if (targetRoom === null) {
                // Going back to corridor — we don't teleport, just need to trigger exit
                // The SceneContext requestExit will handle the animation
                // For now, we update meta immediately
                const meta = ROOM_META['null'];
                document.title = meta.title;
            } else if (hasEntered) {
                // Teleport to the target room
                teleportTo(targetRoom);
            }
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, [teleportTo, hasEntered]);
}
