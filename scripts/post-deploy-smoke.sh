#!/usr/bin/env bash
# Post-deploy smoke check for rul-lang.org.
#
# Fails (exit 1) unless, within SMOKE_ATTEMPTS tries:
#   1. GET $SMOKE_URL connects and returns HTTP 200,
#   2. the homepage body contains the fixed string $SMOKE_EXPECT,
#   3. the main JS entry the homepage loads (_app/immutable/entry/start.*.js)
#      returns HTTP 200 as real JavaScript (JS content-type, body not HTML),
#   4. $SMOKE_URL/_app/version.json equals the build's own
#      $SMOKE_BUILD_VERSION (default build/_app/version.json), which proves the
#      domain serves the build this job just deployed and not a stale one.
#
# Any transfer error (curl exit != 0, e.g. a body cut off mid-download) counts
# as a failed request, even if the status line said 200.
#
# A bare 200 is not enough: Cloudflare Pages serves 200 for unknown paths, so
# the string, JS and version checks are what catch a wrong address, a broken
# deploy or a stale one. The version file missing from the build is a hard
# failure: there is no skip mode.
#
# Env (all optional):
#   SMOKE_URL       default https://rul-lang.org/
#   SMOKE_EXPECT    default "128-Bit Binary Programming Language for AI Agents"
#   SMOKE_ATTEMPTS  default 6
#   SMOKE_DELAY     seconds between attempts, default 10
#   SMOKE_BUILD_VERSION  path to the build's version.json,
#                        default build/_app/version.json
set -u

URL="${SMOKE_URL:-https://rul-lang.org/}"
EXPECT="${SMOKE_EXPECT:-128-Bit Binary Programming Language for AI Agents}"
ATTEMPTS="${SMOKE_ATTEMPTS:-6}"
DELAY="${SMOKE_DELAY:-10}"
BUILD_VERSION="${SMOKE_BUILD_VERSION:-build/_app/version.json}"

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

# fetch <url> <body-file>; prints "<http_code> <content_type>".
# On ANY curl failure (DNS, timeout, truncated transfer) prints only "000 -":
# curl may already have printed "200 ..." before failing, so its output is
# discarded unless curl exited 0.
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

# Normalised contents of a version.json (whitespace stripped).
squash() { tr -d ' \t\r\n' <"$1"; }

if [ ! -s "$BUILD_VERSION" ]; then
  echo "::error title=Post-deploy smoke check failed::build version file missing or empty: $BUILD_VERSION"
  exit 1
fi
expected_version="$(squash "$BUILD_VERSION")"

check_once() {
  local out code ctype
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

  local js
  js="$(grep -oE '\./_app/immutable/entry/start\.[A-Za-z0-9_-]+\.js' "$work/home.html" | head -n1)"
  if [ -z "$js" ]; then
    echo "homepage $URL: no _app/immutable/entry/start.*.js reference found"
    return 1
  fi
  local js_url="${URL%/}/${js#./}"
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

  local ver_url="${URL%/}/_app/version.json" live_version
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
  echo "OK: $URL -> 200, contains expected string; $js_url -> 200 ($ctype, $(wc -c <"$work/entry.js") bytes); version matches build ($live_version)"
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
