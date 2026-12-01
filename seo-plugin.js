import {
    SITE_METADATA,
    PERSON_PROFILE,
    GALLERY_PROJECTS,
    STUDIO_ITEMS,
    EDUCATION_ENTRIES,
    SKILL_CATEGORIES,
    FAQ_ITEMS,
} from './src/data/portfolioData.js';

function resolveAbsoluteUrl(pathOrUrl, baseUrl) {
    if (!pathOrUrl) return undefined;
    if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
    if (!baseUrl) return pathOrUrl;
    return `${baseUrl.replace(/\/+$/, '')}${pathOrUrl.startsWith('/') ? '' : '/'}${pathOrUrl}`;
}

function escapeHtml(text = '') {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function buildJsonLd(baseUrl) {
    const graph = [];
    const personId = baseUrl ? `${baseUrl}#person` : '#person';
    const websiteId = baseUrl ? `${baseUrl}#website` : '#website';
    const profileId = baseUrl ? `${baseUrl}#profilepage` : '#profilepage';

    const allSkills = SKILL_CATEGORIES.flatMap((cat) => cat.items);

    const person = {
        '@type': 'Person',
        '@id': personId,
        name: PERSON_PROFILE.name,
        ...(baseUrl ? { url: baseUrl } : {}),
        jobTitle: PERSON_PROFILE.title,
        description: PERSON_PROFILE.summary,
        email: `mailto:${PERSON_PROFILE.email}`,
        telephone: PERSON_PROFILE.phone,
        address: {
            '@type': 'PostalAddress',
            addressLocality: 'Delhi NCR',
            postalCode: '201015',
            addressCountry: 'IN',
        },
        alumniOf: EDUCATION_ENTRIES.map((edu) => ({
            '@type': 'EducationalOrganization',
            name: edu.institution,
        })),
        knowsAbout: allSkills,
        sameAs: Object.values(PERSON_PROFILE.links).filter(Boolean),
    };
    graph.push(person);

    const website = {
        '@type': 'WebSite',
        '@id': websiteId,
        ...(baseUrl ? { url: baseUrl } : {}),
        name: SITE_METADATA.title,
        description: SITE_METADATA.description,
        publisher: { '@id': personId },
    };
    graph.push(website);

    const profilePage = {
        '@type': 'ProfilePage',
        '@id': profileId,
        ...(baseUrl ? { url: baseUrl } : {}),
        mainEntity: { '@id': personId },
        about: { '@id': personId },
    };
    graph.push(profilePage);

    if (FAQ_ITEMS.length > 0) {
        graph.push({
            '@type': 'FAQPage',
            '@id': baseUrl ? `${baseUrl}#faq` : '#faq',
            mainEntity: FAQ_ITEMS.map((item) => ({
                '@type': 'Question',
                name: item.question,
                acceptedAnswer: {
                    '@type': 'Answer',
                    text: item.answer,
                },
            })),
        });
    }

    graph.push({
        '@type': 'ItemList',
        '@id': baseUrl ? `${baseUrl}#projects` : '#projects',
        name: `Projects by ${PERSON_PROFILE.name}`,
        itemListElement: GALLERY_PROJECTS.map((proj, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            item: {
                '@type': 'SoftwareSourceCode',
                name: `${proj.title} — ${proj.subtitle}`,
                description: proj.description,
                codeRepository: proj.githubUrl,
                ...(proj.url ? { url: proj.url } : {}),
                programmingLanguage: proj.tags,
                creator: { '@id': personId },
            },
        })),
    });

    return {
        '@context': 'https://schema.org',
        '@graph': graph,
    };
}

function buildSeoHtml() {
    let html = `<div id="seo-content" class="sr-only-seo">\n`;
    html += `  <header>\n`;
    html += `    <h1>${escapeHtml(PERSON_PROFILE.name)} — ${escapeHtml(PERSON_PROFILE.title)}</h1>\n`;
    html += `    <p>${escapeHtml(PERSON_PROFILE.summary)}</p>\n`;
    html += `  </header>\n`;

    html += `  <nav aria-label="Portfolio sections">\n`;
    html += `    <ul>\n`;
    html += `      <li><a href="/">Home (3D Corridor)</a></li>\n`;
    html += `      <li><a href="/gallery">Gallery (Projects)</a></li>\n`;
    html += `      <li><a href="/studio">Dev Lab (Skills, Education &amp; Experience)</a></li>\n`;
    html += `      <li><a href="/about">About (${escapeHtml(PERSON_PROFILE.shortName)})</a></li>\n`;
    html += `      <li><a href="/contact">Contact &amp; Resume</a></li>\n`;
    html += `    </ul>\n`;
    html += `  </nav>\n`;

    html += `  <section id="about-me">\n`;
    html += `    <h2>About ${escapeHtml(PERSON_PROFILE.name)}</h2>\n`;
    html += `    <p>${escapeHtml(PERSON_PROFILE.headline)} based in ${escapeHtml(PERSON_PROFILE.location)}.</p>\n`;
    html += `    <p>${escapeHtml(PERSON_PROFILE.summary)}</p>\n`;
    html += `  </section>\n`;

    html += `  <section id="projects">\n`;
    html += `    <h2>Featured &amp; Additional Projects</h2>\n`;
    GALLERY_PROJECTS.forEach((p) => {
        html += `    <article>\n`;
        html += `      <h3>${escapeHtml(p.title)} — ${escapeHtml(p.subtitle)}${p.badge ? ` (${escapeHtml(p.badge)})` : ''}</h3>\n`;
        html += `      <p>${escapeHtml(p.description)}</p>\n`;
        html += `      <p>Technologies: ${escapeHtml(p.tags.join(', '))}</p>\n`;
        if (p.githubUrl) {
            html += `      <a href="${escapeHtml(p.githubUrl)}">GitHub Repository for ${escapeHtml(p.title)}</a>\n`;
        }
        if (p.url && p.url !== p.githubUrl) {
            html += `      <a href="${escapeHtml(p.url)}">${escapeHtml(p.liveLabel || 'Live Demo')}</a>\n`;
        }
        html += `    </article>\n`;
    });
    html += `  </section>\n`;

    html += `  <section id="skills-education">\n`;
    html += `    <h2>Technical Skills &amp; Education</h2>\n`;
    SKILL_CATEGORIES.forEach((cat) => {
        html += `    <h3>${escapeHtml(cat.label)}</h3>\n`;
        html += `    <p>${escapeHtml(cat.items.join(', '))}</p>\n`;
    });
    html += `    <h3>Education</h3>\n`;
    html += `    <ul>\n`;
    EDUCATION_ENTRIES.forEach((edu) => {
        html += `      <li>${escapeHtml(edu.degree)} — ${escapeHtml(edu.institution)} (${escapeHtml(edu.status)})</li>\n`;
    });
    html += `    </ul>\n`;
    html += `    <h3>Experience &amp; Certifications</h3>\n`;
    STUDIO_ITEMS.filter((s) => s.isPlaceholder).forEach((item) => {
        html += `    <p>${escapeHtml(item.title)}: ${escapeHtml(item.description)}</p>\n`;
    });
    html += `  </section>\n`;

    html += `  <section id="contact">\n`;
    html += `    <h2>Contact &amp; Profiles</h2>\n`;
    html += `    <p>Email: <a href="mailto:${escapeHtml(PERSON_PROFILE.email)}">${escapeHtml(PERSON_PROFILE.email)}</a></p>\n`;
    html += `    <p>Phone: <a href="${escapeHtml(PERSON_PROFILE.phoneHref)}">${escapeHtml(PERSON_PROFILE.phone)}</a></p>\n`;
    html += `    <p>Location: ${escapeHtml(PERSON_PROFILE.location)}</p>\n`;
    html += `    <p><a href="${escapeHtml(PERSON_PROFILE.resumeUrl)}">Download Resume (PDF)</a></p>\n`;
    html += `    <ul>\n`;
    Object.entries(PERSON_PROFILE.links).forEach(([label, href]) => {
        html += `      <li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>\n`;
    });
    html += `    </ul>\n`;
    html += `  </section>\n`;

    if (FAQ_ITEMS.length > 0) {
        html += `  <section id="faq">\n`;
        html += `    <h2>Frequently Asked Questions</h2>\n`;
        FAQ_ITEMS.forEach((item) => {
            html += `    <article>\n`;
            html += `      <h3>${escapeHtml(item.question)}</h3>\n`;
            html += `      <p>${escapeHtml(item.answer)}</p>\n`;
            html += `    </article>\n`;
        });
        html += `  </section>\n`;
    }

    html += `</div>`;
    return html;
}

function buildLlmsTxt() {
    let text = `# ${PERSON_PROFILE.name} — ${PERSON_PROFILE.title}\n\n`;
    text += `> ${PERSON_PROFILE.summary}\n\n`;
    text += `Location: ${PERSON_PROFILE.location}\n`;
    text += `Email: ${PERSON_PROFILE.email}\n`;
    text += `Phone: ${PERSON_PROFILE.phone}\n`;
    text += `Resume PDF: ${PERSON_PROFILE.resumeUrl}\n\n`;

    text += `## Projects\n\n`;
    GALLERY_PROJECTS.forEach((p) => {
        text += `- **${p.title} — ${p.subtitle}** (${p.tags.join(', ')}): ${p.description}`;
        if (p.githubUrl) text += ` [GitHub](${p.githubUrl})`;
        if (p.url && p.url !== p.githubUrl) text += ` [${p.liveLabel || 'Live'}](${p.url})`;
        text += `\n`;
    });

    text += `\n## Technical Skills\n\n`;
    SKILL_CATEGORIES.forEach((cat) => {
        text += `- **${cat.label}**: ${cat.items.join(', ')}\n`;
    });

    text += `\n## Education\n\n`;
    EDUCATION_ENTRIES.forEach((edu) => {
        text += `- ${edu.degree} — ${edu.institution} (${edu.status})\n`;
    });

    text += `\n## Profiles\n\n`;
    Object.entries(PERSON_PROFILE.links).forEach(([label, href]) => {
        text += `- ${label}: ${href}\n`;
    });

    return text;
}

export function generateSeoHtml() {
    const baseUrl = SITE_METADATA.siteUrl ? SITE_METADATA.siteUrl.replace(/\/+$/, '') : '';
    const ogImage = resolveAbsoluteUrl(SITE_METADATA.ogImagePath, baseUrl);

    return {
        name: 'local-portfolio-seo-plugin',
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                if (req.url === '/llms.txt') {
                    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
                    res.end(buildLlmsTxt());
                    return;
                }
                next();
            });
        },
        transformIndexHtml(html) {
            const jsonLdSchemas = buildJsonLd(baseUrl);
            const jsonLdScript = `\n  <script type="application/ld+json">\n${JSON.stringify(jsonLdSchemas, null, 2)}\n  </script>\n`;
            const seoHtml = buildSeoHtml();

            let transformed = html
                .replace(/<title>(.*?)<\/title>/, `<title>${escapeHtml(SITE_METADATA.title)}</title>`)
                .replace(
                    /<meta\s+name="description"[\s\S]*?\/?>/i,
                    `<meta name="description" content="${escapeHtml(SITE_METADATA.description)}" />`
                )
                .replace(
                    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
                    `<meta property="og:title" content="${escapeHtml(SITE_METADATA.title)}" />`
                )
                .replace(
                    /<meta\s+property="og:description"[\s\S]*?\/?>/i,
                    `<meta property="og:description" content="${escapeHtml(SITE_METADATA.description)}" />`
                )
                .replace(
                    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
                    `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
                )
                .replace(
                    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
                    `<meta name="twitter:title" content="${escapeHtml(SITE_METADATA.title)}" />`
                )
                .replace(
                    /<meta\s+name="twitter:description"[\s\S]*?\/?>/i,
                    `<meta name="twitter:description" content="${escapeHtml(SITE_METADATA.description)}" />`
                )
                .replace(
                    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
                    `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
                );

            if (/<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i.test(transformed)) {
                transformed = transformed.replace(
                    /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
                    jsonLdScript.trim()
                );
            } else {
                transformed = transformed.replace('</head>', `${jsonLdScript}</head>`);
            }

            if (transformed.includes('id="seo-content"')) {
                transformed = transformed.replace(
                    /<div id="seo-content" class="sr-only-seo">[\s\S]*?<\/div>/,
                    seoHtml
                );
            } else {
                transformed = transformed.replace('</body>', `${seoHtml}\n</body>`);
            }

            return transformed;
        },
        generateBundle() {
            this.emitFile({
                type: 'asset',
                fileName: 'llms.txt',
                source: buildLlmsTxt(),
            });
        },
    };
}
