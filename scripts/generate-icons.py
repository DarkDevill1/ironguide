"""Generate crisp PNG and SVG PWA icons for IronGuide without external dependencies."""
import os
import struct
import zlib
import math

ASSETS_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets")
os.makedirs(ASSETS_DIR, exist_ok=True)


def write_png(path, width, height, rgba_bytes):
    def chunk(chunk_type, data):
        c = chunk_type + data
        return struct.pack(">I", len(data)) + c + struct.pack(">I", zlib.crc32(c) & 0xFFFFFFFF)

    raw = bytearray()
    stride = width * 4
    for y in range(height):
        raw.append(0)
        raw.extend(rgba_bytes[y * stride : (y + 1) * stride])

    ihdr = struct.pack(">IIBBBBB", width, height, 8, 6, 0, 0, 0)
    png = b"\x89PNG\r\n\x1a\n"
    png += chunk(b"IHDR", ihdr)
    png += chunk(b"IDAT", zlib.compress(bytes(raw), 9))
    png += chunk(b"IEND", b"")
    with open(path, "wb") as f:
        f.write(png)


def lerp(a, b, t):
    return a + (b - a) * t


def clamp(v, lo=0.0, hi=1.0):
    return max(lo, min(hi, v))


def rounded_rect_sdf(px, py, cx, cy, hw, hh, r):
    qx = abs(px - cx) - (hw - r)
    qy = abs(py - cy) - (hh - r)
    return math.hypot(max(qx, 0.0), max(qy, 0.0)) + min(max(qx, qy), 0.0) - r


def render_icon(size, maskable=False):
    buf = bytearray(size * size * 4)
    # Scale dumbbell slightly smaller for maskable safe zone (80%)
    scale = 0.72 if maskable else 0.84
    bg_radius = 0.0 if maskable else size * 0.22

    for y in range(size):
        ny = (y + 0.5) / size
        for x in range(size):
            nx = (x + 0.5) / size
            idx = (y * size + x) * 4

            # Rounded app icon silhouette
            if not maskable:
                d_bg = rounded_rect_sdf(x + 0.5, y + 0.5, size / 2, size / 2, size / 2, size / 2, bg_radius)
                alpha_bg = clamp(0.5 - d_bg)
            else:
                alpha_bg = 1.0

            if alpha_bg <= 0.0:
                buf[idx : idx + 4] = b"\x00\x00\x00\x00"
                continue

            # Rich slate-obsidian diagonal gradient background
            grad = clamp((nx * 0.55 + ny * 0.75))
            r = lerp(15, 22, grad)
            g = lerp(23, 33, grad)
            b = lerp(42, 58, grad)

            # Subtle emerald radial glow behind dumbbell
            dist_c = math.hypot(nx - 0.5, ny - 0.48)
            glow = clamp(1.0 - dist_c * 2.0) ** 2 * 0.28
            r = lerp(r, 16, glow)
            g = lerp(g, 185, glow)
            b = lerp(b, 129, glow)

            # Rotate coordinates slightly (-25 deg) for dynamic athletic dumbbell mark
            angle = math.radians(24)
            dx = (nx - 0.5) / scale
            dy = (ny - 0.5) / scale
            rx = dx * math.cos(angle) - dy * math.sin(angle)
            ry = dx * math.sin(angle) + dy * math.cos(angle)

            # Dumbbell parts in normalized [-0.5, 0.5] space
            aa = 1.6 / (size * scale)
            # Center bar
            d_bar = rounded_rect_sdf(rx, ry, 0.0, 0.0, 0.24, 0.042, 0.02)
            # Inner plates
            d_pl_l1 = rounded_rect_sdf(rx, ry, -0.22, 0.0, 0.055, 0.20, 0.025)
            d_pl_r1 = rounded_rect_sdf(rx, ry, 0.22, 0.0, 0.055, 0.20, 0.025)
            # Outer plates
            d_pl_l2 = rounded_rect_sdf(rx, ry, -0.34, 0.0, 0.045, 0.145, 0.022)
            d_pl_r2 = rounded_rect_sdf(rx, ry, 0.34, 0.0, 0.045, 0.145, 0.022)
            # End caps
            d_cap_l = rounded_rect_sdf(rx, ry, -0.415, 0.0, 0.025, 0.055, 0.015)
            d_cap_r = rounded_rect_sdf(rx, ry, 0.415, 0.0, 0.025, 0.055, 0.015)

            d_plates = min(d_pl_l1, d_pl_r1, d_pl_l2, d_pl_r2)
            d_metal = min(d_bar, d_cap_l, d_cap_r)

            a_metal = clamp(0.5 - d_metal / aa)
            a_plate = clamp(0.5 - d_plates / aa)

            if a_metal > 0:
                # Bright silver-white bar
                r = lerp(r, 226, a_metal)
                g = lerp(g, 232, a_metal)
                b = lerp(b, 240, a_metal)

            if a_plate > 0:
                # Vibrant emerald-to-cyan gradient plates
                pg = clamp((ry + 0.22) / 0.44)
                pr = lerp(52, 6, pg)
                pgreen = lerp(211, 182, pg)
                pb = lerp(153, 212, pg)
                r = lerp(r, pr, a_plate)
                g = lerp(g, pgreen, a_plate)
                b = lerp(b, pb, a_plate)

            buf[idx] = int(clamp(r, 0, 255))
            buf[idx + 1] = int(clamp(g, 0, 255))
            buf[idx + 2] = int(clamp(b, 0, 255))
            buf[idx + 3] = int(clamp(alpha_bg * 255, 0, 255))

    return bytes(buf)


SVG_ICON = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#16213a"/>
    </linearGradient>
    <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#34d399"/>
      <stop offset="100%" stop-color="#06b6d4"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#bg)"/>
  <g transform="translate(256 256) rotate(-24)">
    <rect x="-175" y="-20" width="350" height="40" rx="16" fill="#e2e8f0"/>
    <rect x="-148" y="-92" width="46" height="184" rx="14" fill="url(#plate)"/>
    <rect x="102" y="-92" width="46" height="184" rx="14" fill="url(#plate)"/>
    <rect x="-198" y="-66" width="38" height="132" rx="12" fill="url(#plate)"/>
    <rect x="160" y="-66" width="38" height="132" rx="12" fill="url(#plate)"/>
  </g>
</svg>
"""

with open(os.path.join(ASSETS_DIR, "icon.svg"), "w", encoding="utf-8") as f:
    f.write(SVG_ICON)

for sz, name, mask in [
    (192, "icon-192.png", False),
    (512, "icon-512.png", False),
    (512, "icon-maskable-512.png", True),
]:
    data = render_icon(sz, maskable=mask)
    write_png(os.path.join(ASSETS_DIR, name), sz, sz, data)
    print(f"Generated {name} ({sz}x{sz})")
