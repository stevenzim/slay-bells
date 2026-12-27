#!/bin/sh
# Double-click me. Starts the party on this Mac and opens the game with the QR code for the phones.
cd "$(dirname "$0")" || exit 1
case "$(uname -m)" in arm64) n=game/node/apple/node ;; *) n=game/node/intel/node ;; esac
if [ ! -x "$n" ]; then echo "Some files are missing. Please unpack the zip again, and keep everything in its folder together."; exit 1; fi
exec "$n" game/party/server.mjs "$@"
