---
description: Find ad spend that brings no results and draft the fixes
argument-hint: "[platform, account or 30-day window]"
---

Find where the user's ad money is wasted. Any words after the command narrow the platform or account, or name a 30-day window.

1. If PaidSync is not connected, follow the `paidsync` skill from its step 2 and stop there.
2. Follow the `waste-across-channels` skill, show its ranked findings and ask which one to work on first.
3. For that finding, follow the skill it names, for example `search-terms-cleanup` for searches to block or `creative-fatigue-scan` for tired Meta ads, with that skill's own proposal, preview and approval steps.
4. Change nothing before the user's yes to that exact change, and read each change back. When a finding ends in a brief or in something the user does by hand, say so and give them that.
