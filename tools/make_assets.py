#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, offline, deterministic)."""
import math, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ACCENT = "#facc15"; ACCENT2 = "#4ade80"; MOTIF = "helix"
TITLE = "ARA 1621 · DNA and Genetics Lab"; SUB = "Double helix ladder"; CARDS = [('GC CONTENT', '40 %'), ('CODONS', '5'), ('DOMINANT', '75 %')]
def font(size, bold=False):
    p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p, size) if os.path.exists(p) else ImageFont.load_default()
def hx(c): return tuple(int(c[i:i+2], 16) for i in (1, 3, 5))
def frame(t=0.0):
    W, H = 1200, 750
    img = Image.new("RGB", (W, H), (7, 13, 22)); d = ImageDraw.Draw(img, "RGBA")
    for y in range(H):
        d.line([(0, y), (W, y)], fill=(7 + int(9*y/H), 13 + int(16*y/H), 22 + int(24*y/H)))
    d.ellipse([-180, -220, 420, 320], fill=hx(ACCENT) + (52,))
    d.ellipse([820, 420, 1360, 900], fill=hx(ACCENT2) + (42,))
    d.rounded_rectangle([48, 36, 620, 92], 28, fill=(255, 255, 255, 18), outline=(255, 255, 255, 45))
    d.text((72, 50), TITLE, font=font(26, True), fill=(235, 248, 255))
    for i, lab in enumerate(["EN", "PT", "ES"]):
        x = 930 + i * 72
        d.rounded_rectangle([x, 36, x + 60, 92], 28, fill=hx(ACCENT) if i == 0 else (255, 255, 255, 20))
        d.text((x + 16, 52), lab, font=font(20, True), fill=(4, 18, 24) if i == 0 else (220, 240, 250))
    d.text((52, 118), SUB, font=font(30, True), fill=(240, 250, 255))
    d.rounded_rectangle([48, 180, 700, 690], 32, fill=(255, 255, 255, 16), outline=(255, 255, 255, 50), width=2)
    if MOTIF == "wall":
        cols = [(239, 68, 68), (51, 65, 85), (56, 189, 248)]
        for i, c in enumerate(cols):
            d.rounded_rectangle([110 + i*180, 250, 270 + i*180, 590], 22, fill=c + (225,))
        for i in range(3):
            y = 320 + i * 110; x = 140 + int(420 * ((t + i/3) % 1.0))
            d.polygon([(x, y), (x + 52, y + 20), (x, y + 40)], fill=(255, 255, 255))
        d.text((110, 612), "HOT -> SLAB -> COLD", font=font(24, True), fill=hx(ACCENT))
    elif MOTIF == "sankey":
        d.polygon([(110, 280), (640, 300), (640, 430), (110, 410)], fill=hx(ACCENT) + (220,))
        d.polygon([(110, 430), (640, 500), (640, 570), (110, 500)], fill=hx(ACCENT2) + (210,))
        d.rounded_rectangle([96, 268, 122, 512], 12, fill=(232, 246, 255))
        d.rounded_rectangle([628, 288, 654, 582], 12, fill=(232, 246, 255))
        x = 150 + int(440 * t)
        d.ellipse([x, 340, x + 26, 366], fill=(255, 255, 255))
        d.text((110, 612), "USEFUL + LOSSES = INPUT", font=font(24, True), fill=hx(ACCENT))
    elif MOTIF == "cell":
        d.ellipse([140, 230, 620, 640], fill=hx(ACCENT) + (60,), outline=hx(ACCENT), width=5)
        d.ellipse([320, 360, 450, 490], fill=hx(ACCENT))
        d.ellipse([360, 400, 410, 450], fill=(11, 20, 32))
        for x, y, r, c in [(220, 320, 34, hx(ACCENT2)), (500, 300, 26, (244, 114, 182)),
                           (520, 500, 38, (74, 222, 128)), (230, 520, 22, (250, 204, 21))]:
            rr = r + int(4 * math.sin(t * 6.28 + x))
            d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=c + (230,))
        d.text((110, 652), "ANIMAL / PLANT ORGANELLES", font=font(24, True), fill=hx(ACCENT))
    elif MOTIF == "helix":
        p1, p2 = [], []
        for i in range(61):
            y = 225 + i * 7; ph = i / 5.0 + t * 2.0
            p1.append((375 + 150 * math.sin(ph), y)); p2.append((375 - 150 * math.sin(ph), y))
            if i % 6 == 0:
                d.line([p1[-1], p2[-1]], fill=(255, 255, 255, 130), width=6)
        d.line(p1, fill=hx(ACCENT), width=13, joint="curve")
        d.line(p2, fill=hx(ACCENT2), width=13, joint="curve")
        d.text((110, 652), "DNA -> mRNA -> PROTEIN", font=font(24, True), fill=hx(ACCENT))
    elif MOTIF == "tree":
        branches = [(375, 640, 375, 430), (375, 500, 210, 350), (375, 500, 545, 350),
                    (375, 430, 290, 300), (375, 430, 465, 300), (210, 350, 140, 270),
                    (545, 350, 615, 270), (290, 300, 250, 240), (465, 300, 510, 240)]
        for a, b, c, e in branches:
            d.line([(a, b), (c, e)], fill=hx(ACCENT), width=13)
        for x, y, r, c in [(140, 262, 26, hx(ACCENT)), (250, 232, 21, hx(ACCENT2)),
                           (510, 232, 21, (250, 204, 21)), (615, 262, 26, hx(ACCENT2))]:
            rr = r + int(3 * math.sin(t * 6.28 + x))
            d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=c)
        d.text((110, 652), "3800 Mya -> TODAY", font=font(24, True), fill=hx(ACCENT))
    elif MOTIF == "web":
        nodes = [(190, 540, 58, (74, 222, 128)), (375, 330, 74, hx(ACCENT)),
                 (565, 540, 62, hx(ACCENT2)), (375, 575, 40, (250, 204, 21))]
        for a, b, c, e in [(190, 540, 375, 330), (375, 330, 565, 540), (190, 540, 375, 575),
                           (565, 540, 375, 575), (375, 330, 375, 575)]:
            d.line([(a, b), (c, e)], fill=(255, 255, 255, 120), width=6)
        for x, y, r, c in nodes:
            rr = r + int(5 * math.sin(t * 6.28 + x / 50))
            d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=c + (235,), outline=(255, 255, 255), width=3)
        d.text((110, 652), "GRASS - PREY - PREDATOR", font=font(24, True), fill=hx(ACCENT))
    else:  # leaf
        for i in range(6):
            x = 150 + i * 62
            d.line([(x, 230), (x + 52, 330)], fill=(250, 204, 21), width=9)
        d.ellipse([105, 215, 185, 295], fill=(250, 204, 21))
        d.pieslice([150, 300, 650, 660], start=200, end=20, fill=hx(ACCENT2) + (235,))
        d.line([(190, 600), (590, 380)], fill=(6, 40, 26), width=10)
        x = 240 + int(300 * t)
        d.ellipse([x, 470 - int(90 * t), x + 24, 494 - int(90 * t)], fill=(255, 255, 255))
        d.text((110, 652), "LIGHT + CO2 + WATER", font=font(24, True), fill=hx(ACCENT))
    for i, (lab, val) in enumerate(CARDS):
        y = 180 + i * 132
        d.rounded_rectangle([732, y, 1152, y + 112], 28, fill=(255, 255, 255, 18), outline=(255, 255, 255, 45))
        d.text((762, y + 18), lab, font=font(19, True), fill=hx(ACCENT))
        d.text((762, y + 48), val, font=font(36, True), fill=(255, 255, 255))
    return img
def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(0.35).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame(i / 11) for i in range(12)]
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True,
                   append_images=frames[1:], duration=140, loop=0)
    print("assets ok")
if __name__ == "__main__":
    main()
