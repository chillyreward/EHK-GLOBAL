#!/usr/bin/env python3
"""
Generate the brand files: favicon, app icons, share image and standalone
logo SVGs. The mark is the same geometry as src/components/ehk-mark.tsx.

Needs: rsvg-convert, ImageMagick (convert), Pillow.
Usage: python3 scripts/make-brand-assets.py
"""
import base64
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUB = ROOT / "public"
BRAND = PUB / "brand"
BRAND.mkdir(parents=True, exist_ok=True)

GREEN = "#1F3D2B"
DEEP = "#0F2218"
WHITE = "#FFFFFF"
STEEL = "#A6BCD3"


def mark(fill: str, cid: str) -> str:
    """The full EHK mark, 148 x 56."""
    return f'''<g fill="{fill}">
<rect width="10" height="56"/><rect width="32" height="10"/><rect y="23" width="27" height="10"/><rect y="46" width="32" height="10"/>
<g transform="translate(44 0)"><rect width="10" height="56"/><rect x="26" width="10" height="56"/><rect y="23" width="36" height="10"/></g>
<g transform="translate(92 0)">{k_glyph(fill, cid)}</g></g>'''


def k_glyph(fill: str, cid: str) -> str:
    return f'''<clipPath id="{cid}"><rect x="9.6" y="0" width="46.4" height="56"/></clipPath>
<rect width="10.4" height="56" fill="{fill}"/>
<g clip-path="url(#{cid})" stroke="{fill}" stroke-width="11" fill="none"><line x1="8" y1="34" x2="38" y2="9"/><line x1="17" y1="23" x2="50" y2="60"/></g>
<polyline points="19,5.5 40.5,5.5 40.5,27" fill="none" stroke="{fill}" stroke-width="11" stroke-linejoin="miter" stroke-linecap="butt"/>'''


def lockup(fg: str, bg: str | None, sub_opacity: float = 0.85) -> str:
    bgrect = f'<rect x="-18" y="-18" width="306" height="178" fill="{bg}"/>' if bg else ""
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="-18 -18 306 178" role="img" aria-label="EHK Global Solutions">{bgrect}
<rect width="270" height="2.2" fill="{fg}"/>
<g transform="translate(61 24)">{mark(fg, "k")}</g>
<text x="135" y="112" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="10.5" letter-spacing="5.6" fill="{fg}">GLOBAL SOLUTIONS</text>
<text x="135" y="128" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="400" font-size="6.6" letter-spacing="3.8" fill="{fg}" fill-opacity="{sub_opacity}">MANAGEMENT CONSULTING</text>
<rect y="140" width="270" height="2.2" fill="{fg}"/></svg>'''


# Standalone logos for dad, print and social profiles
(BRAND / "ehk-logo-green.svg").write_text(lockup(GREEN, None))
(BRAND / "ehk-logo-white.svg").write_text(lockup(WHITE, None))
(BRAND / "ehk-logo-on-green.svg").write_text(lockup(WHITE, GREEN))
(BRAND / "ehk-logo-black.svg").write_text(lockup("#0A0A0A", None))

# Favicon: the K alone, white on brand green
icon = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="12" fill="{GREEN}"/>
<g transform="translate(14.4 14.4) scale(0.6)">{k_glyph(WHITE, "kf")}</g></svg>'''
(PUB / "icon.svg").write_text(icon)

# Square icons without rounded corners (the OS applies its own mask)
square = icon.replace('rx="12" ', "")
(BRAND / "_icon-square.svg").write_text(square)


def render(svg: Path, out: Path, w: int, h: int | None = None):
    subprocess.run(["rsvg-convert", "-w", str(w), "-h", str(h or w), str(svg), "-o", str(out)], check=True)


render(BRAND / "_icon-square.svg", PUB / "apple-touch-icon.png", 180)
render(BRAND / "_icon-square.svg", PUB / "icon-192.png", 192)
render(BRAND / "_icon-square.svg", PUB / "icon-512.png", 512)
tmp = BRAND / "_t"
tmp.mkdir(exist_ok=True)
for s in (16, 32, 48):
    render(PUB / "icon.svg", tmp / f"{s}.png", s)
subprocess.run(["convert", str(tmp / "16.png"), str(tmp / "32.png"), str(tmp / "48.png"), str(PUB / "favicon.ico")], check=True)
for f in tmp.iterdir():
    f.unlink()
tmp.rmdir()
(BRAND / "_icon-square.svg").unlink()

# Logo PNGs (transparent), handy for email signatures and documents
for name in ("green", "white", "on-green"):
    render(BRAND / f"ehk-logo-{name}.svg", BRAND / f"ehk-logo-{name}.png", 1800, int(1800 * 178 / 306))

# Share image 1200 x 630: toned hero photo with a green wash, mark, name.
hero = (PUB / "images" / "hero-1920.webp")
from PIL import Image
im = Image.open(hero).convert("RGB").resize((1200, 675)).crop((0, 22, 1200, 652))
tmp_jpg = BRAND / "_og-bg.jpg"
im.save(tmp_jpg, quality=82)
b64 = base64.b64encode(tmp_jpg.read_bytes()).decode()
og = f'''<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
<defs><linearGradient id="w" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="{DEEP}" stop-opacity="0.97"/><stop offset="0.55" stop-color="{GREEN}" stop-opacity="0.88"/><stop offset="1" stop-color="{GREEN}" stop-opacity="0.35"/></linearGradient></defs>
<image href="data:image/jpeg;base64,{b64}" width="1200" height="630" preserveAspectRatio="xMidYMid slice"/>
<rect width="1200" height="630" fill="url(#w)"/>
<g transform="translate(84 96) scale(1.55)">{mark(WHITE, "kog")}</g>
<text x="84" y="288" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="22" letter-spacing="9" fill="{WHITE}">GLOBAL SOLUTIONS</text>
<text x="84" y="324" font-family="Helvetica, Arial, sans-serif" font-size="15" letter-spacing="6" fill="{STEEL}">MANAGEMENT CONSULTING</text>
<rect x="84" y="372" width="64" height="3" fill="{STEEL}"/>
<text x="84" y="450" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="{WHITE}">Transforming Organisations.</text>
<text x="84" y="516" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="{WHITE}">Empowering Leaders.</text>
<text x="84" y="582" font-family="Georgia, 'Times New Roman', serif" font-size="58" fill="{WHITE}">Delivering Results.</text>
</svg>'''
og_svg = BRAND / "_og.svg"
og_svg.write_text(og)
render(og_svg, PUB / "og.png", 1200, 630)
og_svg.unlink()
tmp_jpg.unlink()
print("brand assets written")
