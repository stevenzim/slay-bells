#!/bin/sh
# Double-click me. Starts the party server, opens the game in Google Chrome and shows the QR code for the phones.
cd "$(dirname "$0")" || exit 1
for n in "$(command -v node 2>/dev/null)" "$HOME/.local/share/fnm/aliases/default/bin/node" /opt/homebrew/bin/node /usr/local/bin/node "$HOME"/.nvm/versions/node/*/bin/node "$HOME/.volta/bin/node"; do
  if [ -x "$n" ]; then exec "$n" party/server.mjs "$@"; fi
done
echo "The party needs Node.js, and it was not found on this Mac. Get it from https://nodejs.org and try again."
