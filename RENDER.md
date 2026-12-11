# Render deploy (24/7 AFK bot)

This fork runs the bot behind a tiny HTTP keep-alive server so it works on
Render's free **Web Service**. An uptime monitor pings it every 5 minutes so
the free instance never spins down.

## Server-side prerequisites (Aternos)

- Software: Paper 26.3. The bot connects natively as 26.3 using the
  `suisarbre` fork stack (mineflayer / node-minecraft-protocol /
  prismarine-chunk / prismarine-physics `port-26.3` branches) plus the
  26.3 protocol data merged by `scripts/patch-26.3.js` at install time.
  ViaVersion is not required for the bot.
- **Cracked mode ON** (the bot logs in with offline auth)
- **Whitelist ON**, with the bot username (`Musafir06`) added

## Deploy on Render

1. Create a free account at https://render.com (sign in with GitHub).
2. **New + → Blueprint** → select this repository (`Musafir02/mine-afk`).
3. Render reads `render.yaml`. When prompted, fill in:
   - `BOT_HOST` — your Aternos address host (e.g. `TheemSMP-xxxx.aternos.me`)
   - `BOT_PORT` — your Aternos address port (shown on the server page)
4. Apply the blueprint. The service builds (`npm install`) and starts with
   `node index.js`. Logs should show `[keepalive] HTTP server listening`
   followed by the bot joining (`ArjunPlays is Ready!`).

## Keep it awake (UptimeRobot)

1. Create a free account at https://uptimerobot.com
2. **Add New Monitor** → type **HTTP(s)** → monitoring interval **5 minutes**
3. URL: your Render service URL, e.g. `https://mine-afk.onrender.com`
4. Save. The pings keep the free instance from spinning down.

## Notes

- `BOT_VERSION=26.3` is set in `render.yaml`. The upstream libraries do not
  ship 26.3 data yet (PrismarineJS/minecraft-data#1345 is still open), so the
  exact fork commits are pinned in `package.json` and
  `scripts/patch-26.3.js` merges the 26.3 data into the installed
  `minecraft-data` package during `npm install`.
- `BOT_NIGHT_SLEEP=false` keeps the bot connected all night.
- Changing the in-game name later: update `BOT_USERNAME` in Render env vars
  (and the Aternos whitelist).
