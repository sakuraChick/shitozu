"""Normalise the `image` field of every stored product to a public URL path.

Why this exists
---------------
The front end used to load product images with a Vite `import`, which resolves
at build time and emits a hashed filename. Paths coming from the database are
only known at runtime, so an import cannot resolve them. The six product images
now live in `frontend/public/images/`, which Vite copies verbatim, and the
database must store the matching runtime URL.

This script rewrites whatever is currently stored into the canonical form:

    src/assets/images/togawa-sakiko.PNG  ->  /images/togawa-sakiko.PNG
    ./frontend/src/assets/...PNG         ->  /images/togawa-sakiko.PNG
    togawa-sakiko.PNG                    ->  /images/togawa-sakiko.PNG
    /images/togawa-sakiko.PNG            ->  unchanged

The collection is imported from backend.database.stock rather than named here,
so this script cannot drift away from the application's own configuration.

Run from the backend directory:

    uv run python scripts/normalise_image_paths.py --dry-run
    uv run python scripts/normalise_image_paths.py
"""

import argparse
import asyncio
import sys
from pathlib import Path, PurePosixPath

# This script lives outside the package, so `import backend` only resolves if
# the project happens to be installed in the environment. Adding src/ to the
# path makes it work either way.
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "src"))

from backend.database.mongodb import client  # noqa: E402
from backend.database.stock import stock  # noqa: E402

PUBLIC_IMAGE_PREFIX = "/images"

# The images that were moved into frontend/public/images/. A stored value
# naming anything else is reported rather than rewritten, because it probably
# means the catalogue and the repository have drifted apart.
KNOWN_IMAGE_FILES = {
    "togawa-sakiko.PNG",
    "wakaba-mutsumi.JPG",
    "awa-subaru.JPG",
    "iseri-nina.JPG",
    "kawaragi-momoka.jpeg",
    "kita-ikuyo.PNG",
}


def to_public_path(stored_value: str) -> str:
    """Reduce any stored form to `/images/<filename>`."""
    filename = PurePosixPath(stored_value.replace("\\", "/")).name
    return f"{PUBLIC_IMAGE_PREFIX}/{filename}"


async def main(dry_run: bool) -> None:
    updated = 0
    already_correct = 0
    unrecognised: list[tuple[str, str]] = []

    async for product in stock.find({}):
        slug = product.get("slug", "<no slug>")
        current = product.get("image")

        if not current:
            unrecognised.append((slug, "<missing image field>"))
            continue

        target = to_public_path(current)

        if target.rsplit("/", 1)[-1] not in KNOWN_IMAGE_FILES:
            unrecognised.append((slug, current))
            continue

        if current == target:
            already_correct += 1
            continue

        print(f"  {slug:<10} {current}  ->  {target}")
        if not dry_run:
            await stock.update_one({"_id": product["_id"]}, {"$set": {"image": target}})
        updated += 1

    print()
    print(f"  rewritten     : {updated}{' (dry run, nothing saved)' if dry_run else ''}")
    print(f"  already correct: {already_correct}")

    if unrecognised:
        print(f"  UNRECOGNISED  : {len(unrecognised)} — not a file in public/images/")
        for slug, value in unrecognised:
            print(f"    {slug:<10} {value}")

    await client.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Report the changes without writing to the database.",
    )
    asyncio.run(main(parser.parse_args().dry_run))
