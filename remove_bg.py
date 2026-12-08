import sys
try:
    from rembg import remove
    from PIL import Image
except ImportError:
    print("Please install rembg and Pillow: pip install rembg Pillow")
    sys.exit(1)

input_path = r"C:\Users\Rakhi Badhan\.gemini\antigravity\brain\eeb96244-bffe-49cc-a503-2eb2a13ce1b7\media__1790643136854.jpg"
output_path = r"C:\Users\Rakhi Badhan\.gemini\antigravity\scratch\portfolio\client\src\assets\profile_transparent.png"

try:
    print("Processing image...")
    input_image = Image.open(input_path)
    output_image = remove(input_image)
    output_image.save(output_path)
    print("Background removed successfully!")
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
