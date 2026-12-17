"""Export the public Project Intelligence snapshot from commits reachable from HEAD."""

import json
import re
import subprocess
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path
from typing import TypedDict

ROOT = Path(__file__).resolve().parents[1]
VERSION_TAG = re.compile(r"v[0-9]+\.[0-9]+(?:\.[0-9]+)?")
FULL_HASH = re.compile(r"[0-9a-f]{40}(?:[0-9a-f]{24})?")
CONVENTIONAL = re.compile(r"^([a-z][a-z0-9-]*)(?:\([^()]+\))?!?: \S")
PUBLIC_TYPES = {
    "build", "chore", "ci", "docs", "feat", "fix", "perf", "refactor", "revert",
    "style", "test",
}
SENSITIVE = re.compile(
    r"@|://|\b(?:token|secret|password|senha|api[_ -]?key)\s*[:=]"
    r"|\b(?:gh[pousr]_|github_pat_|sk-[A-Za-z0-9_-]{12,}|AKIA[A-Z0-9]{16})",
    re.IGNORECASE,
)


class Commit(TypedDict):
    hash: str
    message: str | None
    date: str
    type: str | None
    tags: list[str]


def git(root: Path, *args: str) -> str:
    return subprocess.run(
        ["git", "--no-replace-objects", *args],
        cwd=root,
        capture_output=True,
        encoding="utf-8",
        check=True,
    ).stdout


def read_approvals(path: Path) -> set[str]:
    hashes = set(path.read_text(encoding="utf-8").split())
    if any(not FULL_HASH.fullmatch(value) for value in hashes):
        raise ValueError(f"{path.name} deve conter apenas hashes completos de commits revisados.")
    return hashes


def collect_history(root: Path, reviewed: set[str]) -> list[Commit]:
    tags: dict[str, list[str]] = defaultdict(list)
    for tag in git(root, "for-each-ref", "--format=%(refname:lstrip=2)", "refs/tags").splitlines():
        if VERSION_TAG.fullmatch(tag):
            target = git(root, "rev-parse", "--verify", f"refs/tags/{tag}^{{}}").strip()
            tags[target].append(tag)

    log = git(
        root, "log", "--date-order", "--no-color", "--no-notes", "--no-show-signature",
        "--encoding=UTF-8", "--abbrev=7", "-z", "--format=%H%x00%h%x00%cs%x00%s", "HEAD", "--",
    )
    fields = log.removesuffix("\0").split("\0")
    commits: list[Commit] = []
    for full_hash, short_hash, date, subject in zip(
        fields[::4], fields[1::4], fields[2::4], fields[3::4], strict=True,
    ):
        message = (
            subject
            if full_hash in reviewed and subject.isprintable() and not SENSITIVE.search(subject)
            else None
        )
        match = CONVENTIONAL.match(subject)
        kind = match[1] if match else None
        commits.append({
            "hash": short_hash,
            "message": message,
            "date": date,
            "type": kind if message is not None or kind in PUBLIC_TYPES else None,
            "tags": sorted(tags.get(full_hash, [])),
        })
    return commits


def main() -> None:
    approvals = read_approvals(ROOT / "scripts" / "public_git_subjects.txt")
    try:
        commits = collect_history(ROOT, approvals)
    except subprocess.CalledProcessError as error:
        raise SystemExit(f"Não foi possível ler o histórico Git (código {error.returncode}).") from None

    snapshot = {
        "generatedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
        "commits": commits,
    }
    output = ROOT / "src" / "content" / "git-history.json"
    output.write_text(json.dumps(snapshot, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    withheld = sum(commit["message"] is None for commit in commits)
    print(f"{output.name}: {len(commits)} commits, {withheld} sem mensagem pública.")


if __name__ == "__main__":
    main()
