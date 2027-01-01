# Kit communication Site AZ

Supports de lancement : carte de visite, flyer A5, affiche A4, textes.

Ouvrir [`kit.html`](./kit.html) dans le navigateur.

## Imprimer

1. Ouvrir la page du support (`carte.html`, `flyer.html` ou `affiche.html`).
2. Imprimer, échelle **100 % / taille réelle**.
3. Désactiver les en-têtes et pieds de page du navigateur.
4. Carte : 85 × 55 mm, recto verso, papier 350 g.
5. Flyer : A5, recto verso, papier 170 g.
6. Affiche : A4, recto seul.

Les PDF générés sont dans ce dossier s’ils ont été exportés.

## Coordonnées utilisées

- Lucie Germain
- Site AZ
- Oise · partout en France
- `contact@site-az.fr`
- Site en ligne : https://luciecreations60.github.io/sites-artisans/

Le téléphone n’apparaît pas : il n’est pas encore renseigné dans le projet.
L’adresse postale et le SIRET non plus : l’immatriculation est encore en cours.

## Domaine site-az.fr

Le domaine a été enregistré le 1er janvier 2027. Au moment de la création de ce kit, `site-az.fr` affiche encore la page OVH « Site en construction ». Le QR code pointe donc vers l’adresse GitHub Pages, qui fonctionne.

Quand le domaine servira le site :

1. Remplacer l’URL dans les fichiers HTML et dans `textes.md`.
2. Régénérer `assets/qr-site.svg`.
3. Réimprimer.

## Régénérer le QR code

```bash
python3 - <<'PY'
import qrcode
from qrcode.image.svg import SvgPathImage
url = "https://luciecreations60.github.io/sites-artisans/"
qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, box_size=10, border=2)
qr.add_data(url)
qr.make(fit=True)
img = qr.make_image(image_factory=SvgPathImage)
img.save("communication/assets/qr-site.svg")
PY
```
