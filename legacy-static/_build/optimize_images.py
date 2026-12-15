import os, glob, sys
from PIL import Image
os.chdir(sys.argv[1])
def to_jpg(src, dst, maxw):
    im = Image.open(src)
    if im.mode in ("RGBA","P","LA"):
        im = im.convert("RGBA"); bg = Image.new("RGB", im.size, (255,255,255)); bg.paste(im, mask=im.split()[-1]); im = bg
    else: im = im.convert("RGB")
    if im.width > maxw: im = im.resize((maxw, round(im.height*maxw/im.width)), Image.LANCZOS)
    im.save(dst + ".tmp", "JPEG", quality=80, optimize=True, progressive=True)
    if src != dst: os.remove(src)
    os.replace(dst + ".tmp", dst)
    print(dst, im.size, os.path.getsize(dst)//1024, "KB")
for f in sorted(glob.glob("gallery/*")):
    to_jpg(f, os.path.splitext(f)[0] + ".jpg", 1400)
to_jpg("tech.png", "tech.jpg", 1400)
to_jpg("city.png", "city.jpg", 1000)
to_jpg("growth.jpg", "growth.jpg", 1400)
lg = Image.open("logo.png").convert("RGBA"); lg = lg.crop(lg.getbbox())
if lg.width > 520: lg = lg.resize((520, round(lg.height*520/lg.width)), Image.LANCZOS)
lg.save("logo.png", optimize=True); print("logo", lg.size, os.path.getsize("logo.png")//1024, "KB")
