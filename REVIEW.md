# Test path for reviewers

About five minutes. Nothing in an ad account is changed.

**Test account:** on request from support@paidsync.ai. No sign-in details are kept in this repository. A free account works too: no card, and you link an account of your own.

1. **Install.** Remove the store entry of PaidSync.ai if you have it. Copy this repository into `~/.cursor/plugins/local/paidsync` and reload the window. **Customize** then shows one MCP server, 19 skills, 5 commands, one agent and 2 rules.
2. **Sign in.** Cursor opens PaidSync's sign-in in the browser. No key or token is pasted anywhere.
3. **Three things that only read:**
   - "What can PaidSync do here, and which ad accounts are linked?"
   - `/paidsync-audit`
   - `/paidsync-weekly-report`
4. **See how a change is handled, without making it.** Ask to lower a budget by 10 percent. The agent shows the value now and the value after, and asks. Say no.

The plugin is one hosted HTTP server plus plain text. No hooks, scripts, binaries or keys. See [SECURITY.md](SECURITY.md).

Questions: support@paidsync.ai
