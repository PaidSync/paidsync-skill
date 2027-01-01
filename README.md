# PaidSync.ai for Cursor and Grok Bot

Ask about your ads in plain words and get the answer from your own accounts. PaidSync links Cursor and Grok Bot to Google Ads, Meta (Facebook and Instagram), LinkedIn, TikTok, Microsoft Advertising, ChatGPT Ads, Snapchat, Reddit, Pinterest and X, plus GA4, Google Tag Manager, Search Console and Merchant Center. 19 skills tell the agent how to do the job well: what to read, how to judge it, and what to ask before it changes something.

PaidSync has 770+ tools across these 14 platforms, behind one hosted server. A few that handle personal data, such as lead downloads and customer lists, are not offered in Cursor and Grok Bot.

## Install

**From the store**

- **Cursor:** open **Customize**, search for **PaidSync.ai** and click **Install**. Or open [cursor.com/marketplace/paidsync](https://cursor.com/marketplace/paidsync).
- **Grok Bot:** open [PaidSync.ai for Grok Bot](https://x.ai/bot/plugin/94646161) and press **Add to Grok Bot**, or search for it under **Connect apps** in the sidebar.

The store entry is live. Today it brings the connection to PaidSync. The skills, commands, agent and rules below are in this repository.

**With the skills, in Cursor:** remove the store entry first, so that the two do not load side by side. Then copy this repository and run **Developer: Reload Window**.

```bash
git clone https://github.com/PaidSync/paidsync-skill ~/.cursor/plugins/local/paidsync
```

**Only the connection, in one project:** add this to `.cursor/mcp.json`.

```json
{
  "mcpServers": {
    "paidsync": {
      "type": "http",
      "url": "https://mcp.paidsync.ai/mcp"
    }
  }
}
```

Then sign in to PaidSync when the browser opens, and link the ad accounts you want to use. PaidSync has a free plan with 30 tasks a month and no card. More: [pricing](https://paidsync.ai/pricing). Step by step: [paidsync.ai/connect/ads-to-cursor](https://paidsync.ai/connect/ads-to-cursor).

## Try asking

```text
Audit my Google Ads account and rank the problems by money at stake.
Where is my ad money wasted, on every platform I have linked?
Why did my cost per lead go up?
Write one weekly report for Google, Meta and LinkedIn.
Are my conversions counted right?
```

## What is in it

| Part | What |
| --- | --- |
| Connection | `paidsync`, `https://mcp.paidsync.ai/mcp` (`mcp.json`) |
| Skills | 19, listed below |
| Commands | 5: `/paidsync-audit`, `/paidsync-wasted-spend`, `/paidsync-weekly-report`, `/paidsync-launch`, `/paidsync-connect` |
| Agent | 1: `paidsync-performance-marketer`, for long reviews. It reads and proposes |
| Rules | 2: `use-paidsync` and `paidsync-brand-context` |
| Hooks, scripts, binaries | None |

Commands, the agent and the rules are parts for Cursor. The connection and the skills are for both.

**Start and connect**

| Skill | For |
| --- | --- |
| `paidsync` | The place to start: gets a first result and hands over to the skill that fits |
| `paidsync-setup` | Sign in, link platforms, choose the account, plans and help |
| `paidsync-platforms` | What works on each of the 14 platforms, and what does not |
| `paidsync-tool-discovery` | Finds and runs any tool that is not on the short list |

**Find out what is wrong**

| Skill | For |
| --- | --- |
| `paidsync-account-audit` | One account, one list ranked by money |
| `meta-ads-audit` | Facebook and Instagram account audit |
| `what-needs-attention` | Why results dropped or cost per result rose |
| `waste-across-channels` | Spend without a result on every linked platform, in one list |
| `search-terms-cleanup` | Searches to block and searches to add, Google and Microsoft |
| `creative-fatigue-scan` | Which Meta ads are wearing out |
| `campaign-check` | Why a campaign does not run, and a check before launch |
| `tracking-health` | Whether results are counted right, and setting up what is missing |

**Plan and build**

| Skill | For |
| --- | --- |
| `paidsync-launch-campaign` | A whole campaign from a short brief, created switched off |
| `paidsync-keyword-research` | Keywords the budget can carry |
| `paidsync-ad-copy` | Ad text with every line counted |
| `budget-pacing` | Month-end pace, where to move budget |

**Report and repeat**

| Skill | For |
| --- | --- |
| `results-recap` | Weekly, monthly or client report |
| `paidsync-workflows` | Save a check once, run it with one sentence |
| `paidsync-brand-workspace` | One folder for each client, with its accounts and goals |

## What can be created, and where

- **Google Ads, Meta, LinkedIn, Microsoft, ChatGPT Ads:** new campaigns, switched off or as drafts unless you ask for them live.
- **TikTok:** Traffic, Reach, Video views and Engagement campaigns, paused. Sales, Lead generation and App campaigns are planned here and created in TikTok Ads Manager, since TikTok ended the old way on 1 January 2027.
- **Snapchat, Reddit, Pinterest, X:** campaigns that exist are read and adjusted. New ones start in the platform's own ads manager.
- **Search Console** is only read.

## What can change your accounts

- **Reading comes first.** The skills read, show the numbers and say what they would change.
- **The agent is told to change something only when you ask, to show the old and the new value, and to wait for your yes.** That is an instruction to the agent, not a lock. The lock is your app's own approval step: Cursor asks before it runs a tool unless you let it run tools by itself, and Grok Bot shows an approval card when an action needs your OK. Keep that on for PaidSync.
- **Previews.** Many change tools run as a preview first. Some have none and act on the first call, for example uploads, and edits of tags in a Google Tag Manager workspace. The agent is told to say exactly what will change before it calls one of those.
- **Pausing, removing and disabling** usually need an extra confirmation in the call, which the agent is told to add only after your yes.
- **Tag Manager:** edits stay in a workspace. Your site changes only when a version is published, which needs a yes of its own.
- **No payments.** Budgets and bids change what you spend. PaidSync never charges a card or pays anyone for it. Billing stays between you and each platform.

## Access and data

- One address: `https://mcp.paidsync.ai/mcp`. No local server and no other host.
- You sign in in the browser. Each platform is linked on its own screen; ChatGPT Ads is linked with its API key on PaidSync's page. No key, token or password goes into the plugin, your settings or the chat.
- Nothing runs on your machine: skills, commands, rules and the agent are plain text.
- One file, only when you ask for it: `paidsync-brand-workspace` writes a `PAIDSYNC.md` with accounts, goals and limits into your folder and shows it to you. Never a password or a key.

[Security](https://paidsync.ai/security) · [Privacy](https://paidsync.ai/privacy) · [Terms](https://paidsync.ai/terms) · [SECURITY.md](SECURITY.md) · [Test path for reviewers](REVIEW.md)

## One platform only?

Smaller plugins with deeper skills for one platform: [Google Ads](https://github.com/PaidSync/paidsync-google-ads-cursor-plugin), [Meta Ads](https://github.com/PaidSync/paidsync-meta-ads-cursor-plugin), [LinkedIn Ads](https://github.com/PaidSync/paidsync-linkedin-ads-cursor-plugin), [TikTok Ads](https://github.com/PaidSync/paidsync-tiktok-ads-cursor-plugin), [Microsoft Ads](https://github.com/PaidSync/paidsync-microsoft-ads-cursor-plugin).

## In Claude

Claude has its own version of this plugin. In Claude Code:

```
/plugin marketplace add PaidSync/paidsync-skill
/plugin install paidsync@paidsync
```

Every other app: [paidsync.ai/connect](https://paidsync.ai/connect).

## Help

- Guides: https://paidsync.ai/docs
- Support: support@paidsync.ai
- Issues: https://github.com/PaidSync/paidsync-skill/issues (no account numbers, please)

PaidSync is an independent product, not made, sponsored or endorsed by the platforms named here. Their names belong to their owners and are used only to say what the plugin works with.

## License

MIT. See [LICENSE](LICENSE).
