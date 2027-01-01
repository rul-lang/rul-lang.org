#!/usr/bin/env bash
# Post-deploy smoke check for rul-lang.org.
#
# Fails (exit 1) unless, within SMOKE_ATTEMPTS tries:
#   1. GET $SMOKE_URL connects and returns HTTP 200,
#   2. the homepage body contains the fixed string $SMOKE_EXPECT and "Production Systems Language",
#   3. the main JS entry the homepage loads (_app/immutable/entry/start.*.js)
#      returns HTTP 200 as real JavaScript (JS content-type, body not HTML),
#   4. $SMOKE_URL/_app/version.json equals the build's own $SMOKE_BUILD_VERSION,
#   5. /changelog returns HTTP 200 and contains the latest release tag,
#   6. /llms.txt returns HTTP 200 and contains the latest version, "production" and "AI / SI Agents" (case-insensitive),
#   7. /.well-known/mcp.json returns HTTP 200 as valid JSON containing
#      rul_assemble_and_verify and rul_lint_and_optimize.
#
# Env (all optional):
#   SMOKE_URL            default https://rul-lang.org/
#   SMOKE_EXPECT         default "AI / SI Agents"
#   SMOKE_EXPECT_TAG     default latestTag from src/lib/data/releases.generated.json (required)
#   SMOKE_ATTEMPTS       default 6
#   SMOKE_DELAY          seconds between attempts, default 10
#   SMOKE_BUILD_VERSION  path to the build's version.json, default build/_app/version.json
set -u

URL="${SMOKE_URL:-https://rul-lang.org/}"
EXPECT="${SMOKE_EXPECT:-AI / SI Agents}"
ATTEMPTS="${SMOKE_ATTEMPTS:-6}"
DELAY="${SMOKE_DELAY:-10}"
BUILD_VERSION="${SMOKE_BUILD_VERSION:-build/_app/version.json}"
RELEASES_JSON="${SMOKE_RELEASES_JSON:-src/lib/data/releases.generated.json}"

detect_expected_tag() {
  if [ -n "${SMOKE_EXPECT_TAG:-}" ]; then
    printf '%s' "$SMOKE_EXPECT_TAG"
    return
  fi
  if [ -s "$RELEASES_JSON" ]; then
    local tag
    tag="$(grep -oE '"latestTag"[[:space:]]*:[[:space:]]*"[^"]+"' "$RELEASES_JSON" | head -n1 | sed -E 's/.*"([^"]+)"$/\1/')"
    if [ -n "$tag" ]; then
      printf '%s' "$tag"
      return
    fi
  fi
}

EXPECT_TAG="$(detect_expected_tag)"
if [ -z "$EXPECT_TAG" ]; then
  echo "no expected release tag: set SMOKE_EXPECT_TAG or provide $RELEASES_JSON"
  exit 1
fi
EXPECT_VERSION="${EXPECT_TAG#v}"

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

fetch() {
  local o
  if o="$(curl -sS --max-time 20 --connect-timeout 10 \
    -H 'Cache-Control: no-cache' \
    -o "$2" -w '%{http_code} %{content_type}' "$1" 2>"$work/curl.err")"; then
    printf '%s' "$o"
  else
    printf '000 -'
  fi
}

squash() { tr -d ' \t\r\n' <"$1"; }

validate_mcp_json() {
  local file="$1"
  if command -v bun >/dev/null 2>&1; then
    bun -e '
      const fs = require("node:fs");
      const data = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
      const names = new Set((data.tools || []).map((t) => t.name));
      if (!names.has("rul_assemble_and_verify") || !names.has("rul_lint_and_optimize")) {
        process.exit(1);
      }
    ' "$file"
  elif command -v python3 >/dev/null 2>&1; then
    python3 -c '
import json, sys
data = json.load(open(sys.argv[1], encoding="utf-8"))
names = {t.get("name") for t in data.get("tools", [])}
assert "rul_assemble_and_verify" in names and "rul_lint_and_optimize" in names
' "$file"
  else
    grep -qF '"rul_assemble_and_verify"' "$file" && grep -qF '"rul_lint_and_optimize"' "$file"
  fi
}

if [ ! -s "$BUILD_VERSION" ]; then
  echo "::error title=Post-deploy smoke check failed::build version file missing or empty: $BUILD_VERSION"
  exit 1
fi
expected_version="$(squash "$BUILD_VERSION")"

check_once() {
  local out code ctype base
  base="${URL%/}"

  out="$(fetch "$URL" "$work/home.html")"
  code="${out%% *}"
  if [ "$code" != "200" ]; then
    echo "homepage $URL: HTTP $code (expected 200) $(tr '\n' ' ' <"$work/curl.err")"
    return 1
  fi
  if ! grep -qF -- "$EXPECT" "$work/home.html"; then
    echo "homepage $URL: 200 but missing expected string: $EXPECT"
    return 1
  fi
  if ! grep -qF -- "Production Systems Language" "$work/home.html"; then
    echo "homepage $URL: 200 but missing expected string: Production Systems Language"
    return 1
  fi

  local js
  js="$(grep -oE '\./_app/immutable/entry/start\.[A-Za-z0-9_-]+\.js' "$work/home.html" | head -n1)"
  if [ -z "$js" ]; then
    echo "homepage $URL: no _app/immutable/entry/start.*.js reference found"
    return 1
  fi
  local js_url="${base}/${js#./}"
  out="$(fetch "$js_url" "$work/entry.js")"
  code="${out%% *}"
  ctype="${out#* }"
  if [ "$code" != "200" ]; then
    echo "main JS $js_url: HTTP $code (expected 200)"
    return 1
  fi
  case "$ctype" in
    *javascript*|*ecmascript*) ;;
    *) echo "main JS $js_url: content-type '$ctype' is not JavaScript"; return 1 ;;
  esac
  if [ ! -s "$work/entry.js" ] || [ "$(tr -d ' \t\r\n' <"$work/entry.js" | head -c1)" = "<" ]; then
    echo "main JS $js_url: empty or HTML body, not JavaScript"
    return 1
  fi

  local ver_url="${base}/_app/version.json" live_version
  out="$(fetch "$ver_url" "$work/version.json")"
  code="${out%% *}"
  if [ "$code" != "200" ]; then
    echo "version $ver_url: HTTP $code (expected 200) $(tr '\n' ' ' <"$work/curl.err")"
    return 1
  fi
  live_version="$(squash "$work/version.json")"
  if [ "$live_version" != "$expected_version" ]; then
    echo "version $ver_url: live '$live_version' != build '$expected_version' (stale deploy?)"
    return 1
  fi

  # Check /changelog contains latest release tag
  local cl_url="${base}/changelog"
  out="$(fetch "$cl_url" "$work/changelog.html")"
  code="${out%% *}"
  if [ "$code" != "200" ]; then
    echo "changelog $cl_url: HTTP $code (expected 200)"
    return 1
  fi
  if ! grep -qF -- "$EXPECT_TAG" "$work/changelog.html"; then
    echo "changelog $cl_url: 200 but missing latest tag $EXPECT_TAG"
    return 1
  fi

  # Check /llms.txt contains latest version and production (case-insensitive)
  local llms_url="${base}/llms.txt"
  out="$(fetch "$llms_url" "$work/llms.txt")"
  code="${out%% *}"
  if [ "$code" != "200" ]; then
    echo "llms $llms_url: HTTP $code (expected 200)"
    return 1
  fi
  if ! grep -qF -- "$EXPECT_VERSION" "$work/llms.txt"; then
    echo "llms $llms_url: 200 but missing version $EXPECT_VERSION"
    return 1
  fi
  if ! grep -qiF -- "production" "$work/llms.txt"; then
    echo "llms $llms_url: 200 but missing 'production'"
    return 1
  fi
  if ! grep -qiF -- "AI / SI Agents" "$work/llms.txt"; then
    echo "llms $llms_url: 200 but missing 'AI / SI Agents'"
    return 1
  fi

  # Check /.well-known/mcp.json is valid JSON with expected tools
  local mcp_url="${base}/.well-known/mcp.json"
  out="$(fetch "$mcp_url" "$work/mcp.json")"
  code="${out%% *}"
  if [ "$code" != "200" ]; then
    echo "mcp $mcp_url: HTTP $code (expected 200)"
    return 1
  fi
  if ! validate_mcp_json "$work/mcp.json"; then
    echo "mcp $mcp_url: invalid JSON or missing rul_assemble_and_verify / rul_lint_and_optimize"
    return 1
  fi

  if ! grep -qE "\"version\"[[:space:]]*:[[:space:]]*\"${EXPECT_VERSION//./\\.}\"" "$work/mcp.json"; then
    echo "mcp $mcp_url: version is not $EXPECT_VERSION"
    return 1
  fi

  echo "OK: $URL, /changelog ($EXPECT_TAG), /llms.txt ($EXPECT_VERSION), /.well-known/mcp.json -> 200; version matches ($live_version)"
}

for i in $(seq 1 "$ATTEMPTS"); do
  if msg="$(set -o pipefail; check_once | LC_ALL=C tr -cd '[:print:]' | tr -d '#' | cut -c1-500)"; then
    echo "$msg"
    exit 0
  fi
  echo "attempt $i/$ATTEMPTS failed: $msg"
  [ "$i" -lt "$ATTEMPTS" ] && sleep "$DELAY"
done

echo "::error title=Post-deploy smoke check failed::$msg"
exit 1
