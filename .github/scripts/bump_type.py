"""Calcula el tipo de incremento SemVer (major | minor | patch | none) a partir
de los mensajes de commit (Conventional Commits) del rango BEFORE..AFTER."""
import os
import re
import subprocess

before = os.environ.get("BEFORE", "")
after = os.environ.get("AFTER") or "HEAD"
base = before if before and not re.fullmatch(r"0+", before) else f"{after}~1"

# \x1e separa commits y \x1f separa asunto de cuerpo.
log = subprocess.run(
    ["git", "log", f"{base}..{after}", "--format=%s%x1f%b%x1e"],
    capture_output=True,
    text=True,
    check=True,
).stdout

header = re.compile(r"^(\w+)(\([^)]*\))?(!)?:")
bump = "none"

for entry in log.split("\x1e"):
    subject, _, body = entry.strip().partition("\x1f")
    match = header.match(subject)
    if not match or subject.startswith("chore(release)"):
        continue

    commit_type, _, breaking = match.groups()
    if breaking or re.search(r"^BREAKING[ -]CHANGE:", body, re.MULTILINE):
        bump = "major"
        break
    if commit_type == "feat":
        bump = "minor"
    elif commit_type in ("fix", "perf") and bump == "none":
        bump = "patch"

print(bump)
