#!/bin/bash
# Serve the built viewer bundle for the Playwright E2E suite (playwright.config.ts's webServer).
#
# The viewer reads project data through the dr CLI's central process (`dr serve`), which serves every project
# and checkout of a farm behind one token. This script gives the suite one of its own, in `dr serve`'s test
# mode (`--state-dir`, documentation_robotics#1376, CLI 0.9.0), isolated from the user's farm and from any
# other dr process:
#   - a scratch farm with ONE project, `viewer`, whose repository is a clone of this checkout's HEAD (so the
#     suite sees the committed model, has exactly one checkout, `main`, and its annotation writes never touch
#     the working tree);
#   - `--state-dir`: the process keeps its record, token and log there, sweeps no other viewers, and listens
#     on exactly $E2E_PORT (default 8099);
#   - `--token-file`: the token is the one this script chose (mode 600), so it is known before the server
#     starts and nothing reads it back out of the state dir;
#   - `--json`: the process prints one line on stdout once it serves, which is what the script waits for;
#   - tests/e2e/.server.json = { baseURL, token, project, checkout }, read by tests/e2e/server.ts.
#
# Needs a dr CLI with that test mode and a fast layer report (0.18.0 or later; checked below). DR_CLI overrides the command, e.g.
#   DR_CLI="node ~/workspace/documentation_robotics/cli/dist/cli.js" npm run test:e2e
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT="${E2E_PORT:-8099}"
DR="${DR_CLI:-dr}"
BUNDLE="${E2E_BUNDLE:-$ROOT/dist/embedded/dr-viewer-bundle}"
WORK="${TMPDIR:-/tmp}"
WORK="${WORK%/}/dr-viewer-e2e-$PORT"
INFO="${E2E_INFO:-$ROOT/tests/e2e/.server.json}"

# An older CLI answers `serve --help` with its root help and exit 0, so look for the subcommand's own usage,
# and for the test mode's flags.
HELP="$($DR serve --help 2>&1 || true)"
if ! grep -q 'Usage: dr serve' <<<"$HELP" || ! grep -q -- '--state-dir' <<<"$HELP"; then
  echo "e2e-server: '$DR' has no 'dr serve --state-dir' test mode (needs dr CLI 0.9.0 or later). Set DR_CLI." >&2
  exit 1
fi
# A dr CLI before 0.18.0 answers GET .../layers/<layer>/report only after about 90 seconds, and blocks the whole
# `dr serve` event loop meanwhile (fixed in 0.18.0, see viewer #715): the first node page the suite opens
# stalls every request after it, and every later test times out on `page.goto` (viewer #738).
MIN_CLI="0.18.0"
CLI_VERSION="$( { $DR --version 2>&1 || true; } | sed -n 's/^CLI Version: *\([0-9][0-9.]*\).*/\1/p' | head -n 1)"
if [ -z "$CLI_VERSION" ]; then
  echo "e2e-server: could not read the version of '$DR' (expected a 'CLI Version:' line); needs dr CLI $MIN_CLI or later." >&2
elif [ "$(printf '%s\n%s\n' "$MIN_CLI" "$CLI_VERSION" | sort -V | head -n 1)" != "$MIN_CLI" ]; then
  echo "e2e-server: '$DR' is dr CLI $CLI_VERSION; the E2E suite needs $MIN_CLI or later (an older one blocks 'dr serve' for about 90 seconds on a layer report, so tests time out on page.goto, #738). Set DR_CLI or upgrade." >&2
  exit 1
fi
[ -f "$BUNDLE/index.html" ] || { echo "e2e-server: no bundle at $BUNDLE (run npm run build)" >&2; exit 1; }

rm -rf "$WORK" "$INFO"
mkdir -p "$WORK/farm" "$WORK/state"
git clone --quiet --no-hardlinks "$ROOT" "$WORK/repo"

cat > "$WORK/farm/farm.yaml" <<EOF
schema: dr-farm-v2
name: viewer-e2e
projects:
  viewer:
    name: viewer
    repository: $WORK/repo
    model: $WORK/repo/documentation-robotics/model
EOF

# The token is chosen here (16 or more characters, mode 600), not read back from the state dir.
(umask 077; openssl rand -hex 24 > "$WORK/token")

# HOME stays the user's: DrBot runs Claude Code, which needs its login there (chat.spec.ts).
export DR_FARM_PATH="$WORK/farm"

cd "$WORK/repo"
$DR serve --foreground --json --port "$PORT" --state-dir "$WORK/state" --token-file "$WORK/token" \
  --viewer-path "$BUNDLE" > "$WORK/ready.json" &
SERVER=$!
# What this script starts, and only that, is what it stops: $SERVER (the `dr serve --foreground` launcher, which
# forwards SIGTERM to its process) and the DR process that launcher spawned (its pid is in ready.json, and it is
# checked to be the launcher's child). Never a process found by name, the process group or `dr serve --stop`,
# which could reach a DR process of the user's own (documentation_robotics#2412).
stop_server() {
  local entry="" p
  entry="$(sed -n 's/.*"pid":\([0-9][0-9]*\).*/\1/p' "$WORK/ready.json" 2>/dev/null | head -n 1)"
  kill "$SERVER" 2>/dev/null || true
  if [ -n "$entry" ] && [ "$(ps -o ppid= -p "$entry" 2>/dev/null | tr -d ' ')" = "$SERVER" ]; then
    kill "$entry" 2>/dev/null || true
  else
    entry=""
  fi
  for _ in $(seq 1 20); do
    kill -0 "$SERVER" 2>/dev/null && continue_wait=1 || continue_wait=0
    if [ -n "$entry" ] && kill -0 "$entry" 2>/dev/null; then continue_wait=1; fi
    [ "$continue_wait" = 0 ] && break
    sleep 0.25
  done
  for p in "$SERVER" $entry; do
    if kill -0 "$p" 2>/dev/null; then kill -9 "$p" 2>/dev/null || true; fi
  done
  return 0
}
# Playwright stops the webServer with SIGTERM (gracefulShutdown in playwright.config.ts): stop dr serve and
# remove the clone, the state dir, the token and the info file.
trap '[ -z "${WATCHER:-}" ] || kill "$WATCHER" 2>/dev/null; stop_server; wait "$SERVER" 2>/dev/null; rm -rf "$WORK" "$INFO"' EXIT INT TERM HUP

# A SIGKILL on this script (Playwright's fallback, a crashed runner) runs no trap, and the CLI's own checks don't
# see it: the launcher is still alive. So a watcher in its own process group (job control, so a group-wide SIGKILL
# misses it) waits for this script to go, then stops what it started.
SELF=$$
set -m
(
  while kill -0 "$SELF" 2>/dev/null; do sleep 1; done
  stop_server
  rm -rf "$WORK" "$INFO"
) >/dev/null 2>&1 &
WATCHER=$!
set +m

# The process prints its one {"ready":true,...} line once it serves.
for _ in $(seq 1 60); do
  grep -q '"ready":true' "$WORK/ready.json" 2>/dev/null && break
  kill -0 "$SERVER" 2>/dev/null || { echo "e2e-server: dr serve exited" >&2; exit 1; }
  sleep 0.5
done
grep -q '"ready":true' "$WORK/ready.json" || { echo "e2e-server: dr serve never reported ready" >&2; exit 1; }

printf '{"baseURL":"http://localhost:%s","token":"%s","project":"viewer","checkout":"main"}\n' \
  "$PORT" "$(cat "$WORK/token")" > "$INFO"
echo "e2e-server: serving $BUNDLE on :$PORT (project viewer, checkout main)"
wait "$SERVER"
