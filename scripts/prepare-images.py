#!/usr/bin/env python3
"""
Prepare the website photos.

Reads the original photos, crops each one to the shape the site needs,
applies the EHK tri-tone (deep green shadows, brand green mid-tones,
pale steel-blue highlights) so photos from different sources look like one
set, resizes to several widths and writes WebP files into public/images.
It also writes src/lib/image-manifest.generated.json, which the site reads
to build srcset attributes.

Usage:
    python3 scripts/prepare-images.py --src "C:/Users/HP/Desktop/EHK Contexts/Images"

Needs: pip install pillow numpy opencv-python-headless
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

import cv2
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "images"
MANIFEST = ROOT / "src" / "lib" / "image-manifest.generated.json"

# Tri-tone stops: (position 0..1, hex). Brand green sits in the shadows,
# steel blue lives in the highlights.
STOPS = [
    (0.00, "#040B07"),
    (0.30, "#1F3D2B"),
    (0.62, "#6F9096"),
    (1.00, "#EAF0F3"),
]

# name, source file, aspect (w/h) or None to keep, focus (x, y) 0..1, widths
SPECS = [
    ("hero", "01_hero-skyline/hero_nairobi-aerial-expressway_02.jpg",
     {"crop": (0.0, 0.50, 1.0, 0.8164)}, [800, 1280, 1920, 2560]),
    ("hero-portrait", "01_hero-skyline/hero_nairobi-aerial-expressway_02.jpg",
     {"crop": (0.0, 0.225, 1.0, 0.975)}, [640, 900, 1200]),
    ("about-towers", "01_hero-skyline/hero_nairobi-cbd-towers-day_03.jpg",
     {"aspect": 4 / 5, "focus": (0.5, 0.33)}, [480, 800, 1100]),
    ("about-sunset", "01_hero-skyline/hero_nairobi-skyline-sunset-orange_01.jpg",
     {"aspect": 4 / 5, "focus": (0.5, 0.6)}, [480, 800, 1100]),
    ("approach-handshake", "02_meetings-partnership/meetings_handshake-grey-blazer_01.jpg",
     {"aspect": 4 / 5, "focus": (0.72, 0.5)}, [480, 800, 1100]),
    ("cta-handshake", "02_meetings-partnership/meetings_handshake-dark-moody_02.jpg",
     {"aspect": 16 / 9, "focus": (0.5, 0.5), "gamma": 0.62}, [900, 1600, 2400]),
    ("contact-room", "03_boardrooms-training/boardroom_grey-table-white-chairs_03.jpg",
     {"aspect": 4 / 5, "focus": (0.38, 0.5)}, [480, 800, 1100]),
    # One 4:5 image per service
    ("service-strategy", "04_strategy-research/strategy_hand-writing-notebook_02.jpg",
     {"aspect": 4 / 5, "focus": (0.42, 0.5)}, [480, 800, 1100]),
    ("service-leadership", "03_boardrooms-training/training_conference-hall-rows_05.jpg",
     {"aspect": 4 / 5, "focus": (0.5, 0.5)}, [480, 800, 1100]),
    ("service-governance", "03_boardrooms-training/boardroom_dark-long-table_01.jpg",
     {"aspect": 4 / 5, "focus": (0.4, 0.5)}, [480, 800, 1100]),
    ("service-organisational", "02_meetings-partnership/meetings_hands-discussion-laptop_03.jpg",
     {"aspect": 4 / 5, "focus": (0.4, 0.5)}, [480, 800, 1100]),
    ("service-revenue", "07_finance-revenue/finance_hands-calculator-notebook_01.jpg",
     {"aspect": 4 / 5, "focus": (0.5, 0.55)}, [480, 800, 1100]),
    ("service-digital", "06_digital/digital_desk-lamp-laptop-moody_03.jpg",
     {"aspect": 4 / 5, "focus": (0.5, 0.5)}, [480, 800, 1100]),
    ("service-research", "05_institutions-governance/institutions_nairobi-clock-tower_01.jpg",
     {"aspect": 4 / 5, "focus": (0.55, 0.3)}, [480, 800, 1100]),
    ("service-performance", "01_hero-skyline/hero_nairobi-blue-glass-tower_05.jpg",
     {"aspect": 4 / 5, "focus": (0.5, 0.4)}, [480, 800, 1100]),
]

# The aerial shows two large advertising murals (one carries a person's
# face). Paint them out so the page does not endorse a third-party brand and
# stays face-free. Each entry: (area to cover, clean wall nearby to sample the
# colour and grain from). Rectangles are fractions of the source image.
PAINT_OUT = {
    "01_hero-skyline/hero_nairobi-aerial-expressway_02.jpg": [
        ((0.4972, 0.6385, 0.5362, 0.7160), (0.4985, 0.7190, 0.5350, 0.7285)),
        ((0.8378, 0.4300, 0.8645, 0.4850), (0.8650, 0.4400, 0.8760, 0.4800)),
    ],
}


def hex_rgb(h: str) -> tuple[int, int, int]:
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))  # type: ignore[return-value]


def build_lut() -> np.ndarray:
    xs = np.array([p for p, _ in STOPS])
    cols = np.array([hex_rgb(c) for _, c in STOPS], dtype=np.float32)
    grid = np.linspace(0, 1, 1024)
    lut = np.stack([np.interp(grid, xs, cols[:, i]) for i in range(3)], axis=1)
    return lut.astype(np.uint8)


LUT = build_lut()


def tone(img: Image.Image, keep_colour: float = 0.10, gamma: float = 1.0) -> Image.Image:
    arr = np.asarray(img.convert("RGB")).astype(np.float32) / 255.0
    arr = np.power(arr, gamma)  # gamma < 1 lifts shadows
    lum = 0.2126 * arr[..., 0] + 0.7152 * arr[..., 1] + 0.0722 * arr[..., 2]
    # gentle S-curve so mid-tones separate
    lum = np.clip((lum - 0.03) / 0.94, 0, 1)
    lum = lum * lum * (3 - 2 * lum) * 0.55 + lum * 0.45
    idx = np.clip((lum * 1023).astype(np.int32), 0, 1023)
    mapped = LUT[idx].astype(np.float32) / 255.0
    out = mapped * (1 - keep_colour) + arr * keep_colour
    return Image.fromarray((np.clip(out, 0, 1) * 255).astype(np.uint8))


def paint_out(img: Image.Image, items) -> Image.Image:
    """Cover a rectangle with a flat wall colour plus matching grain."""
    arr = np.asarray(img.convert("RGB")).astype(np.float32).copy()
    h, w = arr.shape[:2]
    rng = np.random.default_rng(7)

    def px(r):
        x0, y0, x1, y1 = r
        return int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h)

    for area, ref in items:
        rx0, ry0, rx1, ry1 = px(ref)
        patch = arr[ry0:ry1, rx0:rx1].reshape(-1, 3)
        mean, std = patch.mean(0), patch.std(0)
        x0, y0, x1, y1 = px(area)
        pad = 10
        x0, y0, x1, y1 = x0 - pad, y0 - pad, x1 + pad, y1 + pad
        hh, ww = y1 - y0, x1 - x0
        grad = np.linspace(1.04, 0.95, hh)[:, None, None]  # lit top, shaded base
        fill = mean[None, None, :] * grad + rng.normal(0, 1, (hh, ww, 3)) * np.maximum(std, 2.0)
        fill = cv2.GaussianBlur(fill.astype(np.float32), (0, 0), 1.2)
        m = np.zeros((hh, ww), np.float32)
        m[pad:-pad, pad:-pad] = 1.0
        m = cv2.GaussianBlur(m, (0, 0), pad / 2.2)[..., None]
        arr[y0:y1, x0:x1] = arr[y0:y1, x0:x1] * (1 - m) + fill * m
    return Image.fromarray(np.clip(arr, 0, 255).astype(np.uint8))


def crop(img: Image.Image, spec: dict) -> Image.Image:
    w, h = img.size
    if "crop" in spec:
        x0, y0, x1, y1 = spec["crop"]
        return img.crop((int(x0 * w), int(y0 * h), int(x1 * w), int(y1 * h)))
    aspect = spec["aspect"]
    fx, fy = spec.get("focus", (0.5, 0.5))
    if w / h > aspect:  # too wide: trim width
        cw, ch = int(h * aspect), h
    else:  # too tall: trim height
        cw, ch = w, int(w / aspect)
    x0 = int(min(max(fx * w - cw / 2, 0), w - cw))
    y0 = int(min(max(fy * h - ch / 2, 0), h - ch))
    return img.crop((x0, y0, x0 + cw, y0 + ch))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--src", required=True, help="folder that holds 01_hero-skyline etc.")
    args = ap.parse_args()
    src = Path(args.src)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    manifest: dict[str, dict] = {}

    cache: dict[str, Image.Image] = {}
    for name, rel, spec, widths in SPECS:
        if rel not in cache:
            im = Image.open(src / rel)
            im.load()
            im = im.convert("RGB")
            if rel in PAINT_OUT:
                im = paint_out(im, PAINT_OUT[rel])
            cache[rel] = im
        base = crop(cache[rel], spec)
        bw, bh = base.size
        entry = {"ratio": round(bw / bh, 4), "widths": [], "height": {}}
        for tw in widths:
            if tw > bw:
                tw = bw
            th = round(tw * bh / bw)
            im = base.resize((tw, th), Image.LANCZOS)
            im = tone(im, gamma=spec.get("gamma", 1.0))
            path = OUT_DIR / f"{name}-{tw}.webp"
            im.save(path, "WEBP", quality=74, method=6)
            if tw not in entry["widths"]:
                entry["widths"].append(tw)
                entry["height"][str(tw)] = th
        manifest[name] = entry
        print(name, entry["widths"])

    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")
    print("wrote", MANIFEST)


if __name__ == "__main__":
    main()
