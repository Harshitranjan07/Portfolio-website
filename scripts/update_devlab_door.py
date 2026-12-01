#!/usr/bin/env python3
"""
Removes Instagram/TikTok/YouTube app logos from the Dev Lab (former Studio) gate
textures (drzwisocial.webp & drzwisocial_painted.webp) and replaces them with
hand-drawn taped developer blueprint/skill cards matching the portfolio's sketch aesthetic.
"""

import json
import shutil
import subprocess
import tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
import numpy as np

ROOT = Path(__file__).resolve().parent.parent
FONT_BOLD = str(ROOT / 'public/fonts/CabinSketch-Bold.ttf')
FONT_REG = str(ROOT / 'public/fonts/CabinSketch-Regular.ttf')
FONT_DISPLAY = str(ROOT / 'public/fonts/RubikScribble-Regular.ttf')

INK = (26, 26, 26, 255)
INK_MUTED = (72, 72, 72, 255)


def fnt(path, size):
    return ImageFont.truetype(path, size)


def heal_panel(arr, patch_src, box):
    """Fills inner door panel rectangle cleanly with tiled wood grain from clean rail."""
    x0, y0, x1, y1 = box
    ph, pw, _ = patch_src.shape
    out = arr.copy()
    for y in range(y0, y1):
        sy = (y - y0) % ph
        for x in range(x0, x1):
            sx = (x - x0) % pw
            out[y, x] = patch_src[sy, sx]
    return out


def make_blueprint_card(w, h, painted, render_fn):
    im = Image.new('RGBA', (w, h), (250, 249, 246, 255) if painted else (246, 245, 242, 255))
    d = ImageDraw.Draw(im)
    # Sketchy double frame border
    d.rectangle([4, 4, w - 5, h - 5], outline=INK, width=5)
    d.rectangle([12, 12, w - 13, h - 13], outline=INK_MUTED, width=2)
    render_fn(d, w, h, painted)
    return im


def draw_tape(d, box, painted):
    x0, y0, x1, y1 = box
    fill = (118, 165, 212, 225) if painted else (228, 227, 222, 230)
    d.rectangle([x0, y0, x1, y1], fill=fill, outline=INK, width=3)
    # diagonal tape hatch lines
    for lx in range(x0 + 12, x1 - 6, 18):
        d.line([(lx, y0 + 4), (lx - 10, y1 - 4)], fill=INK_MUTED, width=2)


def paste_rotated_with_tape(base_rgba, card_rgba, cx, cy, angle, painted):
    pad = 40
    canvas = Image.new('RGBA', (card_rgba.width + pad * 2, card_rgba.height + pad * 2), (0, 0, 0, 0))
    canvas.alpha_composite(card_rgba, (pad, pad))
    # Add two angled/corner tape strips right on top corners of card before rotation
    dt = ImageDraw.Draw(canvas)
    draw_tape(dt, (pad + 18, pad - 18, pad + 115, pad + 26), painted)
    draw_tape(dt, (pad + card_rgba.width - 115, pad - 18, pad + card_rgba.width - 18, pad + 26), painted)

    rot = canvas.rotate(angle, resample=Image.BICUBIC, expand=True)
    # Subtle contact drop shadow beneath sheet
    shadow = Image.new('RGBA', rot.size, (0, 0, 0, 0))
    alpha_mask = rot.split()[3]
    shadow.paste((25, 25, 25, 45), (8, 10), mask=alpha_mask)

    left = int(cx - rot.width // 2)
    top = int(cy - rot.height // 2)
    base_rgba.alpha_composite(shadow, (left, top))
    base_rgba.alpha_composite(rot, (left, top))


def generate_door(src_path, dst_path, painted):
    base = Image.open(src_path).convert('RGBA')
    arr = np.array(base)

    # Extract clean wood grain strip from middle horizontal cross-rail (x=220..760, y=1060..1240)
    # Safe from keyhole on left (x<135) and free of app stickers
    rail_patch = arr[1065:1225, 240:740].copy()

    # Rotate 90deg and mirror vertically for zero-seam continuous wood grain
    g_up = np.rot90(rail_patch)
    vert_grain = np.concatenate([g_up, g_up[::-1, :, :]], axis=0)

    # Heal BOTH inner recessed wooden panels completely, removing Instagram/TikTok/YouTube logos
    # Inner bounds verified empirically: top cavity x=183..826 y=98..1011, bottom cavity x=183..826 y=1293..1774
    arr = heal_panel(arr, vert_grain, (184, 99, 825, 1010))
    arr = heal_panel(arr, vert_grain, (184, 1294, 825, 1773))
    out = Image.fromarray(arr)

    # === 1. Top Panel Main Sheet: </> DEV LAB (Code & Architecture) ===
    def draw_top_main(d, w, h, is_p):
        accent = (176, 214, 255, 255) if is_p else (232, 232, 226, 255)
        accent2 = (182, 232, 186, 255) if is_p else (238, 238, 232, 255)
        # Header banner
        d.rectangle([24, 24, w - 24, 118], fill=accent, outline=INK, width=4)
        fb_lg = fnt(FONT_BOLD, 48)
        tb = d.textbbox((0, 0), '</>  DEV LAB', font=fb_lg)
        d.text((w // 2 - (tb[2] - tb[0]) // 2, 70 - (tb[3] - tb[1]) // 2 - tb[1]), '</>  DEV LAB', font=fb_lg, fill=INK)

        # Terminal wireframe lines
        d.rectangle([28, 138, w - 28, 305], fill=(254, 254, 252, 255), outline=INK, width=3)
        ft = fnt(FONT_BOLD, 28)
        d.text((46, 152), '> stack: Node · Express · Mongo', font=ft, fill=INK)
        d.text((46, 196), '> mobile: Kotlin Android', font=ft, fill=INK_MUTED)
        d.text((46, 240), '> core: C++ (STL) · React · AI/ML', font=ft, fill=INK_MUTED)

        # Stack badges row
        fr = fnt(FONT_BOLD, 26)
        pills = [('C++', accent), ('MERN', accent2), ('KOTLIN', (220, 200, 255, 255) if is_p else accent), ('AI/ML', (255, 214, 168, 255) if is_p else accent2)]
        px = 28
        for label, col in pills:
            pw = 114
            d.rounded_rectangle([px, 326, px + pw, 378], radius=16, fill=col, outline=INK, width=3)
            bb = d.textbbox((0, 0), label, font=fr)
            d.text((px + pw // 2 - (bb[2] - bb[0]) // 2, 352 - (bb[3] - bb[1]) // 2 - bb[1]), label, font=fr, fill=INK)
            px += pw + 12

    card_top = make_blueprint_card(540, 405, painted, draw_top_main)
    paste_rotated_with_tape(out, card_top, 488, 365, angle=3.5, painted=painted)

    # === 2. Top Panel Second Sticky Card: DSA & Algorithms ===
    def draw_top_sub(d, w, h, is_p):
        accent = (255, 224, 150, 255) if is_p else (238, 237, 232, 255)
        d.rectangle([22, 22, w - 22, 86], fill=accent, outline=INK, width=3)
        f1 = fnt(FONT_BOLD, 34)
        d.text((40, 36), 'DSA & CP // O(log n)', font=f1, fill=INK)
        # Mini binary tree graph sketch
        nodes = [(w // 2, 128), (w // 2 - 90, 188), (w // 2 + 90, 188), (w // 2 - 140, 246), (w // 2 - 40, 246), (w // 2 + 45, 246), (w // 2 + 135, 246)]
        edges = [(0, 1), (0, 2), (1, 3), (1, 4), (2, 5), (2, 6)]
        for a, b in edges:
            d.line([nodes[a], nodes[b]], fill=INK, width=3)
        for nx, ny in nodes:
            d.ellipse([nx - 14, ny - 14, nx + 14, ny + 14], fill=accent if nx == w // 2 else (255, 255, 255, 255), outline=INK, width=3)
        f2 = fnt(FONT_REG, 24)
        d.text((48, 272), 'LeetCode · CodeChef · Codeforces', font=f2, fill=INK_MUTED)

    card_sub = make_blueprint_card(420, 322, painted, draw_top_sub)
    paste_rotated_with_tape(out, card_sub, 560, 775, angle=-4.0, painted=painted)

    # === 3. Bottom Panel Blueprint: Education & Career Path ===
    def draw_bottom(d, w, h, is_p):
        accent = (212, 235, 210, 255) if is_p else (236, 236, 230, 255)
        d.rectangle([22, 22, w - 22, 92], fill=accent, outline=INK, width=3)
        f1 = fnt(FONT_BOLD, 36)
        d.text((38, 38), 'SKILLS · EDU · CAREER', font=f1, fill=INK)
        f2 = fnt(FONT_BOLD, 28)
        d.text((36, 122), 'B.Tech CSE (AI & ML) — 2nd Year', font=f2, fill=INK)
        f3 = fnt(FONT_REG, 26)
        d.text((36, 166), 'Mirai School of Technology', font=f3, fill=INK_MUTED)
        # Progress / analytics sketch bars right side
        for i, bh in enumerate([44, 72, 96, 118]):
            bx = w - 196 + i * 40
            d.rectangle([bx, 290 - bh, bx + 26, 290], fill=accent, outline=INK, width=3)
        d.text((36, 246), 'Explore 3D Stack & Edu', font=fnt(FONT_BOLD, 25), fill=INK)

    card_bot = make_blueprint_card(545, 328, painted, draw_bottom)
    paste_rotated_with_tape(out, card_bot, 505, 1538, angle=2.0, painted=painted)

    tmp = Path(tempfile.mkdtemp(prefix='devlab_door_'))
    src_png = tmp / 'door.png'
    out.convert('RGB').save(src_png, format='PNG')
    sharp_entry = str(ROOT / 'node_modules/sharp/lib/index.js')
    subprocess.run([
        'node', '--input-type=module', '-e',
        f"import sharp from {json.dumps(sharp_entry)}; await sharp({json.dumps(str(src_png))}).webp({{quality: 88}}).toFile({json.dumps(str(dst_path))});"
    ], check=True)
    shutil.rmtree(tmp, ignore_errors=True)
    print('Updated:', dst_path)


def main():
    generate_door(
        ROOT / 'public/textures/corridor/doors/drzwisocial.webp',
        ROOT / 'public/textures/corridor/doors/drzwisocial.webp',
        painted=False,
    )
    generate_door(
        ROOT / 'public/textures/corridor/doors/drzwisocial_painted.webp',
        ROOT / 'public/textures/corridor/doors/drzwisocial_painted.webp',
        painted=True,
    )


if __name__ == '__main__':
    main()
