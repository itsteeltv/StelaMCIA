from PIL import Image
import os

def extract_face(input_path, output_path):
    if not os.path.exists(input_path):
        print("Erreur : skin.png introuvable")
        return

    img = Image.open(input_path)
    # Dans un skin 64x64, le visage est en (8, 8, 16, 16)
    face = img.crop((8, 8, 16, 16))
    # On l'agrandit pour qu'il soit net sur le web
    face = face.resize((128, 128), Image.Resampling.NEAREST)
    face.save(output_path)
    print("Visage extrait avec succès !")

if __name__ == "__main__":
    extract_face("skin.png", "public/face.png")