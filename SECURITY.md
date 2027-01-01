# Security

## What is in the plugin

- One remote MCP server, `https://mcp.paidsync.ai/mcp` (see `mcp.json`).
- 19 skills, 5 commands, one agent and 2 rules: plain text instructions.
- No hooks, scripts or binaries, and no keys or tokens.
- One file written only when you ask for it: `PAIDSYNC.md`, by the skill `paidsync-brand-workspace`. Never a password or a key.

## Access

You sign in to PaidSync in the browser (OAuth). Each platform is then linked on its own screen, and you can disconnect any of them in the PaidSync dashboard at any time. Access tokens are stored encrypted by PaidSync and never pass through this plugin.

## Changes

The server has tools that create, change, pause and remove campaigns, ads, budgets, tags and products in the accounts you link. The plugin tells the agent to make a change only when you ask for it, to show it first and to wait for your yes. That is an instruction, not a technical lock: keep your app's own approval step on for PaidSync tools. Many change tools have a preview; some act on the first call. Pausing, removing and disabling usually need an extra confirmation in the call. PaidSync never charges a card or pays anyone for your ads.

More: https://paidsync.ai/security · https://paidsync.ai/privacy · https://paidsync.ai/terms

## Report a problem

Write to support@paidsync.ai. Please do not open a public issue for a security problem.
