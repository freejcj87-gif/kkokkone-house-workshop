"""Turn the self-contained workshop game into a cacheable static site."""
import argparse
import base64
import hashlib
import gzip
from io import BytesIO
import os
from pathlib import Path
import re
from tempfile import NamedTemporaryFile

from PIL import Image


ROOT = Path(__file__).resolve().parents[2]
MARKER = "<!-- Built by kkokkone build_web.py -->"
IMAGE_URL = re.compile(r"""(?P<quote>["'])data:image/(?P<kind>webp|png|jpeg|gif);base64,(?P<data>[A-Za-z0-9+/=]+)(?P=quote)""")
EXTENSION = {"webp": "webp", "png": "png", "jpeg": "jpg", "gif": "gif"}
MODEL_URL = re.compile(r"""(?P<quote>["'])data:model/gltf-binary;base64,(?P<data>[A-Za-z0-9+/=]+)(?P=quote)""")

SCRIPT_URL = re.compile(r"""(?P<quote>["'])data:text/javascript;base64,(?P<data>[A-Za-z0-9+/=]+)(?P=quote)""")


def write_changed(path, payload):
    if path.is_symlink():
        raise ValueError(f"Refusing to replace symbolic link {path}")
    if path.exists() and path.read_bytes() == payload:
        return
    with NamedTemporaryFile(dir=path.parent, prefix=".build-", delete=False) as handle:
        temp = Path(handle.name)
        handle.write(payload)
    try:
        os.replace(temp, path)
    finally:
        temp.unlink(missing_ok=True)


def build(source, output):
    source, output = source.resolve(), output.resolve()
    index, image_dir = output / "index.html", output / "img"
    model_dir, island_dir = output / "models", output / "island"
    if source == index or image_dir.is_symlink() or model_dir.is_symlink() or island_dir.is_symlink() or index.is_symlink():
        raise ValueError("Choose a separate, ordinary directory for the web build.")
    if index.exists() and MARKER.encode() not in index.read_bytes():
        raise FileExistsError(f"An unrelated index.html is already present in {output}")
    original = source.read_text(encoding="utf-8")
    assets = {}

    def extract(match):
        kind = match["kind"]
        raw = base64.b64decode(match["data"], validate=True)
        digest = hashlib.sha256(raw).hexdigest()
        name = f"{digest}.{EXTENSION[kind]}"
        if name not in assets:
            with Image.open(BytesIO(raw)) as image:
                if image.format.lower() != kind:
                    raise ValueError(f"Unexpected image format for {name}")
                image.verify()
            assets[name] = raw
        return match["quote"] + "img/" + name + match["quote"]

    document, total = IMAGE_URL.subn(extract, original)
    def extract_model(match):
        raw = base64.b64decode(match["data"], validate=True)
        if raw[:8] != b"glTF\x02\x00\x00\x00" or int.from_bytes(raw[8:12], "little") != len(raw):
            raise ValueError("Invalid Blender glTF binary")
        suffix = ".glb"
        if len(raw)>6_000_000:
            raw = gzip.compress(raw, compresslevel=6, mtime=0)
            # Deterministic gzip header on macOS, Linux and Windows.
            raw = raw[:9]+b"\xff"+raw[10:]
            suffix = ".gz"
        name = hashlib.sha256(raw).hexdigest() + suffix
        assets[name] = raw
        return match["quote"] + "models/" + name + match["quote"]
    document = MODEL_URL.sub(extract_model, document)
    def extract_script(match):
        raw = base64.b64decode(match["data"], validate=True)
        name = hashlib.sha256(raw).hexdigest() + ".js"
        assets[name] = raw
        return match["quote"] + "island/" + name + match["quote"]
    document = SCRIPT_URL.sub(extract_script, document)
    if not assets or re.search(r"data:image/[^,;]+;base64,[A-Za-z0-9+/=]{12}", document):
        raise ValueError("The input must be a complete offline game with only supported embedded images.")
    # Hidden study art and the alternate cover load only when their screen is visible.
    document = re.sub(r'<img\b(?=[^>]*\bdata-art=)(?![^>]*\bloading=)', '<img loading="lazy"', document)
    # Point the browser's tab icon at the game's existing chick instead of /favicon.ico.
    chick = re.search(r'"chick-guide":"(img/[a-f0-9]+\.[a-z]+)"', document)
    if not chick or document.count("</head>") != 1:
        raise ValueError("The game head or chick artwork was not found.")
    head = MARKER + f'\n<link rel="icon" href="{chick[1]}">\n'
    document = document.replace("</head>", head + "</head>", 1)
    output.mkdir(parents=True, exist_ok=True)
    image_dir.mkdir(exist_ok=True)
    model_dir.mkdir(exist_ok=True)
    island_dir.mkdir(exist_ok=True)
    for name, raw in assets.items():
        path = (model_dir if name.endswith((".glb",".gz")) else island_dir if name.endswith(".js") else image_dir) / name
        if path.is_symlink() or (path.exists() and path.read_bytes() != raw):
            raise FileExistsError(f"Existing asset does not match its content hash: {path}")
        if not path.exists():
            write_changed(path, raw)
    marker = output / ".nojekyll"
    if not marker.exists():
        write_changed(marker, b"")
    # Publish the entry point last. Previous HTML keeps working with the old image hashes.
    encoded = document.encode("utf-8")
    write_changed(index, encoded)
    print(f"{total} embedded references -> {len(assets)} reusable files. "
          f"HTML {source.stat().st_size:,} -> {len(encoded):,} bytes. "
          f"Static assets {sum(map(len, assets.values())):,} bytes.")
    print(index)


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--input", type=Path, default=ROOT / "outputs/첫-집-체험-2026-12-08.html")
    cli.add_argument("--out", type=Path, required=True)
    args = cli.parse_args()
    build(args.input, args.out)
