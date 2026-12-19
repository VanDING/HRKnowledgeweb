#!/usr/bin/env python3
"""Synchronize the HRKnowledge wiki and views into the Web content tree.

The source repository is authoritative. This script normalizes Markdown line
endings, writes only changed files, records the source revision, and prunes
only files that were created by an earlier sync and have not been edited in
the Web repository since then.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
from dataclasses import dataclass
from datetime import datetime
from pathlib import Path


PROJECT_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_SOURCE = PROJECT_ROOT.parent / "HRKnowledge"
SOURCE_ROOT = Path(os.environ.get("HR_KNOWLEDGE_ROOT", DEFAULT_SOURCE)).expanduser()
MANIFEST_PATH = PROJECT_ROOT / ".content-sync-manifest.json"
MANIFEST_VERSION = 1


@dataclass(frozen=True)
class ManagedFile:
    key: str
    source: Path
    target: Path
    content: bytes
    digest: str


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description=__doc__)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument(
        "--dry-run",
        action="store_true",
        help="show content drift without writing files",
    )
    mode.add_argument(
        "--check",
        action="store_true",
        help="exit with status 1 when the Web content is out of sync",
    )
    mode.add_argument(
        "--check-snapshot",
        action="store_true",
        help="check local Web files against the saved manifest without reading the upstream checkout",
    )
    return parser.parse_args()


def normalized_content(path: Path) -> bytes:
    content = path.read_bytes()
    if path.suffix.lower() == ".md":
        return content.replace(b"\r\n", b"\n").replace(b"\r", b"\n")
    return content


def published_markdown(content: bytes) -> bytes:
    """Promote upstream drafts only in the top-level YAML publishing status."""
    header = re.match(rb"(?:\xef\xbb\xbf)?---\n.*?(?=^---[ \t]*$)", content, re.M | re.S)
    if not header:
        return content
    published = re.sub(
        rb"""^(status[ \t]*:(?:[ \t]*\n)?[ \t]+)(["']?)draft\2(?=[ \t]*$|[ \t]+#)""",
        rb"\1\2stable\2",
        header.group(),
        flags=re.M,
    )
    return published + content[header.end():]


def sha256(content: bytes) -> str:
    return hashlib.sha256(content).hexdigest()


def valid_frontmatter(files: dict[str, ManagedFile]) -> bool:
    headers = {}
    for key, item in files.items():
        if not key.endswith(".md") or item.source.name.startswith("_"):
            continue
        raw = item.content.decode("utf-8-sig")
        if not raw.startswith("---\n"):
            continue
        parts = re.split(r"(?m)^---[ \t]*$", raw[4:], maxsplit=1)
        if len(parts) != 2:
            print(f"Unclosed frontmatter in {key}", file=sys.stderr)
            return False
        headers[key] = parts[0]
    check = PROJECT_ROOT / "scripts" / "check-frontmatter.mjs"
    try:
        result = subprocess.run(
            ["node", "--experimental-strip-types", str(check)],
            input=json.dumps(headers).encode("utf-8"),
            cwd=PROJECT_ROOT,
        )
    except OSError as error:
        print(f"Cannot run metadata check: {error}", file=sys.stderr)
        return False
    return result.returncode == 0


def collect_tree(
    source: Path,
    target: Path,
    manifest_prefix: str,
    skip: set[Path] | None = None,
    *,
    publish: bool = False,
) -> dict[str, ManagedFile]:
    skip = skip or set()
    managed: dict[str, ManagedFile] = {}

    for source_path in sorted(source.rglob("*")):
        if not source_path.is_file() or source_path.name == ".DS_Store":
            continue

        if re.search(r"(?:\.bak(?:[-.].*)?|\.tmp|~)$", source_path.name, re.I):
            continue

        relative = source_path.relative_to(source)
        if relative in skip:
            continue

        content = normalized_content(source_path)
        # Always compare the actual Web bytes when checking a saved snapshot.
        if publish and source_path.suffix.lower() == ".md":
            content = published_markdown(content)
        key = f"{manifest_prefix}/{relative.as_posix()}"
        managed[key] = ManagedFile(
            key=key,
            source=source_path,
            target=target / relative,
            content=content,
            digest=sha256(content),
        )

    return managed


def load_manifest() -> dict:
    if not MANIFEST_PATH.is_file():
        return {"version": MANIFEST_VERSION, "files": {}}
    try:
        data = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as error:
        raise RuntimeError(f"Cannot read sync manifest: {error}") from error
    if data.get("version") != MANIFEST_VERSION or not isinstance(data.get("files"), dict):
        raise RuntimeError(f"Unsupported sync manifest: {MANIFEST_PATH}")
    return data


def source_git_state() -> tuple[str | None, bool | None]:
    try:
        revision = subprocess.run(
            ["git", "rev-parse", "HEAD"],
            cwd=SOURCE_ROOT,
            check=True,
            capture_output=True,
            text=True,
        ).stdout.strip()
        dirty = bool(
            subprocess.run(
                ["git", "status", "--porcelain"],
                cwd=SOURCE_ROOT,
                check=True,
                capture_output=True,
                text=True,
            ).stdout.strip()
        )
        return revision, dirty
    except (OSError, subprocess.CalledProcessError):
        return None, None


def print_paths(label: str, paths: list[str], limit: int = 30) -> None:
    if not paths:
        return
    print(f"{label} ({len(paths)}):")
    for path in paths[:limit]:
        print(f"  {path}")
    if len(paths) > limit:
        print(f"  ... and {len(paths) - limit} more")


def remove_empty_directories(root: Path) -> None:
    for directory in sorted(
        (path for path in root.rglob("*") if path.is_dir()),
        key=lambda path: len(path.parts),
        reverse=True,
    ):
        try:
            directory.rmdir()
        except OSError:
            pass


def check_snapshot(files: dict[str, ManagedFile], manifest: dict) -> int:
    previous = manifest["files"]
    if not previous:
        print("No managed snapshot in the sync manifest.", file=sys.stderr)
        return 2
    added = sorted(files.keys() - previous.keys())
    missing = sorted(previous.keys() - files.keys())
    changed = sorted(key for key in files.keys() & previous.keys()
                     if files[key].digest != previous[key])
    print(f"Web snapshot: {len(files)} managed, {len(added)} added, "
          f"{len(changed)} modified, {len(missing)} missing")
    print_paths("added", added)
    print_paths("modified", changed)
    print_paths("missing", missing)
    valid = valid_frontmatter(files)
    return 1 if added or changed or missing or not valid else 0


def main() -> int:
    args = parse_args()
    source_root = PROJECT_ROOT / "src/content" if args.check_snapshot else SOURCE_ROOT
    if not source_root.is_dir():
        print(f"HRKnowledge source not found: {source_root}", file=sys.stderr)
        return 2

    trees = [
        (
            source_root / "wiki",
            PROJECT_ROOT / "src/content/wiki",
            "wiki",
            set(),
        ),
        (
            source_root / "views",
            PROJECT_ROOT / "src/content/views",
            "views",
            {Path("README.md"), Path("_README.md")},
        ),
    ]

    desired: dict[str, ManagedFile] = {}
    for source, target, prefix, skip in trees:
        if not source.is_dir():
            print(f"Content tree not found: {source}", file=sys.stderr)
            return 2
        desired.update(collect_tree(source, target, prefix, skip, publish=not args.check_snapshot))

    try:
        previous_manifest = load_manifest()
    except RuntimeError as error:
        print(error, file=sys.stderr)
        return 2

    if args.check_snapshot:
        return check_snapshot(desired, previous_manifest)

    previous_files: dict[str, str] = previous_manifest.get("files", {})
    added: list[str] = []
    modified: list[str] = []
    unchanged: list[str] = []

    for key, item in desired.items():
        if not item.target.exists():
            added.append(key)
            continue
        if sha256(normalized_content(item.target)) != item.digest:
            modified.append(key)
        else:
            unchanged.append(key)

    stale = sorted(set(previous_files) - set(desired))
    removable: list[str] = []
    protected: list[str] = []
    for key in stale:
        target = PROJECT_ROOT / "src/content" / key
        if not target.exists():
            continue
        current_digest = sha256(normalized_content(target))
        if current_digest == previous_files[key]:
            removable.append(key)
        else:
            protected.append(key)

    added.sort()
    modified.sort()
    removable.sort()
    protected.sort()
    drift_count = len(added) + len(modified) + len(removable) + len(protected)

    revision, source_dirty = source_git_state()
    mode_label = "check" if args.check else "dry-run" if args.dry_run else "sync"
    print(
        f"content {mode_label}: {len(desired)} managed, "
        f"{len(added)} added, {len(modified)} modified, "
        f"{len(removable)} removed, {len(protected)} protected, "
        f"{len(unchanged)} unchanged"
    )
    if revision:
        print(f"source revision: {revision}{' (dirty)' if source_dirty else ''}")
    print_paths("added", added)
    print_paths("modified", modified)
    print_paths("removed", removable)
    print_paths("protected local files", protected)

    sys.stdout.flush()
    if not valid_frontmatter(desired):
        return 1
    if args.check:
        return 1 if drift_count else 0
    if args.dry_run:
        return 0
    if protected:
        print(
            "sync aborted: resolve protected local files before updating the manifest",
            file=sys.stderr,
        )
        return 1

    for key in [*added, *modified]:
        item = desired[key]
        item.target.parent.mkdir(parents=True, exist_ok=True)
        if item.source.suffix.lower() == ".md":
            item.target.write_bytes(item.content)
        else:
            shutil.copy2(item.source, item.target)

    for key in removable:
        (PROJECT_ROOT / "src/content" / key).unlink()

    for _, target, _, _ in trees:
        remove_empty_directories(target)

    manifest_files = {key: item.digest for key, item in sorted(desired.items())}
    if (
        not drift_count
        and previous_files == manifest_files
        and previous_manifest.get("source_commit") == revision
        and previous_manifest.get("source_dirty") == source_dirty
    ):
        print(f"manifest unchanged: {MANIFEST_PATH}")
        return 0

    manifest = {
        "version": MANIFEST_VERSION,
        "source_commit": revision,
        "source_dirty": source_dirty,
        "synced_at": datetime.now().astimezone().isoformat(timespec="seconds"),
        "files": manifest_files,
    }
    MANIFEST_PATH.write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    print(f"manifest: {MANIFEST_PATH}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
