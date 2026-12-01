import { STUDIO_ITEMS } from '../../../../data/portfolioData';

/**
 * Studio Content Data
 *
 * Maps Experience, Education, Technical Skills, Competitive Programming,
 * and Certifications cards for Harshit Ranjan's Studio rotating tower.
 */

export const PLATFORM_CONFIG = {
    Experience: {
        color: '#8c6200',
        accentColor: '#b38200',
        icon: '💼',
        label: 'Experience',
        shape: 'monitor',
    },
    Education: {
        color: '#244aca',
        accentColor: '#1b389b',
        icon: '🎓',
        label: 'Education',
        shape: 'tv',
    },
    Skills: {
        color: '#1b7a43',
        accentColor: '#125c30',
        icon: '⚙️',
        label: 'Skills',
        shape: 'monitor',
    },
    Coding: {
        color: '#b44415',
        accentColor: '#8d330d',
        icon: '⚡',
        label: 'DSA & CP',
        shape: 'phone',
    },
    Certifications: {
        color: '#555555',
        accentColor: '#333333',
        icon: '📜',
        label: 'Certifications',
        shape: 'phone',
    },
};

export const CONTENT_DATA = STUDIO_ITEMS.map((item) => ({
    ...item,
    frontTexture: item.texture,
    paintedFrontTexture: item.paintedTexture,
}));

export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter((item) => item.platform === platform);
};

export const getLatestContent = () => {
    return CONTENT_DATA[1] || CONTENT_DATA[0];
};
