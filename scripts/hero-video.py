#!/usr/bin/env python3
"""
Renders the 15-second homepage hero loop from the company's photos.

    python3 -I scripts/hero-video.py [master_dir] [--encode-only]   # writes public/video/*

One timeline (SHOTS) drives both cuts:
  - landscape 1920x1080 for tablets and desktops
  - portrait for phones, rendered at 1080x1920 and delivered at 720x1280 (mobile data)
Every frame is a pure function of time: a slow camera move inside each photo,
0.4 s dissolves between shots, and a last dissolve back into shot 1 so the
loop has no seam. No text is burned in; the labels live in the page
(SCENES in src/components/hero-video.tsx must match the shot order).

Needs Python 3 with Pillow + numpy, and ffmpeg with libx264.
Originals are read from the company folder (one level above website/).
"""

from __future__ import annotations

import subprocess
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]  # the company folder
OUT = Path(__file__).resolve().parents[1] / "public" / "video"
FPS = 30
DUR = 15.0
FRAMES = int(DUR * FPS)
D = 0.4  # dissolve length, seconds

U = ROOT / "source" / "unsplash"
AI = ROOT / "ai-images"

# Each shot: label, visible window [start, end] (end = when the next shot is fully in),
# source per orientation, and a camera move per orientation:
#   (zoom_from, zoom_to, (cx_from, cy_from), (cx_to, cy_to))
# zoom 1.0 = the photo just covers the frame; cx/cy = crop centre, 0..1 of the photo.
SHOTS = [
    dict(
        label="Crop sourcing",
        t=(-D, 2.2),
        L=(ROOT / "source/cashew-tree-2.jpg", (1.00, 1.08, (0.56, 0.48), (0.58, 0.46))),
        P=(ROOT / "source/cashew-tree-3.jpg", (1.00, 1.08, (0.50, 0.46), (0.50, 0.44))),
    ),
    dict(
        label="Quality checks",
        t=(1.8, 4.2),
        L=(ROOT / "source/soybeans-1.jpg", (1.10, 1.10, (0.47, 0.52), (0.53, 0.52))),
        P=(ROOT / "source/soybeans-1.jpg", (1.04, 1.04, (0.58, 0.52), (0.62, 0.52))),
    ),
    dict(
        label="Warehousing",
        t=(3.8, 6.2),
        L=(U / "1788629071713-af75529fa496.jpg", (1.12, 1.02, (0.5, 0.40), (0.5, 0.42))),
        P=(ROOT / "source/warehouse-team.jpg", (1.08, 1.00, (0.50, 0.50), (0.50, 0.50))),
    ),
    dict(
        label="Coal yard",
        t=(5.8, 8.4),
        L=(AI / "magnific_professional-documentary-photograph_8a3kdrvIrU.png", (1.00, 1.07, (0.50, 0.55), (0.56, 0.55))),
        P=(AI / "magnific_professional-documentary-photograph_8a3kdrvIrU.png", (1.00, 1.06, (0.58, 0.55), (0.64, 0.55))),
    ),
    dict(
        label="Clearing & forwarding",
        t=(8.0, 10.4),
        L=(AI / "magnific_tidy-wooden-desk_KLe4583kqp.png", (1.08, 1.08, (0.46, 0.52), (0.51, 0.52))),
        P=(AI / "magnific_tidy-wooden-desk_KLe4583kqp.png", (1.02, 1.02, (0.46, 0.55), (0.50, 0.55))),
    ),
    dict(
        label="Port operations",
        t=(10.0, 12.4),
        L=(ROOT / "new-images/190626GUZ_31.JPG.jpeg", (1.14, 1.03, (0.50, 0.58), (0.50, 0.56))),
        P=(ROOT / "new-images/190626GUZ_31.JPG.jpeg", (1.10, 1.02, (0.42, 0.62), (0.44, 0.60))),
    ),
    dict(
        label="Shipping",
        t=(12.0, DUR),
        L=(ROOT / "new-images/220626GUZ_62.JPG.jpeg", (1.00, 1.10, (0.50, 0.55), (0.46, 0.57))),
        P=(ROOT / "new-images/220626GUZ_62.JPG.jpeg", (1.00, 1.08, (0.36, 0.58), (0.34, 0.60))),
    ),
]

_cache: dict[tuple[Path, tuple[int, int]], Image.Image] = {}


def load(path: Path, out: tuple[int, int]) -> Image.Image:
    """Load once, pre-shrunk to at most ~1.6x what the largest crop needs."""
    key = (path, out)
    if key not in _cache:
        im = Image.open(path).convert("RGB")
        ow, oh = out
        cover = max(ow / im.width, oh / im.height)  # scale at which the photo covers the frame
        need = cover * 1.6
        if need < 1:
            im = im.resize((round(im.width * need), round(im.height * need)), Image.LANCZOS)
        _cache[key] = im
    return _cache[key]


def frame_of(shot: dict, orient: str, t: float, out: tuple[int, int]) -> Image.Image:
    path, (z0, z1, (cx0, cy0), (cx1, cy1)) = shot[orient]
    im = load(path, out)
    a, b = shot["t"]
    p = min(max((t - a) / (b - a), 0.0), 1.0)  # linear drift: continuous camera, no stops
    z = z0 + (z1 - z0) * p
    cx = cx0 + (cx1 - cx0) * p
    cy = cy0 + (cy1 - cy0) * p
    ow, oh = out
    aspect = ow / oh
    # largest crop of the output aspect that fits, shrunk by zoom
    cw = min(im.width, im.height * aspect) / z
    ch = cw / aspect
    x0 = min(max(cx * im.width - cw / 2, 0), im.width - cw)
    y0 = min(max(cy * im.height - ch / 2, 0), im.height - ch)
    return im.resize(out, Image.BICUBIC, box=(x0, y0, x0 + cw, y0 + ch))


def smooth(x: float) -> float:
    x = min(max(x, 0.0), 1.0)
    return x * x * (3 - 2 * x)


def render_frame(orient: str, t: float, out: tuple[int, int]) -> np.ndarray:
    # In the last D seconds shot 1 is also shown, at negative time, so frame 0 follows the last frame.
    active = []  # (absolute start time, shot, local time)
    for i, s in enumerate(SHOTS):
        a, b = s["t"]
        wrap = i == 0 and t >= DUR - D
        tt = t - DUR if wrap else t
        if a <= tt < b:
            active.append((a + (DUR if wrap else 0.0), s, tt))
    if not active:
        raise RuntimeError(f"no shot at t={t}")
    active.sort(key=lambda x: x[0])
    img = np.asarray(frame_of(active[0][1], orient, active[0][2], out), dtype=np.float32)
    if len(active) > 1:
        # The shot that started most recently fades in over the one under it.
        start, shot, tt = active[-1]
        alpha = smooth((t - start) / D)
        over = np.asarray(frame_of(shot, orient, tt, out), dtype=np.float32)
        img = img * (1 - alpha) + over * alpha
    # Light unifying grade: a touch less saturation so phone, stock and generated photos sit together.
    grey = img.mean(axis=2, keepdims=True)
    img = grey + (img - grey) * 0.92
    return np.clip(img, 0, 255).astype(np.uint8)


def render(orient: str, out: tuple[int, int], master: Path) -> None:
    w, h = out
    cmd = [
        "ffmpeg", "-y", "-loglevel", "error",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{w}x{h}", "-r", str(FPS), "-i", "-",
        "-c:v", "libx264", "-preset", "slow", "-crf", "14", "-pix_fmt", "yuv420p", str(master),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    assert proc.stdin
    for f in range(FRAMES):
        frame = render_frame(orient, f / FPS, out)
        proc.stdin.write(frame.tobytes())
        if f == 0:
            Image.fromarray(frame).save(master.with_suffix(".frame0.png"))
        if f % 90 == 0:
            print(f"  {orient} {f}/{FRAMES}", file=sys.stderr)
    proc.stdin.close()
    if proc.wait():
        raise SystemExit("ffmpeg failed")


def encode(master: Path, dest: Path, maxrate: str, scale: tuple[int, int] | None = None) -> None:
    # Phones get a downscaled copy of the master: sharper per byte than encoding small, and
    # light on mobile data.
    vf = ["-vf", f"scale={scale[0]}:{scale[1]}:flags=lanczos"] if scale else []
    subprocess.run(
        [
            "ffmpeg", "-y", "-loglevel", "error", "-i", str(master), *vf,
            "-c:v", "libx264", "-preset", "veryslow", "-tune", "film", "-crf", "23",
            "-maxrate", maxrate, "-bufsize", maxrate,
            "-profile:v", "high", "-level", "4.1", "-pix_fmt", "yuv420p",
            "-g", "60", "-movflags", "+faststart", "-an", str(dest),
        ],
        check=True,
    )


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    tmp = Path(args[0]) if args else OUT / ".master"
    tmp.mkdir(parents=True, exist_ok=True)
    for orient, size, maxrate, scale, widths in (
        ("L", (1920, 1080), "2600k", None, (960, 1920)),
        ("P", (1080, 1920), "1300k", (720, 1280), (540, 1080)),
    ):
        name = "hero-landscape" if orient == "L" else "hero-portrait"
        master = tmp / f"{name}.master.mp4"
        if "--encode-only" not in sys.argv:
            render(orient, size, master)
        encode(master, OUT / f"{name}.mp4", maxrate, scale)
        poster = Image.open(master.with_suffix(".frame0.png"))
        for w in widths:
            h = round(poster.height * w / poster.width)
            poster.resize((w, h), Image.LANCZOS).save(OUT / f"{name}-{w}.webp", quality=78, method=6)
        print(f"wrote {name}", file=sys.stderr)


if __name__ == "__main__":
    main()
