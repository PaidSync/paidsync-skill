---
description: Connect PaidSync and your ad accounts, then get a first real result
argument-hint: "[platform]"
---

Help the user connect PaidSync. Any words after the command name the platform they want to link.

1. Follow the `paidsync` skill: its step 1 to see whether PaidSync is connected, its step 2 when it is not.
2. Once it is connected, call `paidsync_context` and say in one line which platforms and accounts are linked.
3. If they named a platform that is not linked, call `connect_platform` for it, do what its reply says and wait until the user has finished. Then call `paidsync_context` again.
4. Continue with step 3 of the `paidsync` skill on the platform they named. If they named none, use the platform that step picks.
