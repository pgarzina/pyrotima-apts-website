"""Copy the unit photos (resized) into src/assets and print the TS photo lists.

This is the script that produced the current room-NN, studio-NN and
two-bedroom-NN photos (from the owner's "final" photo folders). It resizes
each photo to 2000px on the long side at JPEG quality 82 using macOS `sips`,
names them in the listed order, and prints `photo('…', '…')` lines to paste
into the `photos` lists in src/data/units.ts.

Usage: python3 -I context/tools/photos.py <source folder> src/assets
  <source folder> must contain the three folders named below. Every file in a
  folder must be listed exactly once (the script checks). The first photo of
  each unit is its main photo.
"""
import subprocess
import sys
from pathlib import Path

src, assets = Path(sys.argv[1]), Path(sys.argv[2])

# (folder, file prefix, [(source file, alt text), ...]) — first photo is the main one
UNITS = [
    ('room final', 'room', [
        ('3.JPG', 'Room with queen-size bed, wardrobe and fold-out table'),
        ('2.JPG', 'Fold-out table and bed'),
        ('4.JPG', 'Queen-size bed by the window'),
        ('11.JPG', 'Private bathroom'),
        ('7.JPG', 'Bed with TV on the wall'),
        ('9.JPG', 'Bathroom with shower'),
        ('8.JPG', 'Bed and fold-out table'),
        ('1.JPG', 'Room towards the window'),
        ('5.JPG', 'Fold-out table and two chairs'),
        ('6.JPG', 'Wardrobe'),
        ('10.JPG', 'Bathroom'),
        ('12.JPG', 'Shower'),
    ]),
    ('studio final', 'studio', [
        ('9.JPG', 'Studio with queen-size bed'),
        ('1.JPG', 'Studio with the bed and kitchen'),
        ('4.JPG', 'Kitchen'),
        ('18.JPG', 'Bathroom with shower'),
        ('7.JPG', 'Table set for two'),
        ('2.JPG', 'Bed and kitchen corner'),
        ('11.JPG', 'Queen-size bed'),
        ('12.JPG', 'Bed and wardrobe'),
        ('13.JPG', 'Wardrobe'),
        ('8.JPG', 'Kitchen and table'),
        ('6.JPG', 'Kitchen'),
        ('3.JPG', 'Kitchen counter'),
        ('5.JPG', 'Kitchen corner'),
        ('10.JPG', 'Studio towards the window'),
        ('14.JPG', 'Wardrobe and bathroom door'),
        ('15.JPG', 'Bathroom sink and mirror'),
        ('16.JPG', 'Bathroom sink'),
        ('17.JPG', 'Shower'),
        ('19.JPG', 'Bathroom'),
    ]),
    ('two bedroom apt final', 'two-bedroom', [
        ('LGP_7476.jpg', 'Living room with sofa and dining table'),
        ('LGP_7499.jpg', 'Bedroom'),
        ('LGP_7563.jpg', 'Kitchen'),
        ('LGP_7573.jpg', 'Dining table'),
        ('LGP_7551.jpg', 'Bathroom'),
        ('LGP_7469.jpg', 'Living and dining area'),
        ('LGP_7474.jpg', 'Living and dining area'),
        ('LGP_7479.jpg', 'Living room with sofa'),
        ('LGP_7483.jpg', 'Sofa bed and dining table'),
        ('LGP_7484.jpg', 'Dining table and TV'),
        ('LGP_7567.jpg', 'Coffee table and armchair'),
        ('LGP_7569.jpg', 'Living room'),
        ('LGP_7579.jpg', 'Dining and coffee tables'),
        ('LGP_7572.jpg', 'Dining table'),
        ('LGP_7501.jpg', 'Bedroom'),
        ('LGP_7504_1.jpg', 'Bedroom'),
        ('LGP_7526.jpg', 'Bedroom with wardrobe'),
        ('LGP_7523.jpg', 'Bedroom with mirror'),
        ('LGP_7489.jpg', 'Bedroom with desk'),
        ('LGP_7491.jpg', 'Bedroom'),
        ('LGP_7494.jpg', 'Bedroom'),
        ('LGP_7498.jpg', 'Bedroom'),
        ('LGP_7575.jpg', 'Bedroom'),
        ('LGP_7512.jpg', 'Desk'),
        ('LGP_7514_1.jpg', 'Desk and mirror'),
        ('LGP_7516.jpg', 'Desk and mirror'),
        ('LGP_7531.jpg', 'Second bedroom'),
        ('LGP_7542.jpg', 'Second bedroom'),
        ('LGP_7580.jpg', 'Second bedroom'),
        ('LGP_7558.jpg', 'Kitchen'),
        ('LGP_7565.jpg', 'Kitchen'),
        ('LGP_7566.jpg', 'Kitchen corner'),
        ('LGP_7552.jpg', 'Bathroom'),
        ('LGP_7555.jpg', 'Bathroom sink and shower'),
        ('LGP_7556.jpg', 'Bathroom sink'),
        ('LGP_7557.jpg', 'Bathroom'),
        ('LGP_7548.jpg', 'View from the window onto the street'),
        ('LGP_7549.jpg', 'View from the window onto the street'),
    ]),
]

for folder, prefix, photos in UNITS:
    files = {p.name for p in (src / folder).iterdir() if p.name != '.DS_Store'}
    used = [f for f, _ in photos]
    assert len(used) == len(set(used)), f'{prefix}: a photo is listed twice'
    assert set(used) == files, f'{prefix}: listed {sorted(set(used) ^ files)} differs from folder'
    print(f'\t\t// {prefix}')
    for i, (name, alt) in enumerate(photos, 1):
        out = assets / f'{prefix}-{i:02d}.jpg'
        subprocess.run(
            ['sips', '-Z', '2000', '-s', 'format', 'jpeg', '-s', 'formatOptions', '82',
             str(src / folder / name), '--out', str(out)],
            check=True, capture_output=True,
        )
        print(f"\t\t\tphoto('{out.name}', '{alt}'),")
