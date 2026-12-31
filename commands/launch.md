---
description: Plan a new ad campaign and build it switched off, after you approve the draft
argument-hint: "[platform and what you want to promote]"
---

Plan and build a new campaign with PaidSync. Any words after the command say what to promote and where.

1. If PaidSync is not connected, follow the `paidsync` skill from its step 2 and stop there.
2. Settle the account, goal, landing page, locations, budget with its currency and period, and who should see it. Use what the user already said and ask for the rest in one message. A new campaign always needs the account the user named.
3. For Google Ads and Microsoft Advertising, use PaidSync's keyword research for the keywords. Say so when a platform gives no volumes.
4. Find the create tools for the campaign and for everything it needs to run: ad groups or ad sets, keywords or audience, and ads. Show the whole draft with every setting and every ad, and run each tool with `dry_run: true` where it offers one.
5. Build it only after the user approves that draft, with every part paused or in draft, whichever the platform offers. If a part cannot be created, or cannot be created switched off, stop and say what is missing.
6. Read back the campaign and every part, and say plainly if a setting did not land as drafted. Then follow the `campaign-check` skill. Turning the campaign on starts the spend, so it needs its own yes.
