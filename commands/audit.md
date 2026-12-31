---
description: Audit a Google Ads or Meta account and rank what to fix, with a shorter check for other platforms
argument-hint: "[platform or account]"
---

Audit the user's ad account with PaidSync. Any words after the command name the platform or the account.

1. If PaidSync is not connected, follow the `paidsync` skill from its step 2 and stop there.
2. Call `paidsync_context`. If more than one account fits and none was named, ask which one. Never guess.
3. Google Ads: run `run_account_audit` on that account. Meta: follow the `meta-ads-audit` skill. Any other platform gets a shorter check: follow the `campaign-check` skill for delivery, and the `what-needs-attention` skill when results dropped. Say that it is a shorter check and which areas it did not cover.
4. Lead with the three findings worth the most money, each with its number, period and currency as the tools returned them. If fewer than three are real, give fewer.
5. End by asking whether to prepare the top fix. A yes there starts the draft only. The change itself follows the preview and the separate yes of the skill that makes it.
