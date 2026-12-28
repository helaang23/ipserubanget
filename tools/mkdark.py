#!/usr/bin/env python3
"""Buat public/css/dark.css dari public/css/style.css.

Setiap deklarasi warna diubah ke palet gelap ala iOS:
- latar & bayangan (background, fill, box-shadow): warna terang menjadi permukaan gelap
  (#fff -> ~#1c1c1e), rona pastel menjadi rona gelap yang redup;
- garis (border, outline): warna terang menjadi garis gelap (~#2c2c2e);
- teks (color): warna gelap menjadi terang dengan hue yang sama.
Hanya aturan yang berubah yang ditulis, dengan selektor yang sama, sehingga dark.css
(dimuat sesudah style.css) menimpa warna saja. Jalankan ulang setiap kali style.css diubah:
    python3 tools/mkdark.py
"""
import colorsys, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "public/css/style.css")
DST = os.path.join(ROOT, "public/css/dark.css")

COL = re.compile(r"hsla?\((?:[^()]|\([^()]*\))*\)|#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{4}\b|#[0-9a-fA-F]{3}\b|rgba?\([^)]*\)|\bwhite\b|\bblack\b")


def parse(c):
    c = c.strip()
    if c == "white": return (1, 1, 1, 1)
    if c == "black": return (0, 0, 0, 1)
    if c.startswith("#"):
        h = c[1:]
        if len(h) in (3, 4): h = "".join(x * 2 for x in h)
        r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
        a = int(h[6:8], 16) / 255 if len(h) == 8 else 1
        return (r, g, b, a)
    n = [x.strip() for x in re.split(r"[ ,/]+", c[c.index("(") + 1:-1]) if x.strip()]
    r, g, b = (float(x) / 255 for x in n[:3])
    a = n[3] if len(n) > 3 else "1"
    a = float(a[:-1]) / 100 if a.endswith("%") else float(a)
    return (r, g, b, a)


def fmt(r, g, b, a):
    h = "#%02x%02x%02x" % tuple(max(0, min(255, round(x * 255))) for x in (r, g, b))
    return h if a >= 0.999 else h + "%02x" % round(a * 255)


HSL = re.compile(r"(hsla?\()(.*?)([\d.]+)%(\s*,?\s*)([\d.]+)%(.*)\)$", re.S)

def remap_hsl(c, kind):
    m = HSL.match(c)
    if not m: return None
    s_, l = float(m.group(3)), float(m.group(5)) / 100
    if kind == "text":
        if l >= 0.55: return None
        l2 = 0.96 - l * 0.5
    elif kind == "line":
        if l < 0.6: return None
        l2 = 0.17 + (1 - l) * 0.45; s_ *= 0.6
    else:
        if l < 0.58: return None
        l2 = 0.112 + (1 - l) * 0.5; s_ *= 0.5
    return f"{m.group(1)}{m.group(2)}{s_:.0f}%{m.group(4)}{l2*100:.0f}%{m.group(6)})"

def remap(c, kind):
    if c.lower().startswith("hsl"): return remap_hsl(c, kind)
    r, g, b, a = parse(c)
    h, l, s = colorsys.rgb_to_hls(r, g, b)
    if kind == "text":
        if l >= 0.55: return None
        l2 = 0.96 - l * 0.5
        s2 = min(s, 0.85)
    elif kind == "line":
        if l < 0.6: return None
        l2 = 0.17 + (1 - l) * 0.45
        s2 = s * 0.45
    else:  # surface
        if l < 0.58: return None
        l2 = 0.112 + (1 - l) * 0.5
        s2 = s * 0.5
        if a < 0.999 and l > 0.97: a = min(1, a * 0.6)  # kilau putih transparan -> lebih halus
    r2, g2, b2 = colorsys.hls_to_rgb(h, l2, s2)
    return fmt(r2, g2, b2, a)


def kind_of(prop):
    p = prop.strip().lower()
    if p.startswith("--"): return None
    if p in ("color", "caret-color", "-webkit-text-fill-color", "text-decoration-color", "column-rule-color"): return "text"
    if p.startswith("border") or p.startswith("outline"): return "line"
    if p.startswith("background") or p in ("box-shadow", "fill", "stroke", "accent-color"): return "surface"
    return None


def conv_decls(body, whole=False):
    out, changed = [], False
    for d in split_decls(body):
        if ":" not in d: continue
        prop, val = d.split(":", 1)
        k = kind_of(prop)
        nv = val
        if k:
            def sub(m):
                x = remap(m.group(0), k)
                return x if x else m.group(0)
            nv = COL.sub(sub, val)
        if nv != val:
            changed = True
            out.append(f"{prop.strip()}: {nv.strip()}")
        elif whole:
            out.append(f"{prop.strip()}: {val.strip()}")
    return out, changed


def split_decls(body):
    parts, depth, cur = [], 0, ""
    for ch in body:
        if ch == "(": depth += 1
        if ch == ")": depth -= 1
        if ch == ";" and depth == 0: parts.append(cur); cur = ""
        else: cur += ch
    if cur.strip(): parts.append(cur)
    return [p.strip() for p in parts if p.strip()]


def blocks(css):
    """Bagi CSS level-atas menjadi (prelude, body). Body bisa berisi blok bersarang."""
    i, n, res = 0, len(css), []
    while i < n:
        j = css.find("{", i)
        if j < 0: break
        pre = css[i:j].strip()
        depth, k = 1, j + 1
        while depth and k < n:
            if css[k] == "{": depth += 1
            elif css[k] == "}": depth -= 1
            k += 1
        res.append((pre, css[j + 1:k - 1]))
        i = k
    return res


def run(css, indent=""):
    out = []
    for pre, body in blocks(css):
        if pre.startswith("@media") or pre.startswith("@supports"):
            inner = run(body, indent + "  ")
            if inner: out.append(f"{indent}{pre} {{\n{inner}\n{indent}}}")
        elif pre.startswith("@keyframes"):
            frames, any_ch = [], False
            for fp, fb in blocks(body):
                d, ch = conv_decls(fb, whole=True)
                any_ch |= ch
                frames.append(f"{fp} {{ {'; '.join(d)} }}")
            if any_ch: out.append(f"{indent}{pre} {{ {' '.join(frames)} }}")
        elif pre.startswith("@"):
            continue
        else:
            if pre.strip() == ":root": continue
            d, ch = conv_decls(body)
            if ch: out.append(f"{indent}{pre} {{ {'; '.join(d)}; }}")
    return "\n".join(out)


if __name__ == "__main__":
    css = re.sub(r"/\*.*?\*/", "", open(SRC, encoding="utf-8").read(), flags=re.S)
    res = run(css)
    hdr = "/* DIBUAT OTOMATIS oleh tools/mkdark.py dari style.css. Jangan diedit manual. */\n"
    open(DST, "w", encoding="utf-8").write(hdr + res + "\n")
    print(f"dark.css: {res.count('{')} blok, {len(res)} byte", file=sys.stderr)
