#!/usr/bin/env python3
"""Buat public/js/icons.js: sprite ikon garis (Lucide, lisensi ISC) + peta emoji -> ikon.

    npm pack lucide-static && tar xzf lucide-static-*.tgz
    python3 tools/mkicons.py <folder>/package/icons

Antarmuka IPSeru! mengganti emoji dengan ikon garis bergaya iOS secara otomatis (js/icons.js).
"""
import json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else "lucide/package/icons"

E = {
 # status & umpan balik
 "✅": "circle-check", "✔": "check", "☑": "square-check", "❌": "circle-x", "⛔": "ban", "🚫": "ban", "⚠": "triangle-alert",
 "❓": "circle-help", "❔": "circle-help", "ℹ": "info", "💡": "lightbulb", "🔔": "bell", "🚨": "siren", "🆘": "life-buoy", "🛟": "life-buoy",
 "⭐": "star", "🌟": "star", "✨": "sparkles", "💫": "sparkles", "🎉": "party-popper", "🎊": "party-popper", "🔥": "flame", "⚡": "zap",
 "❤": "heart", "💚": "heart", "💜": "heart", "🖤": "heart", "💎": "gem", "💠": "gem", "🏆": "trophy", "🥇": "medal", "🥈": "medal", "🥉": "medal",
 "🏅": "medal", "🎖": "award", "👑": "crown", "🎁": "gift", "🎯": "target", "🏁": "flag", "🚩": "flag", "🏳": "flag", "🏴": "flag", "🎌": "flag", "🇮🇩": "flag",
 "🔴": "circle", "🟡": "circle", "🟢": "circle", "🟠": "circle", "🟣": "circle", "🔵": "circle", "🟤": "circle", "⚫": "circle", "⭕": "circle",
 "🟥": "square", "🟩": "square", "🟨": "square", "🟦": "square", "🟪": "square", "🟫": "square", "⬛": "square", "⬜": "square", "🔲": "square-dashed",
 # navigasi & aksi
 "▶": "play", "⏸": "pause", "⏹": "square", "⏭": "skip-forward", "⏮": "skip-back", "⏩": "fast-forward", "⏫": "chevrons-up", "🔄": "refresh-cw", "↩": "undo-2", "↪": "redo-2",
 "🔁": "repeat", "🔀": "shuffle", "🔃": "refresh-cw", "➕": "plus", "➖": "minus", "➗": "divide", "✖": "x", "🔍": "search", "🔎": "search",
 "🔒": "lock", "🔓": "lock-open", "🔐": "lock-keyhole", "🗝": "key-round", "🔑": "key-round", "⚙": "settings", "🛠": "wrench", "🔧": "wrench",
 "🔨": "hammer", "⚒": "hammer", "⛏": "pickaxe", "🗑": "trash-2", "✏": "pencil", "✍": "pen-line", "🖊": "pen", "🖌": "paintbrush", "🖍": "highlighter",
 "📝": "notebook-pen", "📋": "clipboard-list", "📌": "pin", "📍": "map-pin", "🔗": "link", "📎": "paperclip", "✂": "scissors", "📤": "upload",
 "📥": "download", "⬇": "download", "💾": "save", "🖨": "printer", "🏠": "house", "🏡": "house", "🚪": "door-open", "👆": "pointer", "☝": "pointer",
 "👇": "hand", "👋": "hand", "✋": "hand", "🖐": "hand", "🙋": "hand", "🤚": "hand", "👏": "hand-heart", "🙌": "hand-heart", "👍": "thumbs-up", "💪": "biceps-flexed",
 "🤲": "hand-heart", "🙏": "hand-heart", "✊": "hand-fist", "🤝": "handshake", "🌀": "orbit", "🎚": "sliders-horizontal", "⌫": "delete",
 "📶": "signal", "🔋": "battery-full", "🔌": "plug", "💡": "lightbulb", "🔦": "flashlight", "🕯": "flame-kindling", "🧲": "magnet",
 # waktu
 "⏱": "timer", "⏳": "hourglass", "⌛": "hourglass", "⏰": "alarm-clock", "🕰": "clock", "🕑": "clock", "📅": "calendar-days", "🗓": "calendar-days",
 # komunikasi & media
 "💬": "message-circle", "🗣": "megaphone", "📣": "megaphone", "📢": "megaphone", "🎙": "mic", "🎤": "mic", "🎧": "headphones", "🔈": "volume-1",
 "🔇": "volume-x", "🔊": "volume-2", "📞": "phone", "📱": "smartphone", "📲": "smartphone", "📳": "smartphone", "📴": "smartphone", "💻": "laptop",
 "⌨": "keyboard", "🖥": "monitor", "📺": "tv", "📻": "radio", "📡": "satellite-dish", "🛰": "satellite", "✉": "mail", "📨": "mail", "📮": "send",
 "📧": "mail", "🗞": "newspaper", "📰": "newspaper", "📸": "camera", "📷": "camera", "🎬": "clapperboard", "🎞": "film", "🖼": "image", "🎵": "music",
 "🎶": "music", "🎨": "palette", "🎭": "drama", "🎪": "tent", "🎟": "ticket", "🎫": "ticket", "👀": "eye", "👁": "eye", "👂": "ear", "👄": "smile",
 # belajar
 "📖": "book-open", "📚": "library", "📘": "book", "📕": "book", "📗": "book", "📒": "notebook", "📔": "notebook", "📓": "notebook", "📄": "file-text",
 "📑": "files", "🗂": "folder", "🗃": "archive", "📦": "package", "🎓": "graduation-cap", "🏫": "school", "🎒": "backpack", "🧠": "brain",
 "🧩": "puzzle", "🔤": "languages", "🔠": "case-upper", "🔢": "hash", "🧮": "calculator", "📐": "triangle-right", "📏": "ruler", "📊": "chart-column",
 "📈": "trending-up", "📉": "trending-down", "💹": "chart-line", "🔬": "microscope", "🔭": "telescope", "🧪": "flask-conical", "🩺": "stethoscope",
 "📜": "scroll-text", "🧾": "receipt", "🪪": "id-card", "🏷": "tag", "🔺": "triangle", "🔻": "triangle", "▲": None, "🪜": "chart-no-axes-column-increasing",
 "🧭": "compass", "🗺": "map", "🌐": "globe", "🌍": "earth", "🌎": "earth", "🌏": "earth", "🪐": "orbit", "🌌": "sparkles", "🌙": "moon", "☀": "sun",
 "🌞": "sun", "🌦": "cloud-sun-rain", "🌧": "cloud-rain", "🌩": "cloud-lightning", "☁": "cloud", "🌬": "wind", "💨": "wind", "🌡": "thermometer",
 "💧": "droplet", "🌊": "waves", "🧊": "snowflake", "🌋": "mountain-snow", "⛰": "mountain", "🏔": "mountain-snow", "🏞": "trees", "🏜": "sun",
 "🏝": "tree-palm", "🏖": "tree-palm", "🌴": "tree-palm", "🌳": "trees", "🌲": "tree-pine", "🌱": "sprout", "🌿": "leaf", "🍂": "leaf", "🍁": "leaf",
 "🌾": "wheat", "🌸": "flower-2", "🌹": "flower", "🌷": "flower", "🥀": "flower", "🌈": "rainbow", "🪨": "gem", "🌅": "sunrise", "🌃": "moon-star",
 # sosial, ekonomi, politik
 "👤": "user", "👥": "users", "🧑‍🤝‍🧑": "users", "👨‍👩‍👧": "users", "👨‍👩‍👧‍👦": "users", "👶": "baby", "🧒": "user", "🧑": "user", "🧔": "user",
 "👩": "user", "🧓": "user", "👷": "hard-hat", "🧑‍🏫": "presentation", "👩‍🏫": "presentation", "🧑‍💼": "briefcase", "👨‍🌾": "wheat", "👨‍⚖": "gavel",
 "🕴": "user", "🕵": "search-check", "💼": "briefcase", "💰": "coins", "💵": "banknote", "💸": "banknote", "💳": "credit-card", "🏦": "landmark",
 "🛒": "shopping-cart", "🛍": "shopping-bag", "🏪": "store", "🏭": "factory", "🏢": "building-2", "🏙": "building-2", "🏘": "house", "🏚": "house",
 "🏗": "construction", "🚧": "construction", "🏛": "landmark", "⚖": "scale", "🗳": "vote", "🛡": "shield", "⚔": "swords", "🗡": "sword", "🪖": "shield",
 "🏰": "castle", "🏯": "castle", "🕌": "landmark", "🕋": "landmark", "🕍": "landmark", "🛕": "landmark", "⛪": "church", "🛐": "landmark", "📿": "circle-dot",
 "🗽": "landmark", "🗼": "tower-control", "🗿": "landmark", "🏺": "amphora", "🦴": "bone", "🦅": "bird", "🕊": "bird", "🦜": "bird", "🦢": "bird",
 "🐉": "flame", "🐎": "rabbit", "⛓": "link-2", "🚓": "car", "🚗": "car", "🚌": "bus", "🚚": "truck", "🚜": "tractor", "🚢": "ship", "⛴": "ship",
 "🛳": "ship", "⛵": "sailboat", "🛶": "sailboat", "🚣": "sailboat", "⚓": "anchor", "✈": "plane", "🚀": "rocket", "🛗": "arrow-up-down",
 "⛽": "fuel", "🛢": "fuel", "🛣": "route", "🏥": "hospital", "♀": "venus", "♂": "mars", "♻": "recycle", "🧱": "brick-wall", "🪞": "scan-face",
 "🏀": "volleyball", "⚽": "volleyball", "🎢": "chart-spline", "🎡": "ferris-wheel", "🎰": "dices", "🎲": "dices", "🃏": "layers", "🎴": "layers",
 "🕹": "gamepad-2", "🎮": "gamepad-2", "👾": "gamepad-2", "🏃": "footprints", "👣": "footprints", "🤸": "person-standing", "🏟": "trophy",
 "🔮": "sparkles", "🪄": "wand-sparkles", "🧿": "eye", "♾": "infinity", "🎈": "party-popper", "🎂": "cake", "☕": "coffee", "🍳": "cooking-pot",
 "🪑": "armchair", "🧺": "shopping-basket", "🧳": "luggage", "⛲": "droplets", "🕸": "network", "🔩": "nut", "💥": "zap", "☠": "skull", "💀": "skull",
 "🕳": "circle-dashed", "🩹": "bandage", "📦": "package", "🔋": "battery-full", "🤖": "bot", "👽": "bot", "😈": "flame", "👹": "flame",
 "😊": "smile", "😄": "smile", "🙂": "smile", "😉": "smile", "😍": "heart", "😂": "laugh", "😮": "circle-alert", "🤔": "circle-help", "🤨": "circle-help",
 "😴": "moon", "😤": "flame", "😌": "smile", "🤐": "circle-minus", "🤫": "circle-minus", "🙈": "eye-off", "🙅": "ban", "💃": "music", "🦊": "rabbit",
 "🦄": "sparkles", "🐼": "rabbit", "🐯": "rabbit", "🐨": "rabbit", "🐒": "rabbit", "🦁": "rabbit", "🦎": "rabbit", "🦂": "bug", "🦩": "bird",
 "🐑": "rabbit", "🐚": "shell", "🧞": "sparkles", "🧚": "sparkles", "🎩": "sparkles", "🧶": "spool", "🧵": "spool", "📯": "megaphone", "🛖": "tent",
 "🪧": "signpost", "🎣": "fish", "🏷": "tag", "🧷": "paperclip", "🥅": "goal", "🥊": "swords", "🎪": "tent", "🌶": "flame", "🍎": "apple", "🍞": "croissant",
 "🍌": "banana", "🥛": "milk", "🥚": "egg", "🍫": "candy", "🧃": "cup-soda", "🥫": "soup", "🍜": "soup", "🍛": "soup", "🍚": "soup", "🎯": "target",
 "👘": "shirt", "👕": "shirt", "👖": "shirt", "👟": "footprints", "🧢": "shirt", "👓": "glasses", "💇": "scissors", "🎒": "backpack", "🫧": "droplets",
 "♨": "flame", "📏": "ruler", "🪐": "orbit", "🔬": "microscope",
}

def load(name):
    p = os.path.join(SRC, name + ".svg")
    if not os.path.exists(p): return None
    s = open(p, encoding="utf-8").read()
    body = re.search(r"<svg[^>]*>(.*)</svg>", s, re.S).group(1)
    return re.sub(r"\s+", " ", body).strip()

EXTRA = ["house", "gamepad-2", "user", "search", "settings", "chevron-right", "chevron-left", "flame", "play", "book-open", "shuffle",
         "calendar-days", "graduation-cap", "upload", "compass", "book", "smartphone", "send", "target", "ferris-wheel", "footprints",
         "trophy", "bot", "globe", "chart-column", "trending-up", "notebook-pen", "cloud", "palette", "type", "vibrate", "bell", "info",
         "download", "archive-restore", "trash-2", "circle-help", "sparkles", "list-checks", "layers", "brain", "clock", "x", "history",
         "panel-left", "layout-grid", "message-circle", "pencil", "library", "scroll-text", "landmark", "coins", "earth", "handshake",
         "divide", "languages", "pen-line", "timer", "medal", "users", "zap", "sun", "moon", "monitor", "file-text", "plus", "minus", "users-round", "sigma", "pi", "app-window", "panel-left-close", "log-out", "star", "award", "lamp-desk"]

names, emap, miss = {}, {}, []
for e, n in E.items():
    if not n: continue
    b = load(n)
    if b is None: miss.append(f"{e}:{n}"); continue
    names[n] = b; emap[e] = n
for n in EXTRA:
    b = load(n)
    if b is None: miss.append(n); continue
    names[n] = b
if miss: print("TIDAK ADA:", " ".join(miss), file=sys.stderr)

out = ("/* DIBUAT OTOMATIS oleh tools/mkicons.py. Ikon: Lucide (https://lucide.dev), lisensi ISC,\n"
       "   Copyright (c) Lucide Icons and Contributors. */\n"
       "window.IC_SRC=" + json.dumps(names, ensure_ascii=False, separators=(",", ":")) + ";\n"
       "window.IC_EMOJI=" + json.dumps(emap, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(os.path.join(ROOT, "public/js/icons.js"), "w", encoding="utf-8").write(out)
print(f"icons.js: {len(names)} ikon, {len(emap)} emoji, {len(out)//1024} KB", file=sys.stderr)
