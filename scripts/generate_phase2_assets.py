#!/usr/bin/env python3
"""
Generates bespoke hand-drawn sketch & painted WebP textures for Harshit Ranjan's portfolio:
- Cleans bottom bezel from monitor_front(.webp & _painted.webp)
- 8 Studio screen cards (sketch + painted)
- 5 Gallery project cards (sketch + painted)
- 8 Gallery tech-stack icons (sketch + painted)
- 2 About floating islands (Mirai School of Technology & Tech Stack)
- 1 About Awards Placeholder image
- 7 Skill Balloons (sketch + painted)
"""

import os
import math
import json
import subprocess
import tempfile
import shutil
import textwrap
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
TMP_DIR = Path(tempfile.mkdtemp(prefix='portfolio_phase2_'))

FONT_BOLD = str(ROOT / 'public/fonts/CabinSketch-Bold.ttf')
FONT_REG = str(ROOT / 'public/fonts/CabinSketch-Regular.ttf')
FONT_DISPLAY = str(ROOT / 'public/fonts/RubikScribble-Regular.ttf')

PAPER_BG = (242, 241, 238, 255)
INK = (28, 28, 28, 255)
INK_MUTED = (75, 75, 75, 255)
INK_FAINT = (165, 165, 160, 255)


def font(path, size):
    return ImageFont.truetype(path, size)


def draw_sketch_rect(draw, box, outline=INK, width=3, fill=None, jitter=2):
    x0, y0, x1, y1 = box
    if fill is not None:
        draw.rectangle([x0, y0, x1, y1], fill=fill)
    # Double slightly offset hand-drawn strokes
    for dx, dy in [(0, 0), (jitter, -jitter * 0.5)]:
        pts = [
            (x0 - jitter + dx, y0 + dy),
            (x1 + jitter + dx, y0 - jitter * 0.4 + dy),
            (x1 + dx, y1 + jitter + dy),
            (x0 - dx, y1 + dy),
        ]
        draw.line([pts[0], pts[1]], fill=outline, width=width)
        draw.line([(x1 + dx, y0 - jitter + dy), (x1 - jitter * 0.3 + dx, y1 + jitter + dy)], fill=outline, width=width)
        draw.line([(x1 + jitter + dx, y1 + dy), (x0 - jitter + dx, y1 - jitter * 0.4 + dy)], fill=outline, width=width)
        draw.line([(x0 + dx, y1 + jitter + dy), (x0 + jitter * 0.4 + dx, y0 - jitter + dy)], fill=outline, width=width)


def draw_pill(draw, xy, text, fnt, accent_fill=None, ink=INK, pad_x=18, pad_y=8):
    x, y = xy
    bbox = draw.textbbox((0, 0), text, font=fnt)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    w = tw + pad_x * 2
    h = th + pad_y * 2
    fill = accent_fill if accent_fill else (250, 249, 246, 255)
    draw.rounded_rectangle([x, y, x + w, y + h], radius=h // 2, fill=fill, outline=ink, width=3)
    draw.text((x + pad_x, y + pad_y - bbox[1]), text, font=fnt, fill=ink)
    return w, h


def draw_centered_wrapped(draw, text, cx, start_y, max_chars, fnt, fill=INK, line_gap=8):
    lines = textwrap.wrap(text, width=max_chars)
    y = start_y
    for line in lines:
        bbox = draw.textbbox((0, 0), line, font=fnt)
        w = bbox[2] - bbox[0]
        h = bbox[3] - bbox[1]
        draw.text((cx - w // 2, y - bbox[1]), line, font=fnt, fill=fill)
        y += h + line_gap
    return y


def export_webp_batch(jobs):
    """Uses Node sharp to convert RGBA/RGB PNGs into exact WebP outputs."""
    manifest = TMP_DIR / 'manifest.json'
    manifest.write_text(json.dumps(jobs))
    sharp_entry = str(ROOT / 'node_modules/sharp/lib/index.js')
    node_code = f"""
import fs from 'node:fs';
import sharp from {json.dumps(sharp_entry)};
const jobs = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
for (const j of jobs) {{
  let pipeline = sharp(j.src);
  if (j.removeAlpha) pipeline = pipeline.removeAlpha();
  await pipeline.webp({{ quality: j.quality || 86, alphaQuality: 90 }}).toFile(j.dst);
}}
console.log('Exported', jobs.length, 'WebP textures');
"""
    script_path = TMP_DIR / 'convert.mjs'
    script_path.write_text(node_code)
    subprocess.run(['node', str(script_path), str(manifest)], cwd=str(ROOT), check=True)


def queue_save(jobs, img, dst_rel, remove_alpha=False, quality=86):
    src_path = TMP_DIR / f'img_{len(jobs)}.png'
    img.save(src_path, format='PNG')
    dst_path = ROOT / dst_rel
    dst_path.parent.mkdir(parents=True, exist_ok=True)
    jobs.append({'src': str(src_path), 'dst': str(dst_path), 'removeAlpha': remove_alpha, 'quality': quality})


# ==============================================================================
# 1. STAMP 'HARSHIT' BEZEL ON MONITOR FRONT BASE
# ==============================================================================
def clean_monitor_base(jobs):
    # Sketch monitor_front.webp (1024x512 RGBA)
    m = Image.open(ROOT / 'public/textures/studio/monitor_front.webp').convert('RGBA')
    arr = np.array(m)
    # Sample clean horizontal strip from bottom bezel (x=280..400, y=465..504)
    patch = arr[465:504, 280:400].copy()
    arr[465:504, 435:555] = patch
    arr[465:504, 520:595] = patch[:, :75]
    clean_m = Image.fromarray(arr)
    d = ImageDraw.Draw(clean_m)
    f = font(FONT_BOLD, 24)
    tb = d.textbbox((0, 0), 'HARSHIT', font=f)
    d.text((512 - (tb[2] - tb[0]) // 2, 483 - (tb[3] - tb[1]) // 2 - tb[1]), 'HARSHIT', font=f, fill=(45, 45, 45, 255))
    queue_save(jobs, clean_m, 'public/textures/studio/monitor_front.webp', remove_alpha=False)

    # Painted monitor_front_painted.webp (2048x1024 RGB)
    mp = Image.open(ROOT / 'public/textures/studio/monitor_front_painted.webp').convert('RGBA')
    arrp = np.array(mp)
    patchp = arrp[930:1008, 560:800].copy()
    arrp[930:1008, 870:1110] = patchp
    arrp[930:1008, 1040:1190] = patchp[:, :150]
    clean_mp = Image.fromarray(arrp)
    dp = ImageDraw.Draw(clean_mp)
    fp = font(FONT_BOLD, 46)
    tbp = dp.textbbox((0, 0), 'HARSHIT', font=fp)
    dp.text((1024 - (tbp[2] - tbp[0]) // 2, 968 - (tbp[3] - tbp[1]) // 2 - tbp[1]), 'HARSHIT', font=fp, fill=(40, 40, 40, 255))
    queue_save(jobs, clean_mp, 'public/textures/studio/monitor_front_painted.webp', remove_alpha=True)
    return clean_m, clean_mp


# ==============================================================================
# 2. GENERATE STUDIO SCREEN TEXTURES (8 ITEMS × SKETCH + PAINTED)
# ==============================================================================
def build_studio_textures(jobs, clean_m, clean_mp):
    tv_s = Image.open(ROOT / 'public/textures/studio/tv_front.webp').convert('RGBA').resize((1024, 512), Image.LANCZOS)
    tv_p = Image.open(ROOT / 'public/textures/studio/tv_front_painted.webp').convert('RGBA').resize((1024, 512), Image.LANCZOS)
    ph_s = Image.open(ROOT / 'public/textures/studio/phone_front.webp').convert('RGBA').resize((512, 1024), Image.LANCZOS)
    ph_p = Image.open(ROOT / 'public/textures/studio/phone_front_painted.webp').convert('RGBA').resize((512, 1024), Image.LANCZOS)
    mon_p = clean_mp.resize((1024, 512), Image.LANCZOS)

    cards = [
        {
            'name': 'experience_placeholder',
            'device': 'monitor',
            'badge': 'EXPERIENCE',
            'accent': (255, 224, 150, 220),
            'headline': 'INTERNSHIP READY',
            'lines': [
                'Seeking Web Dev / Full-Stack Internship',
                'Placeholder — See TODO_CONTENT.md',
            ],
            'tags': ['Node.js', 'Express', 'MongoDB', 'React'],
        },
        {
            'name': 'education_btech',
            'device': 'tv',
            'badge': 'EDUCATION',
            'accent': (182, 224, 255, 220),
            'headline': 'B.TECH CSE (AI/ML)',
            'lines': [
                'Mirai School of Technology',
                '2nd Year — Pursuing',
            ],
            'tags': ['AI & ML', 'C++ DSA', 'Full-Stack'],
        },
        {
            'name': 'education_school',
            'device': 'phone',
            'badge': 'ACADEMICS',
            'accent': (195, 238, 195, 220),
            'headline': 'FOUNDATIONS',
            'lines': [
                'Senior Secondary (Class XII)',
                'NIOS — 2024',
                'Secondary (Class X)',
                'CBSE — 2022',
            ],
            'tags': ['NIOS 2024', 'CBSE 2022'],
        },
        {
            'name': 'skills_languages',
            'device': 'monitor',
            'badge': 'LANGUAGES',
            'accent': (255, 206, 220, 220),
            'headline': 'CORE LANGUAGES',
            'lines': [
                'C++ (STL) · JavaScript · Python',
                'Kotlin · HTML5 · CSS3',
            ],
            'tags': ['C++ (STL)', 'JS', 'Python', 'Kotlin'],
        },
        {
            'name': 'skills_backend',
            'device': 'tv',
            'badge': 'BACKEND & DB',
            'accent': (184, 236, 208, 220),
            'headline': 'APIs & DATABASES',
            'lines': [
                'Node.js · Express.js · MongoDB',
                'RESTful Routing · Schema Design · CRUD',
            ],
            'tags': ['Node', 'Express', 'MongoDB'],
        },
        {
            'name': 'skills_frontend',
            'device': 'monitor',
            'badge': 'UI & ANALYTICS',
            'accent': (215, 205, 255, 220),
            'headline': 'FRONTEND & DATA',
            'lines': [
                'React.js (Vite) · EJS · Responsive UI',
                'NumPy · Pandas · Matplotlib · Seaborn',
            ],
            'tags': ['React', 'EJS', 'NumPy', 'Pandas'],
        },
        {
            'name': 'cp_dsa',
            'device': 'phone',
            'badge': 'ALGORITHMS',
            'accent': (255, 214, 170, 220),
            'headline': 'DSA & CP PROFILES',
            'lines': [
                'LeetCode · harshit_ranjan_07',
                'CodeChef · harshit_07h',
                'Codeforces · _Harshit007',
            ],
            'tags': ['C++ STL', 'LeetCode', 'Codeforces'],
        },
        {
            'name': 'certifications_placeholder',
            'device': 'phone',
            'badge': 'CERTIFICATES',
            'accent': (232, 232, 225, 220),
            'headline': 'PLACEHOLDER',
            'lines': [
                'No certifications listed',
                'in current resume yet.',
                'Add verified credentials',
                'in TODO_CONTENT.md.',
            ],
            'tags': ['TODO_CONTENT.md'],
        },
    ]

    for card in cards:
        for painted in (False, True):
            if card['device'] == 'monitor':
                base = (mon_p if painted else clean_m).copy()
                # inner screen: x=50..974, y=45..435
                cx, x0, y0, x1, y1 = 512, 58, 52, 966, 428
                remove_alpha = False
            elif card['device'] == 'tv':
                base = (tv_p if painted else tv_s).copy()
                # tv CRT screen left of dial panel: x=95..755, y=80..405
                cx, x0, y0, x1, y1 = 425, 108, 92, 742, 396
                remove_alpha = True
            else:
                base = (ph_p if painted else ph_s).copy()
                # phone screen: x=45..467, y=115..905
                cx, x0, y0, x1, y1 = 256, 48, 120, 464, 895
                remove_alpha = False

            d = ImageDraw.Draw(base)
            pad_fill = card['accent'] if painted else (246, 245, 241, 230)
            if card['device'] == 'phone':
                # Top header bar + large headline + multi-line notebook content + pills
                header_h = 80
                d.rectangle([x0, y0, x1, y0 + header_h], fill=pad_fill, outline=INK, width=3)
                fb = font(FONT_BOLD, 30)
                bb = d.textbbox((0, 0), card['badge'], font=fb)
                d.text((cx - (bb[2] - bb[0]) // 2, y0 + 20 - bb[1]), card['badge'], font=fb, fill=INK)

                fh = font(FONT_BOLD, 42)
                y_cur = draw_centered_wrapped(d, card['headline'], cx, y0 + 130, 14, fh, fill=INK, line_gap=10)
                draw_sketch_rect(d, (x0 + 24, y_cur + 18, x1 - 24, y_cur + 22), outline=INK_MUTED, width=2)

                fl = font(FONT_REG, 27)
                y_cur = y_cur + 55
                for line in card['lines']:
                    y_cur = draw_centered_wrapped(d, line, cx, y_cur, 24, fl, fill=INK_MUTED, line_gap=12) + 8

                fpill = font(FONT_BOLD, 24)
                py = max(y_cur + 24, y1 - 165)
                px = x0 + 26
                for tag in card['tags']:
                    pw, ph = draw_pill(d, (px, py), tag, fpill, accent_fill=pad_fill)
                    px += pw + 12
                    if px > x1 - 110:
                        px = x0 + 26
                        py += ph + 14
            else:
                # Landscape (monitor / tv)
                badge_font = font(FONT_BOLD, 24)
                bw, _ = draw_pill(d, (x0 + 22, y0 + 18), card['badge'], badge_font, accent_fill=pad_fill, pad_x=16, pad_y=6)
                # Decorative underline rule
                d.line([(x0 + 22, y0 + 76), (x1 - 22, y0 + 76)], fill=INK_FAINT, width=2)

                head_font = font(FONT_BOLD, 42 if card['device'] == 'monitor' else 36)
                y_cur = draw_centered_wrapped(d, card['headline'], cx, y0 + 96, 26 if card['device'] == 'monitor' else 22, head_font, fill=INK)

                body_font = font(FONT_REG, 26 if card['device'] == 'monitor' else 23)
                y_cur += 14
                for line in card['lines']:
                    y_cur = draw_centered_wrapped(d, line, cx, y_cur, 44 if card['device'] == 'monitor' else 34, body_font, fill=INK_MUTED, line_gap=8) + 6

                tag_font = font(FONT_BOLD, 21)
                # Measure total row width to center tags
                tag_widths = []
                for t in card['tags']:
                    tb = d.textbbox((0, 0), t, font=tag_font)
                    tag_widths.append((tb[2] - tb[0]) + 28)
                total_w = sum(tag_widths) + 14 * (len(tag_widths) - 1)
                tx = cx - total_w // 2
                ty = y1 - 68
                for t, tw in zip(card['tags'], tag_widths):
                    draw_pill(d, (tx, ty), t, tag_font, accent_fill=pad_fill, pad_x=14, pad_y=6)
                    tx += tw + 14

            suffix = '_painted.webp' if painted else '.webp'
            queue_save(jobs, base, f"public/textures/studio/{card['name']}{suffix}", remove_alpha=remove_alpha)


# ==============================================================================
# 3. GENERATE 5 GALLERY PROJECT CARDS (1024x2048 RGB)
# ==============================================================================
def build_gallery_cards(jobs):
    # Reuse generated blank frame or extract cleanly from tylkartki / generate procedural border
    existing = ROOT / 'public/textures/gallery/orael_front.webp'
    if existing.exists():
        tmpl = Image.open(existing).convert('RGB')
        arr = np.array(tmpl)
        bg = np.median(arr[150:400, 150:850], axis=(0, 1)).astype(np.uint8)
        arr[660:1930, 112:912] = bg
        clean_frame = Image.fromarray(arr).convert('RGBA')
    else:
        clean_frame = Image.new('RGBA', (1024, 2048), PAPER_BG)
        df = ImageDraw.Draw(clean_frame)
        draw_sketch_rect(df, (75, 75, 949, 505), outline=INK, width=5)
        draw_sketch_rect(df, (75, 585, 949, 1965), outline=INK, width=5)

    projects = [
        {
            'file': 'orael_front',
            'badge': 'MAJOR PROJECT',
            'subtitle': 'Time Growth Companion',
            'summary': 'Time-blocked calendar scheduling & goal-analysis workspace with immutable routine versioning and real punctuality metrics.',
            'tags': ['HTML5', 'CSS3', 'JavaScript', 'Time-Blocks'],
            'accent': (176, 214, 255, 235),
            'wireframe': 'calendar',
        },
        {
            'file': 'brio_front',
            'badge': 'MAJOR PROJECT',
            'subtitle': 'Confidence in Every Conversation',
            'summary': 'Privacy-first Kotlin Android app defending everyday users against psychological manipulation and voice call fraud.',
            'tags': ['Kotlin', 'Android', 'Privacy-First', 'Alerts'],
            'accent': (184, 236, 200, 235),
            'wireframe': 'shield',
        },
        {
            'file': 'buywise_front',
            'badge': 'MAJOR PROJECT',
            'subtitle': 'Smart Shopping Companion',
            'summary': 'Full-stack AI shopping platform comparing Amazon IN, Flipkart, Myntra, Croma, Reliance Digital & Tata CLiQ.',
            'tags': ['Full-Stack', 'AI Compare', 'E-Commerce'],
            'accent': (255, 216, 156, 235),
            'wireframe': 'compare',
        },
        {
            'file': 'inventory_front',
            'badge': 'MERN STACK',
            'subtitle': 'Stock Management System',
            'summary': 'MERN web app for shop owners & staff: products, suppliers, Stock-In restocks, Stock-Out sales & low-stock alerts.',
            'tags': ['MongoDB Atlas', 'Express', 'React', 'Node.js'],
            'accent': (220, 202, 255, 235),
            'wireframe': 'inventory',
        },
        {
            'file': 'meterread_front',
            'badge': 'PROJECT',
            'subtitle': 'Smart Meter Reading App',
            'summary': 'Utility data logging & consumption review app for tracking historical meter readings over custom time periods.',
            'tags': ['Data Logging', 'Analytics', 'Consumption'],
            'accent': (255, 202, 212, 235),
            'wireframe': 'meter',
        },
    ]

    for proj in projects:
        for painted in (False, True):
            im = clean_frame.copy()
            d = ImageDraw.Draw(im)
            cx = 512
            fill_accent = proj['accent'] if painted else (238, 237, 232, 235)
            sub_fill = (252, 251, 248, 255)

            # Badge pill top-left of lower frame
            f_badge = font(FONT_BOLD, 30)
            draw_pill(d, (148, 700), proj['badge'], f_badge, accent_fill=fill_accent, pad_x=22, pad_y=10)

            # Subtitle
            f_sub = font(FONT_BOLD, 48)
            y_cur = draw_centered_wrapped(d, proj['subtitle'], cx, 795, 24, f_sub, fill=INK, line_gap=10)

            # Sketch Wireframe Box (centerpiece y=905..1405)
            wx0, wy0, wx1, wy1 = 158, max(y_cur + 24, 900), 866, 1410
            draw_sketch_rect(d, (wx0, wy0, wx1, wy1), outline=INK, width=4, fill=(249, 248, 244, 255))
            # Top browser/app bar inside wireframe
            d.line([(wx0, wy0 + 48), (wx1, wy0 + 48)], fill=INK, width=3)
            for idx in range(3):
                d.ellipse([wx0 + 22 + idx * 24, wy0 + 16, wx0 + 36 + idx * 24, wy0 + 30], fill=fill_accent if painted else None, outline=INK, width=2)

            wf = proj['wireframe']
            inner_y0 = wy0 + 72
            if wf == 'calendar':
                # Time-block blocks
                cols = 4
                cw = (wx1 - wx0 - 80) // cols
                for c in range(cols):
                    bx = wx0 + 30 + c * (cw + 8)
                    d.rectangle([bx, inner_y0, bx + cw, inner_y0 + 36], outline=INK, width=2, fill=fill_accent if c == 1 and painted else None)
                    for r in range(3):
                        by = inner_y0 + 52 + r * 92
                        h = 70 if (c + r) % 2 == 0 else 48
                        d.rectangle([bx, by, bx + cw, by + h], outline=INK, width=3, fill=fill_accent if (c + r) % 2 == 0 else sub_fill)
                f_wf = font(FONT_BOLD, 24)
                d.text((wx0 + 46, inner_y0 + 320), 'Schedule -> Punctuality 98% Verified', font=f_wf, fill=INK_MUTED)
            elif wf == 'shield':
                # Shield + voice waves
                pts = [(cx, inner_y0 + 20), (cx + 125, inner_y0 + 75), (cx + 100, inner_y0 + 240), (cx, inner_y0 + 320), (cx - 100, inner_y0 + 240), (cx - 125, inner_y0 + 75)]
                d.polygon(pts, fill=fill_accent, outline=INK, width=4)
                # Inner checkmark / audio bars
                for idx, h in enumerate([40, 85, 130, 70, 110, 50]):
                    bx = cx - 92 + idx * 34
                    d.rectangle([bx, inner_y0 + 185 - h // 2, bx + 18, inner_y0 + 185 + h // 2], fill=INK)
            elif wf == 'compare':
                # 3 price comparison columns
                store_names = ['Amazon IN', 'Flipkart', 'Myntra']
                f_sm = font(FONT_BOLD, 24)
                cw = 190
                for idx, name in enumerate(store_names):
                    bx = wx0 + 42 + idx * (cw + 22)
                    highlight = (idx == 1)
                    d.rectangle([bx, inner_y0 + 15, bx + cw, wy1 - 35], fill=fill_accent if highlight else sub_fill, outline=INK, width=3)
                    tb = d.textbbox((0, 0), name, font=f_sm)
                    d.text((bx + cw // 2 - (tb[2] - tb[0]) // 2, inner_y0 + 36), name, font=f_sm, fill=INK)
                    d.line([(bx + 20, inner_y0 + 82), (bx + cw - 20, inner_y0 + 82)], fill=INK_MUTED, width=2)
                    d.rectangle([bx + 28, inner_y0 + 112, bx + cw - 28, inner_y0 + 195], outline=INK, width=2)
                    lbl = 'BEST MATCH' if highlight else 'COMPARE'
                    tb2 = d.textbbox((0, 0), lbl, font=font(FONT_BOLD, 20))
                    d.text((bx + cw // 2 - (tb2[2] - tb2[0]) // 2, inner_y0 + 228), lbl, font=font(FONT_BOLD, 20), fill=INK)
            elif wf == 'inventory':
                # Stock KPI bars + table lines
                f_sm = font(FONT_BOLD, 24)
                for idx, label in enumerate(['STOCK-IN', 'STOCK-OUT', 'ALERTS']):
                    bx = wx0 + 40 + idx * 212
                    d.rectangle([bx, inner_y0 + 10, bx + 190, inner_y0 + 105], fill=fill_accent if idx == 0 else sub_fill, outline=INK, width=3)
                    d.text((bx + 20, inner_y0 + 40), label, font=f_sm, fill=INK)
                for r in range(4):
                    ry = inner_y0 + 135 + r * 54
                    d.rectangle([wx0 + 40, ry, wx1 - 40, ry + 38], outline=INK, width=2, fill=sub_fill)
                    d.line([(wx0 + 58, ry + 19), (wx0 + 360, ry + 19)], fill=INK_MUTED, width=3)
                    d.ellipse([wx1 - 85, ry + 10, wx1 - 65, ry + 30], fill=fill_accent, outline=INK, width=2)
            else:  # meter
                # Gauge arc + bar readings
                d.arc([cx - 140, inner_y0 + 15, cx + 140, inner_y0 + 295], start=180, end=360, fill=INK, width=6)
                d.line([(cx, inner_y0 + 155), (cx + 85, inner_y0 + 68)], fill=INK, width=6)
                d.ellipse([cx - 14, inner_y0 + 141, cx + 14, inner_y0 + 169], fill=fill_accent, outline=INK, width=3)
                for idx, h in enumerate([55, 80, 110, 75, 130, 95]):
                    bx = wx0 + 115 + idx * 80
                    d.rectangle([bx, wy1 - 35 - h, bx + 42, wy1 - 35], fill=fill_accent, outline=INK, width=3)

            # One-line / compact Summary text below wireframe
            f_sum = font(FONT_REG, 32)
            y_sum = draw_centered_wrapped(d, proj['summary'], cx, 1455, 38, f_sum, fill=INK, line_gap=10)

            # Tech tags row at bottom
            f_tag = font(FONT_BOLD, 28)
            tx, ty = 152, max(y_sum + 32, 1715)
            for tag in proj['tags']:
                pw, ph = draw_pill(d, (tx, ty), tag, f_tag, accent_fill=fill_accent, pad_x=18, pad_y=8)
                tx += pw + 16
                if tx > 780:
                    tx = 152
                    ty += ph + 16

            suffix = '_painted.webp' if painted else '.webp'
            queue_save(jobs, im, f"public/textures/gallery/{proj['file']}{suffix}", remove_alpha=True)


# ==============================================================================
# 4. GENERATE 8 TECH BADGES FOR GALLERY BACK (128x128 RGBA)
# ==============================================================================
def build_tech_logos(jobs):
    logos = [
        ('kotlinlogo', 'KT', (168, 135, 255, 255)),
        ('androidlogo', 'AND', (120, 214, 130, 255)),
        ('privacylogo', 'SEC', (125, 200, 240, 255)),
        ('githublogo', 'GIT', (95, 95, 105, 255)),
        ('ailogo', 'AI', (255, 185, 110, 255)),
        ('mongodblogo', 'DB', (110, 198, 120, 255)),
        ('expresslogo', 'EX', (175, 175, 175, 255)),
        ('nodelogo', 'NODE', (130, 205, 115, 255)),
    ]
    f = font(FONT_BOLD, 34)
    f_sm = font(FONT_BOLD, 28)
    for fname, label, color in logos:
        for painted in (False, True):
            im = Image.new('RGBA', (128, 128), (0, 0, 0, 0))
            d = ImageDraw.Draw(im)
            fill_c = color if painted else (246, 245, 240, 255)
            d.rounded_rectangle([10, 10, 118, 118], radius=24, fill=fill_c, outline=INK, width=5)
            d.rounded_rectangle([18, 18, 110, 110], radius=18, outline=INK, width=2)
            use_f = f_sm if len(label) >= 4 else f
            tb = d.textbbox((0, 0), label, font=use_f)
            d.text((64 - (tb[2] - tb[0]) // 2, 64 - (tb[3] - tb[1]) // 2 - tb[1]), label, font=use_f, fill=INK)
            suffix = '_painted.webp' if painted else '.webp'
            queue_save(jobs, im, f"public/textures/gallery/{fname}{suffix}", remove_alpha=False)


# ==============================================================================
# 5. GENERATE ABOUT ISLANDS, AWARDS PLACEHOLDER, AND 7 SKILL BALLOONS
# ==============================================================================
def build_about_assets(jobs):
    # A. MIRAI Island (1372x686 RGBA - keep island clean below y >= 292)
    uo = Image.open(ROOT / 'public/textures/about/mirai_island.webp').convert('RGBA')
    arr = np.array(uo)
    arr[:292, :, :] = 0
    arr[292:315, 455:905, :] = 0
    mirai_im = Image.fromarray(arr)
    d = ImageDraw.Draw(mirai_im)
    # Draw crisp grass horizon bridge across cleared middle
    for gx in range(445, 920, 13):
        h = 12 + (gx * 7) % 12
        d.line([(gx, 314), (gx - 4, 314 - h)], fill=INK, width=2)
        d.line([(gx + 4, 314), (gx + 8, 314 - h + 3)], fill=INK, width=2)
    f_title = font(FONT_DISPLAY, 142)
    title = 'MIRAI'
    tb = d.textbbox((0, 0), title, font=f_title)
    tx = 686 - (tb[2] - tb[0]) // 2
    ty = 290 - (tb[3] - tb[1]) - tb[1]
    for off in range(10, 0, -2):
        d.text((tx + off, ty + off), title, font=f_title, fill=(215, 214, 208, 255))
    d.text((tx, ty), title, font=f_title, fill=(32, 32, 32, 255))
    f_sub = font(FONT_BOLD, 34)
    tb2 = d.textbbox((0, 0), 'B.TECH AI & ML', font=f_sub)
    d.text((690 - (tb2[2] - tb2[0]) // 2, 466 - (tb2[3] - tb2[1]) // 2 - tb2[1]), 'B.TECH AI & ML', font=f_sub, fill=INK)
    queue_save(jobs, mirai_im, 'public/textures/about/mirai_island.webp', remove_alpha=False)

    # B. STACK Island (1351x675 RGBA - keep island below y >= 246)
    fr = Image.open(ROOT / 'public/textures/about/stack_island.webp').convert('RGBA')
    arr2 = np.array(fr)
    arr2[:246, :, :] = 0
    stack_im = Image.fromarray(arr2)
    d2 = ImageDraw.Draw(stack_im)
    for gx in range(135, 1215, 14):
        h = 10 + (gx * 11) % 12
        d2.line([(gx, 250), (gx - 4, 250 - h)], fill=INK, width=2)
        d2.line([(gx + 4, 250), (gx + 8, 250 - h + 3)], fill=INK, width=2)
    f_title2 = font(FONT_DISPLAY, 112)
    title2 = 'ENGINEERING'
    tb3 = d2.textbbox((0, 0), title2, font=f_title2)
    tx3 = 675 - (tb3[2] - tb3[0]) // 2
    ty3 = 238 - (tb3[3] - tb3[1]) - tb3[1]
    for off in range(9, 0, -2):
        d2.text((tx3 + off, ty3 + off), title2, font=f_title2, fill=(215, 214, 208, 255))
    d2.text((tx3, ty3), title2, font=f_title2, fill=(32, 32, 32, 255))
    f_sub2 = font(FONT_BOLD, 36)
    tb4 = d2.textbbox((0, 0), 'MERN · KOTLIN · C++', font=f_sub2)
    d2.text((675 - (tb4[2] - tb4[0]) // 2, 425 - (tb4[3] - tb4[1]) // 2 - tb4[1]), 'MERN · KOTLIN · C++', font=f_sub2, fill=INK)
    queue_save(jobs, stack_im, 'public/textures/about/stack_island.webp', remove_alpha=False)

    # C. Awards Placeholder certificate card (512x512 RGB)
    aw = Image.new('RGBA', (512, 512), PAPER_BG)
    da = ImageDraw.Draw(aw)
    draw_sketch_rect(da, (26, 26, 486, 486), outline=INK, width=5)
    draw_sketch_rect(da, (42, 42, 470, 470), outline=INK_MUTED, width=2)
    draw_pill(da, (124, 72), 'PLACEHOLDER', font(FONT_BOLD, 32), accent_fill=(255, 224, 150, 255), pad_x=28, pad_y=10)
    draw_centered_wrapped(da, 'HONORS & AWARDS', 256, 170, 18, font(FONT_BOLD, 42), fill=INK)
    draw_centered_wrapped(
        da,
        'No awards or certifications are listed on the current resume yet. Update verified honors via TODO_CONTENT.md.',
        256, 265, 28, font(FONT_REG, 26), fill=INK_MUTED, line_gap=10
    )
    queue_save(jobs, aw, 'public/textures/about/awards_placeholder.webp', remove_alpha=True)

    # D. 7 Skill Balloons (512x1024 RGBA) derived from blanked reactduzybalon silhouette
    bs = Image.open(ROOT / 'public/textures/about/reactduzybalon.webp').convert('RGBA').resize((512, 1024), Image.LANCZOS)
    bp = Image.open(ROOT / 'public/textures/about/reactduzybalon_painted.webp').convert('RGBA').resize((512, 1024), Image.LANCZOS)
    bs_arr = np.array(bs)
    bp_arr = np.array(bp)

    # Create clean oval mask inside balloon face removing full React atom petals cleanly
    yy, xx = np.ogrid[:1024, :512]
    dist_sq = ((xx - 256) / 196.0) ** 2 + ((yy - 294) / 242.0) ** 2
    inside_oval = dist_sq <= 1.0
    soft_weight = np.clip((1.0 - dist_sq) * 3.5, 0.0, 1.0)
    bs_arr[inside_oval] = [249, 248, 245, 255]
    blank_sketch = Image.fromarray(bs_arr)

    balloons = [
        ('balloon_cpp', 'C++', 'STL', (168, 208, 255, 255)),
        ('balloon_python', 'PY', 'PYTHON', (255, 226, 145, 255)),
        ('balloon_kotlin', 'KT', 'KOTLIN', (208, 178, 255, 255)),
        ('balloon_node', 'NODE', 'NODE.JS', (178, 232, 168, 255)),
        ('balloon_express', 'EX', 'EXPRESS', (218, 218, 212, 255)),
        ('balloon_mongo', 'DB', 'MONGODB', (162, 225, 172, 255)),
        ('balloon_aiml', 'ML', 'NUMPY / AI', (255, 195, 210, 255)),
    ]

    for fname, symbol, caption, tint in balloons:
        for painted in (False, True):
            if painted:
                arr_p = bp_arr.copy()
                # Tint entire painted balloon body down through the knot (y < 648) seamlessly
                tint_rgb = np.array(tint[:3], dtype=np.float32)
                lum = arr_p[:648, :, :3].mean(axis=2, keepdims=True) / 255.0
                tinted = np.clip(lum * tint_rgb[None, None, :] * 1.08, 0, 255).astype(np.uint8)
                arr_p[:648, :, :3] = tinted
                # Softly blend clean tinted center where icon sits so edge transition is imperceptible
                center_rgb = np.array([
                    min(255, int(tint[0] * 0.94 + 14)),
                    min(255, int(tint[1] * 0.94 + 14)),
                    min(255, int(tint[2] * 0.94 + 14)),
                ], dtype=np.float32)
                w = soft_weight[:648, :, None]
                arr_p[:648, :, :3] = (w * center_rgb + (1.0 - w) * arr_p[:648, :, :3]).astype(np.uint8)
                im = Image.fromarray(arr_p)
            else:
                im = blank_sketch.copy()

            db = ImageDraw.Draw(im)
            f_sym = font(FONT_BOLD, 108 if len(symbol) <= 3 else 84)
            sb = db.textbbox((0, 0), symbol, font=f_sym)
            db.text((256 - (sb[2] - sb[0]) // 2, 250 - (sb[3] - sb[1]) // 2 - sb[1]), symbol, font=f_sym, fill=INK)

            f_cap = font(FONT_BOLD, 34)
            cb = db.textbbox((0, 0), caption, font=f_cap)
            db.text((256 - (cb[2] - cb[0]) // 2, 348 - (cb[3] - cb[1]) // 2 - cb[1]), caption, font=f_cap, fill=INK_MUTED)

            suffix = '_painted.webp' if painted else '.webp'
            queue_save(jobs, im, f"public/textures/about/{fname}{suffix}", remove_alpha=False)


def main():
    jobs = []
    clean_m, clean_mp = clean_monitor_base(jobs)
    build_studio_textures(jobs, clean_m, clean_mp)
    build_gallery_cards(jobs)
    build_tech_logos(jobs)
    build_about_assets(jobs)
    export_webp_batch(jobs)
    shutil.rmtree(TMP_DIR, ignore_errors=True)
    print('Phase 2 assets generated successfully!')


if __name__ == '__main__':
    main()
