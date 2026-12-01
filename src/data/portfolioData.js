/**
 * Centralized portfolio data derived from Harshit Ranjan's resume.
 * Shared across the 3D scene components, accessibility layer, and Vite SEO plugin.
 * Keep pure ES module syntax without browser-only globals so Node build scripts can import it.
 */

export const SITE_METADATA = {
    siteName: 'Harshit Ranjan — 3D Developer Portfolio',
    title: 'Harshit Ranjan | Full-Stack & AI/ML Developer — 3D Portfolio',
    description:
        'Interactive 3D developer portfolio of Harshit Ranjan, a 2nd-year B.Tech Computer Science (AI/ML) student building full-stack MERN/Node.js web apps and native Kotlin Android applications.',
    keywords:
        'Harshit Ranjan, Full-Stack Developer, MERN Developer, Node.js, React, MongoDB, Express, Kotlin Android, C++ DSA, AI ML Student, Mirai School of Technology, Developer Portfolio',
    author: 'Harshit Ranjan',
    locale: 'en_US',
    // Set VITE_SITE_URL at build/deploy time once a production domain is assigned.
    siteUrl:
        (typeof process !== 'undefined' && process.env?.VITE_SITE_URL) ||
        '',
    ogImagePath: '/og-image.webp',
    resumePath: '/Harshit_Ranjan_Resume.pdf',
};

export const PERSON_PROFILE = {
    name: 'Harshit Ranjan',
    shortName: 'Harshit',
    heroLetters: ['H', 'A', 'R', 'S', 'H', 'I', 'T'],
    heroTagline: ['<', 'full-stack', '& ai/ml dev', '/>'],
    title: 'Full-Stack & AI/ML Developer',
    headline: '2nd-Year B.Tech Computer Science (AI/ML) Student',
    location: 'Delhi NCR (201015), India',
    email: 'ara.harshitraj@gmail.com',
    phone: '+91 97981 68389',
    phoneHref: 'tel:+919798168389',
    resumeUrl: '/Harshit_Ranjan_Resume.pdf',
    summary:
        '2nd-year B.Tech Computer Science (AI/ML) student with hands-on experience building full-stack web applications using Node.js, Express, and MongoDB alongside native Android development in Kotlin. Proficient in Data Structures and Algorithms in C++, database schema design, and RESTful API architecture. Seeking a Web Development / Full-Stack Internship to apply practical project experience and grow as a software engineer.',
    links: {
        github: 'https://github.com/Harshitranjan07',
        linkedin: 'https://www.linkedin.com/in/harshit-ranjan-8ba8a2381/',
        leetcode: 'https://leetcode.com/u/harshit_ranjan_07/',
        codechef: 'https://www.codechef.com/users/harshit_07h',
        codeforces: 'https://codeforces.com/profile/_Harshit007',
    },
};

export const SKILL_CATEGORIES = [
    {
        id: 'languages',
        label: 'Languages',
        items: ['C++ (STL)', 'JavaScript', 'Python', 'Kotlin', 'HTML5', 'CSS3'],
    },
    {
        id: 'backend-databases',
        label: 'Backend & Databases',
        items: [
            'Node.js',
            'Express.js',
            'MongoDB',
            'RESTful Routing',
            'Schema Design',
            'CRUD Operations',
            'Database Connectivity',
        ],
    },
    {
        id: 'frontend-analytics',
        label: 'Frontend & Analytics',
        items: [
            'React.js (Vite)',
            'EJS',
            'Responsive UI Design',
            'NumPy',
            'Pandas',
            'Matplotlib',
            'Seaborn',
        ],
    },
    {
        id: 'tools',
        label: 'Developer Tools',
        items: ['Git', 'GitHub', 'VS Code'],
    },
];

export const GALLERY_PROJECTS = [
    {
        id: 'orael',
        title: 'ORAEL',
        subtitle: 'Time Growth Companion',
        badge: 'MAJOR PROJECT',
        summary:
            'Time-blocked calendar scheduling & goal-analysis workspace with immutable routine versioning and punctuality metrics.',
        description:
            'Engineered a personal time-management and goal-analysis workspace integrating time-blocked calendar scheduling with bounded recurrence rules and immutable routine versioning. Built milestone-attributed goal progress tracking with real-timestamp punctuality metrics comparing planned schedules against actual execution.',
        highlights: [
            'Integrates time-blocked calendar scheduling with bounded recurrence rules and immutable routine versioning.',
            'Tracks milestone-attributed goal progress with real-timestamp punctuality metrics comparing planned schedules against actual execution.',
        ],
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Time-Block Scheduling', 'Goal Analytics'],
        url: 'https://harshitranjan07.github.io/ORAEL-Time-Growth-Companion/',
        githubUrl: 'https://github.com/Harshitranjan07/ORAEL-Time-Growth-Companion',
        liveLabel: 'Live Demo',
        techStack: [
            '/textures/gallery/htmllogo.webp',
            '/textures/gallery/csslogo.webp',
            '/textures/gallery/jslogo.webp',
            '/textures/gallery/netlifylogo.webp',
        ],
        front: '/textures/gallery/orael_front.webp',
        painted: '/textures/gallery/orael_front_painted.webp',
    },
    {
        id: 'brio',
        title: 'BRIO',
        subtitle: 'Confidence in Every Conversation',
        badge: 'MAJOR PROJECT',
        summary:
            'Privacy-first native Kotlin Android app safeguarding users against psychological manipulation and voice call fraud.',
        description:
            'Developed a privacy-first native Android application in Kotlin designed to protect everyday mobile users from psychological manipulation and voice call fraud, focusing on client-side safeguarding and clear user alerts during real-world voice interactions.',
        highlights: [
            'Built natively in Kotlin with privacy-first architecture protecting everyday mobile users against psychological manipulation and voice call fraud.',
            'Delivers client-side safeguarding and clear real-time alerts preserving privacy during real-world voice interactions.',
        ],
        tags: ['Kotlin', 'Android Development', 'Privacy-First Architecture', 'Client-Side Safeguarding'],
        url: 'https://harshitranjan07.github.io/BRIO-Confidence-in-every-conversation/',
        githubUrl: 'https://github.com/Harshitranjan07/BRIO-Confidence-in-every-conversation',
        liveLabel: 'Download App',
        techStack: [
            '/textures/gallery/kotlinlogo.webp',
            '/textures/gallery/androidlogo.webp',
            '/textures/gallery/privacylogo.webp',
            '/textures/gallery/githublogo.webp',
        ],
        front: '/textures/gallery/brio_front.webp',
        painted: '/textures/gallery/brio_front_painted.webp',
    },
    {
        id: 'buywise',
        title: 'BUYWISE',
        subtitle: 'Your Smart Shopping Companion',
        badge: 'MAJOR PROJECT',
        summary:
            'AI-powered e-commerce price & discovery platform comparing Amazon India, Flipkart, Myntra, Croma, Reliance Digital & Tata CLiQ.',
        description:
            'Built a full-stack AI-powered shopping intelligence platform helping consumers avoid overpaying across Amazon India, Flipkart, Myntra, Croma, Reliance Digital, and Tata CLiQ via dual discovery workflows: searching by product name or pasting direct store URLs.',
        highlights: [
            'Eliminates overpaying across Amazon India, Flipkart, Myntra, Croma, Reliance Digital, and Tata CLiQ.',
            'Features dual discovery workflows: search by product name across categories or paste direct store URLs for instant comparison.',
        ],
        tags: ['Full-Stack Web', 'AI Shopping Intelligence', 'Real-Time Comparison', 'Responsive UI'],
        url: 'https://harshitranjan07.github.io/BuyWise-Your-Smart-Shopping-Companion./',
        githubUrl: 'https://github.com/Harshitranjan07/BuyWise-Your-Smart-Shopping-Companion.',
        liveLabel: 'Live Demo',
        techStack: [
            '/textures/gallery/reactlogo.webp',
            '/textures/gallery/jslogo.webp',
            '/textures/gallery/csslogo.webp',
            '/textures/gallery/ailogo.webp',
        ],
        front: '/textures/gallery/buywise_front.webp',
        painted: '/textures/gallery/buywise_front_painted.webp',
    },
    {
        id: 'shop-inventory',
        title: 'SHOP INVENTORY',
        subtitle: 'Stock Management System',
        badge: 'MERN STACK',
        summary:
            'MERN stack web app for products, suppliers, Stock-In restocks, Stock-Out sales, low-stock alerts & daily analytics.',
        description:
            'Full-stack MERN web application built for shop owners and staff to manage products, suppliers, Stock-In restocks, Stock-Out sales, low-stock alerts, and daily performance analytics.',
        highlights: [
            'End-to-end MERN inventory management across MongoDB Atlas, Express.js, React.js (Vite), and Node.js.',
            'Tracks suppliers, Stock-In restocks, Stock-Out sales, automated low-stock alerts, and daily analytics.',
        ],
        tags: ['MongoDB Atlas', 'Express.js', 'React.js (Vite)', 'Node.js'],
        url: 'https://shop-inventory-stock-management-sys-woad.vercel.app/login',
        githubUrl: 'https://github.com/Harshitranjan07/Shop-Inventory-Stock-Management-System',
        liveLabel: 'Live Demo',
        techStack: [
            '/textures/gallery/mongodblogo.webp',
            '/textures/gallery/expresslogo.webp',
            '/textures/gallery/reactlogo.webp',
            '/textures/gallery/nodelogo.webp',
        ],
        front: '/textures/gallery/inventory_front.webp',
        painted: '/textures/gallery/inventory_front_painted.webp',
    },
    {
        id: 'meterread',
        title: 'METERREAD',
        subtitle: 'Smart Meter Reading App',
        badge: 'PROJECT',
        summary:
            'Utility data logging & consumption review app for analyzing historical meter readings across custom time windows.',
        description:
            'Smart meter reading application enabling users to log, review, and analyze historical meter readings and usage data over custom time periods. Note: Live Demo URL placeholder — see TODO_CONTENT.md.',
        highlights: [
            'Enables users to log, review, and analyze historical utility meter readings.',
            'Supports consumption review across custom time periods. (Placeholder: add live deployment link when hosted.)',
        ],
        tags: ['Utility Data Logging', 'Consumption Review'],
        url: 'https://github.com/Harshitranjan07/MeterRead',
        githubUrl: 'https://github.com/Harshitranjan07/MeterRead',
        liveLabel: null,
        isLiveUrlPlaceholder: true,
        techStack: [
            '/textures/gallery/jslogo.webp',
            '/textures/gallery/htmllogo.webp',
            '/textures/gallery/csslogo.webp',
            '/textures/gallery/githublogo.webp',
        ],
        front: '/textures/gallery/meterread_front.webp',
        painted: '/textures/gallery/meterread_front_painted.webp',
    },
];

export const EDUCATION_ENTRIES = [
    {
        id: 'edu-btech',
        degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
        institution: 'Mirai School of Technology',
        status: '2nd Year — Pursuing',
    },
    {
        id: 'edu-xii',
        degree: 'Senior Secondary (Class XII)',
        institution: 'National Institute of Open Schooling (NIOS)',
        status: '2024',
    },
    {
        id: 'edu-x',
        degree: 'Secondary (Class X)',
        institution: 'Central Board of Secondary Education (CBSE)',
        status: '2022',
    },
];

export const STUDIO_ITEMS = [
    {
        id: 'exp-placeholder',
        platform: 'Experience',
        device: 'monitor',
        title: 'Work Experience & Internships (Placeholder)',
        description:
            'Placeholder: No formal internships or prior jobs are listed on the resume yet. Actively seeking a Web Development / Full-Stack Internship to apply Node.js, Express, MongoDB, React, and Kotlin project skills. See TODO_CONTENT.md.',
        date: 'Seeking Internship',
        url: PERSON_PROFILE.resumeUrl,
        texture: '/textures/studio/experience_placeholder.webp',
        paintedTexture: '/textures/studio/experience_placeholder_painted.webp',
        isPlaceholder: true,
    },
    {
        id: 'edu-btech-card',
        platform: 'Education',
        device: 'tv',
        title: 'B.Tech CSE (AI & ML) — Mirai School of Technology',
        description:
            'Currently in 2nd Year pursuing Bachelor of Technology in Computer Science & Engineering specializing in Artificial Intelligence & Machine Learning.',
        date: 'Pursuing (2nd Year)',
        url: PERSON_PROFILE.resumeUrl,
        texture: '/textures/studio/education_btech.webp',
        paintedTexture: '/textures/studio/education_btech_painted.webp',
    },
    {
        id: 'edu-schooling-card',
        platform: 'Education',
        device: 'phone',
        title: 'Senior Secondary (NIOS 2024) & Secondary (CBSE 2022)',
        description:
            'Completed Senior Secondary (Class XII) via National Institute of Open Schooling (NIOS) in 2024 and Secondary (Class X) via Central Board of Secondary Education (CBSE) in 2022.',
        date: '2022 – 2024',
        url: PERSON_PROFILE.resumeUrl,
        texture: '/textures/studio/education_school.webp',
        paintedTexture: '/textures/studio/education_school_painted.webp',
    },
    {
        id: 'skills-languages',
        platform: 'Skills',
        device: 'monitor',
        title: 'Programming Languages — C++ (STL), JS, Python, Kotlin',
        description:
            'Core languages listed on resume: C++ (STL) for Data Structures & Algorithms, JavaScript, Python, Kotlin for native Android, HTML5, and CSS3.',
        date: 'Core Stack',
        url: PERSON_PROFILE.links.github,
        texture: '/textures/studio/skills_languages.webp',
        paintedTexture: '/textures/studio/skills_languages_painted.webp',
    },
    {
        id: 'skills-backend',
        platform: 'Skills',
        device: 'tv',
        title: 'Backend & Databases — Node.js, Express, MongoDB',
        description:
            'Hands-on backend engineering with Node.js, Express.js, and MongoDB: RESTful Routing, Database Schema Design, CRUD Operations, and Database Connectivity.',
        date: 'Backend Stack',
        url: 'https://github.com/Harshitranjan07/Shop-Inventory-Stock-Management-System',
        texture: '/textures/studio/skills_backend.webp',
        paintedTexture: '/textures/studio/skills_backend_painted.webp',
    },
    {
        id: 'skills-frontend-ml',
        platform: 'Skills',
        device: 'monitor',
        title: 'Frontend, Analytics & Tools — React, EJS, NumPy, Pandas',
        description:
            'UI & Analytics toolkit: EJS, React.js (Vite), Responsive UI Design, NumPy, Pandas, Matplotlib, Seaborn, and Git / GitHub / VS Code workflow.',
        date: 'Frontend & Data',
        url: PERSON_PROFILE.links.github,
        texture: '/textures/studio/skills_frontend.webp',
        paintedTexture: '/textures/studio/skills_frontend_painted.webp',
    },
    {
        id: 'cp-dsa',
        platform: 'Coding',
        device: 'phone',
        title: 'Competitive Programming — LeetCode, CodeChef, Codeforces',
        description:
            'Actively practicing Data Structures & Algorithms in C++ (STL) across LeetCode (harshit_ranjan_07), CodeChef (harshit_07h), and Codeforces (_Harshit007).',
        date: 'C++ (STL) DSA',
        url: PERSON_PROFILE.links.leetcode,
        texture: '/textures/studio/cp_dsa.webp',
        paintedTexture: '/textures/studio/cp_dsa_painted.webp',
    },
    {
        id: 'cert-placeholder',
        platform: 'Certifications',
        device: 'phone',
        title: 'Certifications (Placeholder)',
        description:
            'Placeholder: No formal certifications are listed on the current resume. Add verified courses, cloud badges, or hackathon certificates here and update TODO_CONTENT.md.',
        date: 'Placeholder',
        url: PERSON_PROFILE.links.linkedin,
        texture: '/textures/studio/certifications_placeholder.webp',
        paintedTexture: '/textures/studio/certifications_placeholder_painted.webp',
        isPlaceholder: true,
    },
];

export const ABOUT_AWARDS_PLACEHOLDER = {
    sotd: {
        title: 'Honors & Awards (Placeholder)',
        subtitle: 'No formal awards listed in resume — see TODO_CONTENT.md',
        items: [
            {
                label: 'Placeholder: Add verified awards, hackathon wins, or honors',
                date: 'From TODO_CONTENT.md',
                image: '/textures/about/awards_placeholder.webp',
                url: null,
            },
        ],
    },
};

export const FAQ_ITEMS = [
    {
        question: 'Who is Harshit Ranjan?',
        answer:
            'Harshit Ranjan is a 2nd-year B.Tech Computer Science (AI/ML) student at Mirai School of Technology based in Delhi NCR, India, specializing in full-stack web applications (Node.js, Express, MongoDB, React) and native Android development in Kotlin.',
    },
    {
        question: 'What technologies does Harshit Ranjan work with?',
        answer:
            'Languages include C++ (STL), JavaScript, Python, Kotlin, HTML5, and CSS3; backend tools include Node.js, Express.js, and MongoDB; frontend and analytics tools include React.js, EJS, NumPy, Pandas, Matplotlib, and Seaborn.',
    },
    {
        question: 'What are Harshit Ranjan’s featured projects?',
        answer:
            'Major projects include ORAEL (Time Growth Companion), BRIO (Privacy-First Kotlin Android Voice-Call Safeguarding App), BuyWise (AI-Powered E-Commerce Comparison Platform), plus Shop Inventory Stock Management System (MERN) and MeterRead.',
    },
    {
        question: 'How can I contact Harshit Ranjan or download his resume?',
        answer:
            'Email ara.harshitraj@gmail.com, call +91 97981 68389, connect via GitHub (Harshitranjan07) or LinkedIn, or download Harshit_Ranjan_Resume.pdf directly from the Contact room.',
    },
];

export const ABOUT_BALLOON_SKILLS = [
    { key: 'cpp', label: 'C++ (STL)', texture: '/textures/about/balloon_cpp.webp', painted: '/textures/about/balloon_cpp_painted.webp' },
    { key: 'js', label: 'JavaScript', texture: '/textures/about/balloon_js.webp', painted: '/textures/about/balloon_js_painted.webp' },
    { key: 'python', label: 'Python', texture: '/textures/about/balloon_python.webp', painted: '/textures/about/balloon_python_painted.webp' },
    { key: 'kotlin', label: 'Kotlin', texture: '/textures/about/balloon_kotlin.webp', painted: '/textures/about/balloon_kotlin_painted.webp' },
    { key: 'node', label: 'Node.js', texture: '/textures/about/balloon_node.webp', painted: '/textures/about/balloon_node_painted.webp' },
    { key: 'express', label: 'Express.js', texture: '/textures/about/balloon_express.webp', painted: '/textures/about/balloon_express_painted.webp' },
    { key: 'mongo', label: 'MongoDB', texture: '/textures/about/balloon_mongo.webp', painted: '/textures/about/balloon_mongo_painted.webp' },
    { key: 'react', label: 'React.js', texture: '/textures/about/balloon_react.webp', painted: '/textures/about/balloon_react_painted.webp' },
    { key: 'git', label: 'Git & GitHub', texture: '/textures/about/balloon_git.webp', painted: '/textures/about/balloon_git_painted.webp' },
    { key: 'aiml', label: 'NumPy / Pandas', texture: '/textures/about/balloon_aiml.webp', painted: '/textures/about/balloon_aiml_painted.webp' },
];
