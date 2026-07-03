import os
import glob
from PIL import Image, ImageOps

def make_dark_theme_logo(img, out_path, remove_border=False):
    if remove_border:
        w, h = img.size
        # Trim 3% to remove the blue border (it looks thin in the prompt image)
        crop_x = int(w * 0.03)
        crop_y = int(h * 0.03)
        img = img.crop((crop_x, crop_y, w - crop_x, h - crop_y))
    
    gray = ImageOps.grayscale(img)
    inverted = ImageOps.invert(gray)
    
    # Increase opacity by multiplying values
    inverted = inverted.point(lambda p: min(255, int(p * 2.0)))
    
    white_img = Image.new("RGBA", img.size, (255, 255, 255, 255))
    white_img.putalpha(inverted)
    
    # Auto-crop transparent space
    bbox = white_img.getbbox()
    if bbox:
        white_img = white_img.crop(bbox)
        
    white_img.save(out_path, "PNG")

os.makedirs("src/assets/clients", exist_ok=True)

# Find all files in the directory
files = glob.glob("C:/Users/User/.gemini/antigravity/brain/tempmediaStorage/*.*")
print("Found files:", files)

for f in files:
    if not f.lower().endswith(('.png', '.jpg', '.jpeg', '.webp')):
        continue
    img = Image.open(f).convert("RGB")
    w, h = img.size
    print(f"File {f}: {w}x{h}")
    
    # The grid is 5 columns and 3 rows. Its width is significantly larger than height.
    if w > h * 2:
        print("-> Detected as grid!")
        cw = w / 5.0
        ch = h / 3.0
        count = 1
        for row in range(3):
            for col in range(5):
                left = int(col * cw)
                upper = int(row * ch)
                right = int((col + 1) * cw)
                lower = int((row + 1) * ch)
                piece = img.crop((left, upper, right, lower))
                make_dark_theme_logo(piece, f"src/assets/clients/client_{count}.png", remove_border=True)
                count += 1
    else:
        print("-> Detected as single logo!")
        name = os.path.basename(f).split(".")[0]
        make_dark_theme_logo(img, f"src/assets/clients/logo_{name}.png", remove_border=False)

print("Processing complete.")
