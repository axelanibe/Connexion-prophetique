#!/usr/bin/env python3
"""Fabrique les icônes de lancement Android depuis assets/cp_monogram.png.

Bibliothèque standard uniquement : décode le PNG du logo, le réduit
par moyennage de zone, haute qualité, le pose grand et centré sur fond blanc, et écrit les icônes mipmap. Le plus proche voisin d'avant
perdait les traits fins du logo et donnait un logo flou au lancement.
Appelé par le flux GitHub Actions, après la restauration de
assets/cp_monogram.png. Si le logo manque, ne fait rien : le flux génère
alors son espace réservé comme avant.
"""
import os
import struct
import sys
import zlib

WHITE = (255, 255, 255, 255)
TRANSPARENT = (0, 0, 0, 0)


def chunk(kind, data):
    c = struct.pack(">I", len(data)) + kind + data
    return c + struct.pack(">I", zlib.crc32(kind + data) & 0xFFFFFFFF)


def read_png(path):
    data = open(path, "rb").read()
    assert data[:8] == b"\x89PNG\r\n\x1a\n", "pas un PNG"
    pos, w, h, bitdepth, colortype = 8, 0, 0, 0, 0
    idat = b""
    plte = None
    trns = None
    while pos < len(data):
        ln = struct.unpack(">I", data[pos:pos + 4])[0]
        kind = data[pos + 4:pos + 8]
        body = data[pos + 8:pos + 8 + ln]
        if kind == b"IHDR":
            w, h, bitdepth, colortype = struct.unpack(">IIBB", body[:10])
        elif kind == b"PLTE":
            plte = body
        elif kind == b"tRNS":
            trns = body
        elif kind == b"IDAT":
            idat += body
        pos += 12 + ln
    assert bitdepth == 8, "profondeur non supportée"
    raw = zlib.decompress(idat)
    # Nombre de canaux et octets par pixel.
    channels = {0: 1, 2: 3, 3: 1, 4: 2, 6: 4}[colortype]
    stride = w * channels
    pixels = []
    prev = bytearray(stride)
    p = 0
    for y in range(h):
        f = raw[p]
        p += 1
        line = bytearray(raw[p:p + stride])
        p += stride
        if f == 1:
            for i in range(channels, stride):
                line[i] = (line[i] + line[i - channels]) & 0xFF
        elif f == 2:
            for i in range(stride):
                line[i] = (line[i] + prev[i]) & 0xFF
        elif f == 3:
            for i in range(stride):
                a = line[i - channels] if i >= channels else 0
                line[i] = (line[i] + ((a + prev[i]) >> 1)) & 0xFF
        elif f == 4:
            for i in range(stride):
                a = line[i - channels] if i >= channels else 0
                b = prev[i]
                c = prev[i - channels] if i >= channels else 0
                pa, pb, pc = abs(b - c), abs(a - c), abs(a + b - 2 * c)
                pr = a if (pa <= pb and pa <= pc) else (b if pb <= pc else c)
                line[i] = (line[i] + pr) & 0xFF
        prev = line
        row = []
        for x in range(w):
            v = line[x * channels:(x + 1) * channels]
            if colortype == 6:
                row.append(tuple(v))
            elif colortype == 2:
                row.append((v[0], v[1], v[2], 255))
            elif colortype == 4:
                row.append((v[0], v[0], v[0], v[1]))
            elif colortype == 0:
                row.append((v[0], v[0], v[0], 255))
            elif colortype == 3:
                r, g, b = plte[v[0] * 3:v[0] * 3 + 3]
                a = trns[v[0]] if trns and v[0] < len(trns) else 255
                row.append((r, g, b, a))
        pixels.append(row)
    return w, h, pixels


def write_png(path, size, pixels):
    raw = b"".join(b"\x00" + b"".join(bytes(px) for px in row) for row in pixels)
    ihdr = struct.pack(">IIBBBBB", size, size, 8, 6, 0, 0, 0)
    data = b"\x89PNG\r\n\x1a\n"
    data += chunk(b"IHDR", ihdr)
    data += chunk(b"IDAT", zlib.compress(raw))
    data += chunk(b"IEND", b"")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    open(path, "wb").write(data)


def compose(path, size, pixels, bounds, occupancy, background, monochrome=False):
    minx, miny, maxx, maxy = bounds
    cw, ch = maxx - minx + 1, maxy - miny + 1
    scale = min(size * occupancy / cw, size * occupancy / ch)
    lw, lh = max(1, round(cw * scale)), max(1, round(ch * scale))
    ox, oy = (size - lw) // 2, (size - lh) // 2
    out = [[background for _ in range(size)] for _ in range(size)]
    for y in range(lh):
        y0 = miny + int(y * ch / lh)
        y1 = max(y0 + 1, miny + int((y + 1) * ch / lh))
        for x in range(lw):
            x0 = minx + int(x * cw / lw)
            x1 = max(x0 + 1, minx + int((x + 1) * cw / lw))
            sr = sg = sb = sa = n = 0
            for sy in range(y0, min(y1, miny + ch)):
                for sx in range(x0, min(x1, minx + cw)):
                    r, g, b, a = pixels[sy][sx]
                    sr += r * a; sg += g * a; sb += b * a; sa += a; n += 255
            if sa == 0:
                continue
            r, g, b = sr // sa, sg // sa, sb // sa
            if monochrome:
                r = g = b = 0
            a = sa // (n // 255) if n else 0
            br, bg, bb, ba = out[oy + y][ox + x]
            if ba == 0:
                out[oy + y][ox + x] = (r, g, b, a)
            else:
                out[oy + y][ox + x] = (
                    (r * a + br * (255 - a)) // 255,
                    (g * a + bg * (255 - a)) // 255,
                    (b * a + bb * (255 - a)) // 255,
                    255,
                )
    write_png(path, size, out)
    print(f"icône {path} {size}x{size} écrite")


def main():
    logo_path = "assets/cp_monogram.png"
    if not os.path.exists(logo_path) or os.path.getsize(logo_path) < 1000:
        print("logo manquant, icônes non générées")
        return 0
    w, h, pixels = read_png(logo_path)
    minx, miny, maxx, maxy = w, h, -1, -1
    for y in range(h):
        for x in range(w):
            if pixels[y][x][3] > 10:
                minx, miny = min(minx, x), min(miny, y)
                maxx, maxy = max(maxx, x), max(maxy, y)
    if maxx < 0:
        print("logo entièrement transparent")
        return 0
    bounds = (minx, miny, maxx, maxy)
    # Anciennes icônes, colombe seule occupant presque tout le carré.
    for size, dpi in [(48, "mdpi"), (72, "hdpi"), (96, "xhdpi"), (144, "xxhdpi"), (192, "xxxhdpi")]:
        compose(f"android/app/src/main/res/mipmap-{dpi}/ic_launcher.png", size, pixels, bounds, 0.92, WHITE)
    # Adaptive Android, canevas 108 dp, colombe dans la zone sûre 66 dp.
    for size, dpi in [(108, "mdpi"), (162, "hdpi"), (216, "xhdpi"), (324, "xxhdpi"), (432, "xxxhdpi")]:
        compose(f"android/app/src/main/res/mipmap-{dpi}/ic_launcher_foreground.png", size, pixels, bounds, 0.66, TRANSPARENT)
        compose(f"android/app/src/main/res/mipmap-{dpi}/ic_launcher_monochrome.png", size, pixels, bounds, 0.66, TRANSPARENT, True)
    # Web et Play, même colombe réelle, fond blanc lisible.
    for path, size, occupancy in [
        ("web/favicon.png", 32, 0.96),
        ("web/icons/Icon-192.png", 192, 0.92),
        ("web/icons/Icon-512.png", 512, 0.92),
        ("web/icons/Icon-maskable-192.png", 192, 0.72),
        ("web/icons/Icon-maskable-512.png", 512, 0.72),
        ("website/favicon.png", 32, 0.96),
        ("website/icons/Icon-192.png", 192, 0.92),
        ("website/icons/Icon-512.png", 512, 0.92),
        ("website/icons/Icon-maskable-192.png", 192, 0.72),
        ("website/icons/Icon-maskable-512.png", 512, 0.72),
    ]:
        compose(path, size, pixels, bounds, occupancy, WHITE)
    return 0


if __name__ == "__main__":
    sys.exit(main())
