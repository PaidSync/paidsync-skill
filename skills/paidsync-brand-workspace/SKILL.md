---
name: paidsync-brand-workspace
description: "Keeps one client or brand per folder: writes a PAIDSYNC.md file with the brand, its ad accounts on each platform, goals such as target CPA or ROAS, markets, currency and limits for changes, so that every session starts in the right accounts. Use on the first run in a client folder, or to update the file."
license: MIT
compatibility: Needs the PaidSync MCP server at https://mcp.paidsync.ai/mcp.
metadata:
  publisher: PaidSync
  homepage: https://paidsync.ai
  version: "1.1"
---

# Brand workspace

Agencies and multi-brand teams keep one folder per brand or client. A `PAIDSYNC.md` file at the folder root tells the agent which accounts and targets belong to this brand, so it never works in the wrong account.

## Create or update PAIDSYNC.md

1. Call `paidsync_context` and list the connected accounts per platform.
2. Ask the user which accounts belong to this brand, and for the goals below.
3. Write `PAIDSYNC.md` at the folder root with this layout, then show it to the user:

```markdown
# PaidSync brand workspace

Brand: <name>
Website: <url>

## Accounts
- Google Ads: <account name> (<id>)
- Meta: <ad account name> (<id>)
- LinkedIn: <ad account name> (<id>)

## Goals
- Main conversion: <purchase, lead, sign-up>
- Target CPA: <amount and currency>  or  Target ROAS: <ratio>
- Monthly budget: <amount and currency>

## Markets
- Countries and languages: <list>
- Currency: <code>

## Rules
- Limits for changes: <for example, never raise a budget more than 20 percent>
```

Never write tokens, passwords or API keys into this file.

## Every session in this folder

If `PAIDSYNC.md` exists, read it first, use the listed account on each platform (see `paidsync-setup`), and judge results against its goals.
