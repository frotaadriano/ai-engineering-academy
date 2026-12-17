import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from generate_git_history import collect_history, read_approvals

INITIAL = "1" * 40
RELEASE = "2" * 40
PENDING = "3" * 40
OUTSIDE_HEAD = "4" * 40


def git_log(*entries: tuple[str, str]) -> str:
    return "".join(
        "\0".join((commit, commit[:7], "2026-12-17", subject, ""))
        for commit, subject in entries
    )


class GitHistoryTest(unittest.TestCase):
    def test_only_exports_reviewed_subjects_and_public_version_tags_from_head(self):
        log = git_log(
            (PENDING, "docs: unreviewed subject"),
            (RELEASE, "feat(portal)!: show project history"),
            (INITIAL, "Initial commit"),
        )
        with patch("generate_git_history.git", side_effect=[
            "private-tag\nv0.1\nv0.2\nv0.9\n", INITIAL, RELEASE, OUTSIDE_HEAD, log,
        ]):
            pending, release, initial = collect_history(Path.cwd(), {INITIAL, RELEASE})

        self.assertIsNone(pending["message"])
        self.assertEqual(pending["type"], "docs")
        self.assertEqual(release, {
            "hash": RELEASE[:7],
            "message": "feat(portal)!: show project history",
            "date": "2026-12-17",
            "type": "feat",
            "tags": ["v0.2"],
        })
        self.assertEqual(initial["tags"], ["v0.1"])
        self.assertIsNone(initial["type"])

    def test_withholds_sensitive_subject_even_when_reviewed(self):
        log = git_log(
            (INITIAL, "fix: contact someone@example.test"),
            (RELEASE, "chore: token=example-not-a-real-credential"),
        )
        with patch("generate_git_history.git", side_effect=["", log]):
            entries = collect_history(Path.cwd(), {INITIAL, RELEASE})
        self.assertEqual([entry["message"] for entry in entries], [None, None])

    def test_invalid_approvals_and_missing_history_raise_errors(self):
        with tempfile.TemporaryDirectory() as directory:
            approvals = Path(directory) / "approvals.txt"
            approvals.write_text("invalid\n", encoding="utf-8")
            with self.assertRaises(ValueError):
                read_approvals(approvals)
        with patch("generate_git_history.git", side_effect=subprocess.CalledProcessError(128, "git")):
            with self.assertRaises(subprocess.CalledProcessError):
                collect_history(Path.cwd(), set())


if __name__ == "__main__":
    unittest.main()
