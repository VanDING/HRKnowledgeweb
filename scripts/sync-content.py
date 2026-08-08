#!/usr/bin/env python3
"""Synchronize the HRKnowledge wiki and views into the Web content tree."""

from __future__ import annotations

import os
import shutil
import sys
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_SOURCE = PROJECT_ROOT.parent / "HRKnowledge"
SOURCE_ROOT = Path(os.environ.get("HR_KNOWLEDGE_ROOT", DEFAULT_SOURCE)).expanduser()


def sync_tree(source: Path, target: Path, skip: set[Path] | None = None) -> int:
    skip = skip or set()
    copied = 0

    for source_path in sorted(source.rglob("*")):
        if not source_path.is_file() or source_path.name == ".DS_Store":
            continue

        relative = source_path.relative_to(source)
        if relative in skip:
            continue

        target_path = target / relative
        target_path.parent.mkdir(parents=True, exist_ok=True)
        if source_path.suffix.lower() == ".md":
            normalized = source_path.read_bytes().replace(b"\r\n", b"\n").replace(b"\r", b"\n")
            target_path.write_bytes(normalized)
        else:
            shutil.copy2(source_path, target_path)
        copied += 1

    return copied


def main() -> int:
    if not SOURCE_ROOT.is_dir():
        print(f"HRKnowledge source not found: {SOURCE_ROOT}", file=sys.stderr)
        return 1

    trees = [
        (SOURCE_ROOT / "wiki", PROJECT_ROOT / "src/content/wiki", set()),
        # README.md is documentation, not a View. Keep the Web's _README.md
        # so Astro's content loader does not treat it as a collection entry.
        (SOURCE_ROOT / "views", PROJECT_ROOT / "src/content/views", {Path("README.md"), Path("_README.md")}),
    ]

    total = 0
    for source, target, skip in trees:
        if not source.is_dir():
            print(f"Content tree not found: {source}", file=sys.stderr)
            return 1
        copied = sync_tree(source, target, skip)
        total += copied
        print(f"synced {copied:>4} files: {source} -> {target}")

    print(f"total synced: {total} files")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
