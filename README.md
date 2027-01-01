# PaidSync plugin for Claude

Ask Claude about your ads in plain words and get the answer from your real accounts. This plugin brings the PaidSync connector, which links Claude to your own Google Ads, Meta (Facebook and Instagram), LinkedIn, TikTok, Microsoft Advertising, Snapchat, Reddit, Pinterest, X and ChatGPT Ads accounts, plus GA4, Google Tag Manager, Search Console and Merchant Center, and ten skills that tell Claude how to use it well: a start-here guide, then one skill per common question (wasted spend, search terms, why results dropped, a campaign that will not spend, tracking, Meta audits and tired creative, budget pacing and reports). It also adds five commands and one agent for the jobs people start most.

It works in Claude on the web and desktop, and in Claude Code. The PaidSync connector itself also works in the Claude mobile app.

## What the connector in this plugin can do in your name

This plugin brings one connector, PaidSync (`https://mcp.paidsync.ai/mcp`). Once you have signed in, it works on the ad, analytics, tag and shopping accounts you connect to PaidSync. It reads reports. It also has tools that act in your name. They can:

- **Publish:** create campaigns, ads, audiences and lead forms, switch campaigns and ads on, publish a Google Tag Manager version, and change the products, shipping settings and return policies that shoppers see.
- **Delete:** remove or delete campaigns, ads, keywords, audiences, conversion actions, Tag Manager tags, Merchant Center products and more.
- **Send:** upload customer lists, offline conversions, images and videos to the ad platforms, download Meta leads with names, emails and phone numbers when you ask, send a Meta test lead or an appeal to Microsoft for a refused ad, and send PaidSync a problem report if you say yes to it.
- **Change what you spend:** change budgets, bids, bid targets and the spending limit of an account, pause campaigns and switch them on. Meta rules and Google auto-apply, once you turn them on, make later changes by themselves. No tool pays anyone or charges a card.
- **Change access:** invite a person by email to your Meta Business or remove a person or partner from it, create a Google Ads account, link or unlink accounts of yours, and create keys that let your own server send data to Google Analytics or Microsoft Advertising.

Claude is told to change something only when you ask for it. That is an instruction to Claude, not a lock. The full list, and what is asked before a change: [What the PaidSync connector in this plugin can do](#what-the-paidsync-connector-in-this-plugin-can-do).

## Get started

1. **Install the plugin** from Claude's plugin directory, or in Claude Code:

```
/plugin marketplace add PaidSync/paidsync-skill
/plugin install paidsync@paidsync
```

2. **Sign in to PaidSync.** In Claude on the web or desktop, open [Connect PaidSync](https://claude.ai/directory/connectors/paidsync-mcpp?utm_source=claude_plugin&utm_medium=plugin&utm_campaign=paidsync), press Connect and sign in. In Claude Code, run `/mcp`, choose `paidsync` and sign in. Then link the ad platforms you use. PaidSync has a free plan and paid plans. Setup steps for every assistant: [paidsync.ai/connect](https://paidsync.ai/connect?utm_source=claude_plugin&utm_medium=plugin&utm_campaign=paidsync-plugin).
3. **Ask a question**, for example "Why is my Google Ads CPA going up?", "Where am I wasting money?" or "Which Meta ads are tired?". Claude picks the skill. Or start one of the commands below.

If you ask before PaidSync is connected, Claude first makes what it can from your words alone, such as a plan or a text. When the answer needs numbers from your own account, it says what it will check, gives the link to connect PaidSync, and names what you can paste or upload instead. Once PaidSync is connected, it goes on with your question.

## The commands and the agent

- `/paidsync:audit` audits a Google Ads or Meta account and ranks what to fix by the money at stake. Other platforms get a shorter check.
- `/paidsync:connect` connects PaidSync and your ad accounts, then gets a first real result.
- `/paidsync:launch` plans a new campaign and builds it switched off, after you approve the draft.
- `/paidsync:wasted-spend` finds spend that brings no results and drafts the fixes.
- `/paidsync:weekly-report` writes one weekly report across your Google Ads, Meta, Microsoft Advertising and LinkedIn accounts.
- In Claude Code and Cowork, the `performance-marketer` agent does a long review across several accounts and returns ranked findings with drafted fixes. Ask for a performance marketer to start it. It is instructed to read and propose only, and to leave every change to your main conversation, after your yes.

## What the PaidSync connector in this plugin can do

This plugin adds one remote connector, `https://mcp.paidsync.ai/mcp`. It acts only on the accounts you connect to your PaidSync.ai account. Besides reading reports, its tools can:

- **Publish:** create campaigns, ad groups, ad sets, ads, keywords, audiences and lead forms, turn an existing Facebook or Instagram post into an ad, copy Google campaigns into Microsoft Advertising, turn campaigns and ads on, publish a Google Tag Manager version, submit LinkedIn lead forms for review, and add or update Merchant Center products, shipping settings and return policies that shoppers can see.
- **Delete or remove:** remove or delete campaigns, ad groups, ads, keywords, assets, audiences, labels, targeting, conversion actions and GA4 key events, Tag Manager tags, triggers, variables and workspaces, Merchant Center products and return policies, Microsoft feeds and bid strategies, and Meta test leads.
- **Send data:** upload your customer lists to Google and Meta audiences and company lists to LinkedIn, upload offline and adjusted conversions, upload images and videos to ad platforms, send Microsoft an appeal for refused ads (an appeal cannot be taken back), send a Meta test lead (which can reach a CRM or automation connected to that form), and send a problem report to PaidSync support when you say yes to it.
- **Change spend:** change budgets, bids and bidding strategies, pause or enable campaigns, ad sets and ads, set up Meta rules that pause ads or change budgets by themselves, and turn on Google auto-apply recommendations, which lets Google apply future budget or bid changes by itself. These change what your ad accounts spend. No tool charges a card or pays anyone; billing stays with each ad platform.
- **Change access:** invite a person by email to the Meta Business that owns your ad account (Meta sends the email, and only after you approve it yourself), remove a person, a waiting invitation or a partner business from it, create a new Google Ads account (made under PaidSync's manager account, an admin invitation for you is requested from Google), create or remove links between your accounts (such as Google Analytics to Google Ads), create a secret key for a Google Analytics data stream or a Microsoft Advertising tag, register a Google Cloud project for the Merchant Center API, ask the owner of your PaidSync account to change which ad accounts PaidSync may change, keep one of your logins private inside your PaidSync team, disconnect Facebook from PaidSync, replace your private PaidSync address for receipts, and switch which connected ad account a chat works on.
- **Anything else in Google Ads:** one general tool can create, change or remove most other Google Ads items, and set or lift the spending limit of an account. It is blocked from user access, manager links, billing setup and payments.

Claude is instructed to make a change only when you ask for it. Many change tools show a preview first and run after you approve it, and pausing, removing or disabling usually needs your explicit confirmation; some tools have no preview, so Claude is instructed to tell you exactly what will change and wait for your go-ahead. A removal can also ask for PaidSync's own approval, as a form in the chat, an approval link, or the app's own Allow button. If you allow PaidSync tools to run without a prompt, no person confirms those calls unless PaidSync asks for its own approval. Details: https://paidsync.ai/security

If you already use the PaidSync.ai connector from Claude's directory, it is the same server. Claude Code connects to one of the two, so you may be asked to sign in once more there.

## What is in this repo

```
.claude-plugin/plugin.json        the plugin manifest, which declares the PaidSync connector
.claude-plugin/marketplace.json   lets Claude Code install the plugin straight from this repo
skills/                           the ten skills, plain instructions with no scripts
commands/                         the five commands, short instructions that start those skills
agents/                           the performance marketer agent
```

Everything the plugin adds is the connector above and the instructions in `skills/`, `commands/` and `agents/`; it runs no code on your machine. Read the skills before you install, as you should with any plugin.

<!-- GEN:plugin-readme:start. Written by scripts/sync-plugin.mjs, do not edit by hand. -->
## The skills

- `/paidsync:budget-pacing`. Use when someone asks if they will overspend the monthly budget, about pacing, where to add or move budget, which channel is worth it, whether to scale, a spend cap or alert, or a promo budget. Reads impression share lost to budget, keeps moves at net zero unless told, and changes after a yes.
- `/paidsync:campaign-check`. Use when a campaign is not spending or has 0 impressions, an ad was disapproved, an account is suspended or a payment failed, or to check a campaign before launch, on any platform. Checks the account first, then settings, approvals with the appeal route, and delivery. Not for results that dropped.
- `/paidsync:creative-fatigue-scan`. Use when someone asks which Meta ads are tired, about creative fatigue, why Meta results slide as frequency climbs, or what creative to brief next. Reads Meta's own fatigue flag and rankings first, compares 14 days with the 14 before, shows each ad's picture, and pauses only after a yes.
- `/paidsync:meta-ads-audit`. Use for a Meta or Facebook Ads audit, a health check, or taking over a Meta account. Checks account status, the pixel against reported results, attribution windows, structure, delivery, placements, audiences and creative with pictures, and scores each Keep, Fix, Test or Check first.
- `/paidsync:paidsync`. Start here for any question about the user's own paid ads or ad accounts on Google Ads, Meta (Facebook and Instagram), LinkedIn, TikTok, Microsoft Advertising, Snapchat, Reddit, Pinterest, X or ChatGPT Ads, or about GA4, Google Tag Manager, Search Console or Merchant Center. For example rising CPA, falling ROAS, wasted spend, budgets, conversion tracking, reports, or launching a campaign. Helps connect PaidSync and gets a first answer. A narrower PaidSync skill takes over when one fits.
- `/paidsync:results-recap`. Use when someone asks for a weekly or monthly report, a client report, how last week or month went, or a summary across platforms. Writes one recap for any period against the period before and the target, with top movers, what PaidSync changed, one next step and a Data Studio link.
- `/paidsync:search-terms-cleanup`. Use when someone asks which searches to block, for negative keywords, a search terms review, junk searches, or to add converting searches as keywords. Sorts Google Ads and Microsoft terms into block, watch and add, weekly or over 30 days, checks overblocking, and changes only after a yes.
- `/paidsync:tracking-health`. Use when conversions are zero or look wrong, GA4 and the ad platforms disagree, to check a pixel, or to set up conversion tracking for a form, purchase, Meta pixel, UET, LinkedIn Insight Tag or GA4 key event. Checks consent first, stages Tag Manager changes, and publishes only on a second yes.
- `/paidsync:waste-across-channels`. Use when someone asks where their ad money is wasted, what is not working, which spend brings no results, or which platform wastes most. Ranks waste in one list across every connected platform against the account's own target, checks tracking first, and hands each line to the skill that fixes it.
- `/paidsync:what-needs-attention`. Use when someone asks what needs attention, why results dropped, why CPA or cost per result rose, what changed, or whether a platform is broken. Confirms a drop against the account's own history, reads change histories and tracking, and gives the likely cause or says it cannot tell.

The `paidsync` start-here skill exists only in this copy. This copy declares the PaidSync connector in `.claude-plugin/plugin.json` instead of a `.mcp.json` file.
<!-- GEN:plugin-readme:end -->

## Privacy and help

- **Without the connector** the skills work in your chat, and nothing you write or upload there goes to PaidSync.
- **With the connector** Claude sends PaidSync each request for a report or a change, with the name of this plugin, and PaidSync carries it out in the accounts you connected: [privacy policy](https://paidsync.ai/privacy), [terms](https://paidsync.ai/terms).
- **Something is wrong or unclear:** open an [issue](https://github.com/PaidSync/paidsync-skill/issues) without account numbers in it, or write to support@paidsync.ai.

## Links

- Product: https://paidsync.ai
- Setup for every assistant: https://paidsync.ai/connect?utm_source=claude_plugin&utm_medium=plugin&utm_campaign=paidsync-plugin
- Security and what can change your accounts: https://paidsync.ai/security
- Support: support@paidsync.ai

## License

MIT. See [LICENSE](LICENSE).
