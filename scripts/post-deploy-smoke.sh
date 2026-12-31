#!/usr/bin/env bash
# Post-deploy smoke check for rul-lang.org.
#
# Fails (exit 1) unless, within SMOKE_ATTEMPTS tries:
#   1. GET $SMOKE_URL connects and returns HTTP 200,
#   2. the homepage body contains the fixed string $SMOKE_EXPECT,
#   3. the main JS entry the homepage loads (_app/immutable/entry/start.*.js)
#      returns HTTP 200 as real JavaScript (JS content-type, body not HTML).
#
# A bare 200 is not enough: Cloudflare Pages serves 200 for unknown paths, so
# the string and JS checks are what catch a wrong address or a broken deploy.
#
# Env (all optional):
#   SMOKE_URL       default https://rul-lang.org/
#   SMOKE_EXPECT    default "128-Bit Binary Programming Language for AI Agents"
#   SMOKE_ATTEMPTS  default 6
#   SMOKE_DELAY     seconds between attempts, default 10
set -u

URL="${SMOKE_URL:-https://rul-lang.org/}"
EXPECT="${SMOKE_EXPECT:-128-Bit Binary Programming Language for AI Agents}"
ATTEMPTS="${SMOKE_ATTEMPTS:-6}"
DELAY="${SMOKE_DELAY:-10}"

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

# fetch <url> <body-file>; prints "<http_code> <content_type>" (000 on connect failure)
fetch() {
  curl -sS --max-time 20 --connect-timeout 10 \
    -H 'Cache-Control: no-cache' \
    -o "$2" -w '%{http_code} %{content_type}' "$1" 2>"$work/curl.err" || printf '000 -'
}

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
  echo "OK: $URL -> 200, contains expected string; $js_url -> 200 ($ctype, $(wc -c <"$work/entry.js") bytes)"
}

for i in $(seq 1 "$ATTEMPTS"); do
  if msg="$(check_once)"; then
    echo "$msg"
    exit 0
  fi
  echo "attempt $i/$ATTEMPTS failed: $msg"
  [ "$i" -lt "$ATTEMPTS" ] && sleep "$DELAY"
done

echo "::error title=Post-deploy smoke check failed::$msg"
exit 1
