#!/usr/bin/env python3
"""
Generates Phase 4 branding assets for Harshit Ranjan's portfolio:
- public/favico.png (512x512 RGBA crisp sketch monogram badge)
- public/og-image.webp (1200x630 RGB torn-paper social share card)

Uses verified metadata from src/data/portfolioData.js and the EXIF-stripped
stylized portrait at public/textures/corridor/harshit_face.webp.
"""

import json
import subprocess
import tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageChops

ROOT = Path(__file__).resolve().parent.parent
FONT_BOLD = str(ROOT / 'public/fonts/CabinSketch-Bold.ttf')
FONT_REG = str(ROOT / 'public/fonts/CabinSketch-Regular.ttf')

PAPER_BG = (242, 240, 234, 255)
PAPER_CARD = (250, 249, 245, 255)
INK = (26, 26, 26, 255)
INK_MUTED = (78, 78, 76, 255)
ACCENT_AMBER = (255, 224, 150, 255)
ACCENT_BLUE = (186, 224, 255, 255)
ACCENT_MINT = (188, 236, 206, 255)


def load_portfolio_summary():
    code = """
import { PERSON_PROFILE, GALLERY_PROJECTS } from './src/data/portfolioData.js';
console.log(JSON.stringify({
  name: PERSON_PROFILE.name,
  title: PERSON_PROFILE.title,
  projects: GALLERY_PROJECTS.map((p) => p.title),
}));
"""
    res = subprocess.run(
        ['node', '--input-type=module', '-e', code],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        check=True,
    )
    return json.loads(res.stdout)


def draw_sketch_rect(draw, box, outline=INK, width=4, fill=None, jitter=3):
    x0, y0, x1, y1 = box
    if fill is not None:
        draw.rectangle([x0, y0, x1, y1], fill=fill)
    for dx, dy in [(0, 0), (jitter, -jitter * 0.6)]:
        draw.line([(x0 - jitter + dx, y0 + dy), (x1 + jitter + dx, y0 - jitter * 0.4 + dy)], fill=outline, width=width)
        draw.line([(x1 + dx, y0 - jitter + dy), (x1 - jitter * 0.4 + dx, y1 + jitter + dy)], fill=outline, width=width)
        draw.line([(x1 + jitter + dx, y1 + dy), (x0 - jitter + dx, y1 - jitter * 0.4 + dy)], fill=outline, width=width)
        draw.line([(x0 + dx, y1 + jitter + dy), (x0 + jitter * 0.4 + dx, y0 - jitter + dy)], fill=outline, width=width)


def draw_pill(draw, xy, text, fnt, fill=PAPER_CARD, ink=INK, pad_x=20, pad_y=10, outline_width=3):
    x, y = xy
    bbox = draw.textbbox((0, 0), text, font=fnt)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    w = tw + pad_x * 2
    h = th + pad_y * 2
    draw.rounded_rectangle([x + 3, y + 4, x + w + 3, y + h + 4], radius=h // 2, fill=(32, 32, 32, 48))
    draw.rounded_rectangle([x, y, x + w, y + h], radius=h // 2, fill=fill, outline=ink, width=outline_width)
    draw.text((x + pad_x - bbox[0], y + pad_y - bbox[1]), text, font=fnt, fill=ink)
    return w, h


def generate_favicon():
    size = 512
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    pad = 26
    draw.rounded_rectangle(
        [pad + 10, pad + 14, size - pad + 10, size - pad + 14],
        radius=104,
        fill=(24, 24, 24, 65),
    )
    draw.rounded_rectangle(
        [pad, pad, size - pad, size - pad],
        radius=104,
        fill=PAPER_BG,
        outline=INK,
        width=18,
    )

    # Inner pastel amber highlighter strip centered behind bottom tag
    pill_top, pill_bottom = 324, 434
    draw.rounded_rectangle(
        [70, pill_top, size - 70, pill_bottom],
        radius=30,
        fill=ACCENT_AMBER,
        outline=INK,
        width=5,
    )

    draw.rounded_rectangle(
        [pad + 14, pad + 14, size - pad - 14, size - pad - 14],
        radius=90,
        outline=(90, 90, 86, 150),
        width=4,
    )

    # Bold 'HR' monogram (readable even at 16px)
    f_mono = ImageFont.truetype(FONT_BOLD, 248)
    mono = 'HR'
    bbox = draw.textbbox((0, 0), mono, font=f_mono)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    tx = (size - tw) // 2 - bbox[0]
    ty = 200 - th // 2 - bbox[1]
    for ox, oy in [(-3, 0), (3, 0), (0, -3), (0, 3)]:
        draw.text((tx + ox, ty + oy), mono, font=f_mono, fill=INK)
    draw.text((tx, ty), mono, font=f_mono, fill=INK)

    # Bottom < / > centered tightly inside amber pill
    f_sub = ImageFont.truetype(FONT_BOLD, 66)
    sub = '< / >'
    sb = draw.textbbox((0, 0), sub, font=f_sub)
    sw, sh = sb[2] - sb[0], sb[3] - sb[1]
    sy = (pill_top + pill_bottom) // 2 - sh // 2 - sb[1]
    for ox, oy in [(-1, 0), (1, 0), (0, -1), (0, 1)]:
        draw.text(((size - sw) // 2 - sb[0] + ox, sy + oy), sub, font=f_sub, fill=INK)
    draw.text(((size - sw) // 2 - sb[0], sy), sub, font=f_sub, fill=INK)

    out_path = ROOT / 'public/favico.png'
    img.save(out_path, format='PNG', optimize=True)
    print(f'Generated {out_path}')


def generate_og_image(summary):
    w, h = 1200, 630

    paper_raw = Image.open(ROOT / 'public/textures/paper-texture.webp').convert('RGBA').resize((w, h), Image.LANCZOS)
    cream_layer = Image.new('RGBA', (w, h), PAPER_BG)
    base = Image.blend(paper_raw, cream_layer, alpha=0.68)
    draw = ImageDraw.Draw(base)

    for gx in range(44, w - 36, 36):
        for gy in range(40, h - 32, 36):
            draw.ellipse([gx - 1, gy - 1, gx + 1, gy + 1], fill=(168, 164, 156, 110))

    draw_sketch_rect(draw, (28, 26, w - 30, h - 28), outline=INK, width=4, jitter=4)

    left_x = 64
    f_badge = ImageFont.truetype(FONT_BOLD, 24)
    draw_pill(draw, (left_x, 58), '3D INTERACTIVE PORTFOLIO', f_badge, fill=ACCENT_BLUE, pad_x=20, pad_y=9)

    name_parts = summary['name'].upper().split()
    f_name = ImageFont.truetype(FONT_BOLD, 92)
    y_cursor = 124
    for part in name_parts:
        if part == name_parts[-1]:
            nb = draw.textbbox((0, 0), part, font=f_name)
            draw.rounded_rectangle(
                [left_x - 6, y_cursor + 32, left_x + (nb[2] - nb[0]) + 18, y_cursor + 92],
                radius=12,
                fill=ACCENT_AMBER,
            )
        nb = draw.textbbox((0, 0), part, font=f_name)
        draw.text((left_x - nb[0], y_cursor - nb[1]), part, font=f_name, fill=INK)
        y_cursor += 90

    f_role = ImageFont.truetype(FONT_BOLD, 34)
    role_text = summary['title']
    rb = draw.textbbox((0, 0), role_text, font=f_role)
    draw.text((left_x - rb[0], 320 - rb[1]), role_text, font=f_role, fill=INK)
    draw.line([(left_x, 366), (left_x + 480, 363)], fill=INK, width=4)
    draw.line([(left_x + 4, 372), (left_x + 320, 370)], fill=INK_MUTED, width=2)

    f_stack = ImageFont.truetype(FONT_REG, 26)
    stack_line = 'C++ (STL) · Python · Node.js · Express · MongoDB · React'
    sb = draw.textbbox((0, 0), stack_line, font=f_stack)
    draw.text((left_x - sb[0], 392 - sb[1]), stack_line, font=f_stack, fill=INK_MUTED)

    f_sec = ImageFont.truetype(FONT_BOLD, 22)
    draw.text((left_x, 444), 'FEATURED PROJECTS IN GALLERY:', font=f_sec, fill=INK_MUTED)

    # Balanced 3 + 2 project rows (max_right = 560 forces crisp 3 top, 2 bottom)
    f_pill = ImageFont.truetype(FONT_BOLD, 22)
    px, py = left_x, 480
    pill_fills = [PAPER_CARD, ACCENT_MINT, PAPER_CARD, ACCENT_BLUE, ACCENT_AMBER]
    max_right = 560
    for idx, proj_title in enumerate(summary['projects']):
        tb = draw.textbbox((0, 0), proj_title, font=f_pill)
        pw = (tb[2] - tb[0]) + 34
        if px + pw > max_right:
            px = left_x
            py += 54
        w_used, _ = draw_pill(
            draw,
            (px, py),
            proj_title,
            f_pill,
            fill=pill_fills[idx % len(pill_fills)],
            pad_x=17,
            pad_y=7,
            outline_width=3,
        )
        px += w_used + 12

    # Right Polaroid / Sketch Card with Harshit's portrait
    card_w, card_h = 350, 445
    card = Image.new('RGBA', (card_w + 40, card_h + 40), (0, 0, 0, 0))
    cd = ImageDraw.Draw(card)

    cd.rounded_rectangle([26, 28, card_w + 26, card_h + 28], radius=14, fill=(24, 24, 24, 52))
    draw_sketch_rect(cd, (20, 20, card_w + 16, card_h + 16), outline=INK, width=5, fill=PAPER_CARD, jitter=3)

    inner = [42, 44, card_w - 6, card_h - 68]
    draw_sketch_rect(cd, inner, outline=INK, width=4, fill=(230, 236, 242, 255), jitter=2)

    for ly in range(inner[1] + 28, inner[3] - 10, 32):
        cd.line([(inner[0] + 10, ly), (inner[2] - 10, ly)], fill=(208, 214, 222, 255), width=2)
    cd.ellipse([inner[0] + 24, inner[1] + 24, inner[0] + 92, inner[1] + 92], fill=ACCENT_AMBER, outline=INK, width=3)

    # Organic hand-drawn shirt + neck silhouette extending seamlessly behind the portrait oval
    cx = (inner[0] + inner[2]) // 2
    neck_y = inner[3] - 92
    # Warm shaded neck column tucked right under jawline
    cd.rectangle([cx - 32, neck_y - 36, cx + 32, inner[3] - 4], fill=(198, 166, 134, 255))
    cd.line([(cx - 32, neck_y - 26), (cx - 34, neck_y + 18)], fill=INK, width=3)
    cd.line([(cx + 32, neck_y - 26), (cx + 34, neck_y + 18)], fill=INK, width=3)

    # Rounded hoodie/shirt silhouette spanning cleanly to inner box bottom
    cd.chord(
        [inner[0] - 8, neck_y + 2, inner[2] + 8, inner[3] + 140],
        start=180,
        end=360,
        fill=(246, 244, 238, 255),
        outline=INK,
        width=4,
    )
    # Collar / neckline sketch accents
    cd.arc([cx - 44, neck_y - 10, cx + 44, neck_y + 38], start=10, end=170, fill=INK, width=4)
    cd.line([(cx - 50, neck_y + 14), (cx - 18, neck_y + 52)], fill=INK, width=3)
    cd.line([(cx + 50, neck_y + 14), (cx + 18, neck_y + 52)], fill=INK, width=3)

    # Composite Harshit's EXIF-stripped stylized face directly over neck
    face = Image.open(ROOT / 'public/textures/corridor/harshit_face.webp').convert('RGBA')
    face_scaled = face.resize((246, int(246 * face.height / face.width)), Image.LANCZOS)
    fx = cx - face_scaled.width // 2
    fy = neck_y - face_scaled.height + 28
    face_layer = Image.new('RGBA', card.size, (0, 0, 0, 0))
    face_layer.paste(face_scaled, (fx, fy), face_scaled)
    clip_mask = Image.new('L', card.size, 0)
    ImageDraw.Draw(clip_mask).rectangle([inner[0] + 3, inner[1] + 3, inner[2] - 3, inner[3] - 3], fill=255)
    alpha_clipped = ImageChops.multiply(face_layer.getchannel('A'), clip_mask)
    face_layer.putalpha(alpha_clipped)
    card = Image.alpha_composite(card, face_layer)
    cd = ImageDraw.Draw(card)

    f_cap = ImageFont.truetype(FONT_BOLD, 30)
    cap_txt = 'B.Tech CSE · AI/ML'
    cb = cd.textbbox((0, 0), cap_txt, font=f_cap)
    cd.text(((20 + card_w + 16) // 2 - (cb[2] - cb[0]) // 2, card_h - 44 - cb[1]), cap_txt, font=f_cap, fill=INK)

    tape = Image.new('RGBA', (116, 36), (0, 0, 0, 0))
    td = ImageDraw.Draw(tape)
    td.rectangle([2, 2, 114, 34], fill=(255, 224, 150, 210), outline=INK, width=3)
    tape_rot = tape.rotate(4, resample=Image.BICUBIC, expand=True)
    card.paste(tape_rot, (card_w // 2 - tape_rot.width // 2 + 18, 2), tape_rot)

    card_rot = card.rotate(-3.2, resample=Image.BICUBIC, expand=True)
    base.paste(card_rot, (782, 74), card_rot)

    f_note = ImageFont.truetype(FONT_BOLD, 22)
    note = Image.new('RGBA', (190, 56), (0, 0, 0, 0))
    nd = ImageDraw.Draw(note)
    draw_pill(nd, (4, 4), '< DEV LAB />', f_note, fill=ACCENT_AMBER, pad_x=18, pad_y=8)
    note_rot = note.rotate(4.5, resample=Image.BICUBIC, expand=True)
    base.paste(note_rot, (944, 514), note_rot)

    with tempfile.TemporaryDirectory() as td_path:
        src_png = Path(td_path) / 'og.png'
        base.convert('RGB').save(src_png, format='PNG')
        dst_webp = ROOT / 'public/og-image.webp'
        sharp_entry = str(ROOT / 'node_modules/sharp/lib/index.js')
        node_cmd = (
            f"import sharp from {json.dumps(sharp_entry)}; "
            f"await sharp({json.dumps(str(src_png))}).webp({{ quality: 90 }}).toFile({json.dumps(str(dst_webp))});"
        )
        subprocess.run(['node', '--input-type=module', '-e', node_cmd], cwd=str(ROOT), check=True)
        print(f'Generated {dst_webp}')


def main():
    summary = load_portfolio_summary()
    generate_favicon()
    generate_og_image(summary)


if __name__ == '__main__':
    main()
