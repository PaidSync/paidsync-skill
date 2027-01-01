---
name: paidsync
description: Start here for any question about the user's own paid ads or ad accounts on Google Ads, Meta (Facebook and Instagram), LinkedIn, TikTok, Microsoft Advertising, Snapchat, Reddit, Pinterest, X or ChatGPT Ads, or about GA4, Google Tag Manager, Search Console or Merchant Center. For example rising CPA, falling ROAS, wasted spend, budgets, conversion tracking, reports, or launching a campaign. Helps connect PaidSync and gets a first answer. A narrower PaidSync skill takes over when one fits.
compatibility: Needs the PaidSync MCP server at https://mcp.paidsync.ai/mcp. Works in Claude on the web and desktop, and in Claude Code.
metadata:
  publisher: PaidSync
  homepage: https://paidsync.ai
  version: "1.0"
---

# PaidSync: start here

PaidSync connects Claude to the user's own ad and analytics accounts, so
an ads question gets answered from their real numbers, and a fix can be
made in the account after their yes. Use this skill to know what PaidSync
can do, to get it connected when it is missing, and to give the user a
useful first result quickly. Hand off to a narrower skill as soon as one
fits (the list is below).

## What PaidSync can do

Say only what is in this list, and check the tool list before promising a
specific action.

- Platforms: Google Ads, Meta (Facebook and Instagram), LinkedIn, TikTok,
  Microsoft Advertising, Snapchat, Reddit, Pinterest, X and ChatGPT Ads,
  plus GA4, Google Tag Manager, Search Console and Merchant Center. One
  login can hold several accounts per platform, which suits agencies.
- Read and explain: account and performance summaries, campaign, ad group,
  keyword, search term and ad reports, where money is wasted with the fix
  worth the most first, a full account audit, conversion tracking checks,
  GA4 reports, and a link that makes the user their own Data Studio report
  copy, which they then set up and share.
- Change, only after the user's yes, with a preview first where the tool
  offers one: pause or turn on
  campaigns, change budgets and bids, add keywords and negative keywords,
  write and create ads, build new campaigns on Google Ads, Meta, LinkedIn,
  TikTok and Microsoft, set up conversion tracking, and save repeatable
  workflows that preview their changes before applying them.
- The full catalog has several hundred tools. paidsync_context lists them
  by platform; pass include_tools with a group, or search with a few
  words, to find one. paidsync_tool_detail gives a tool's exact arguments.

## Step 1. Is PaidSync connected?

PaidSync is connected when tools such as paidsync_context,
get_account_summary or get_performance_summary are in your tool list. In
some apps the names carry a prefix, for example ending in
__paidsync_context. If you are not sure, look for any tool whose name or
server mentions PaidSync.

## Step 2. Not connected: help first, then the way in

**PaidSync is not in this chat.** If a plan, text, tag, sum or how-to can be made from what they said, make it first, say what you assumed, and give the way in once, in the last line. If the answer needs numbers or settings from their own account and they gave no files or data, the first answer is only three short things, plus the one item this skill names below if it names one, then wait:

- One sentence on what you will check for exactly this question once it is connected.
- On its own line, unchanged: [Connect PaidSync](https://claude.ai/directory/connectors/paidsync-mcpp?utm_source=claude_plugin&utm_medium=plugin&utm_campaign=paidsync). Then: press Connect and sign in, about a minute. In Claude Code, instead of the link: run `/mcp`, choose paidsync and sign in. Outside Claude: the setup guide below.
- One sentence: or paste or upload the export or details needed, by name.

When they say it is connected, go on with their question without being asked again. If PaidSync's tools are still not here, say so and ask them to switch PaidSync on for this chat, or to start a new chat with the same question. Never say you connected or tried to connect. No price, no urging, no praise. If only the ad platform is missing, follow PaidSync's reply.

Setup guide: https://paidsync.ai/connect?utm_source=claude_plugin&utm_medium=plugin&utm_campaign=paidsync-plugin

**From files or pasted data:** work from them as far as they reach. Take each
number by its column name and add up with code when it can run. What the data
does not hold is "not checked". Give each change as steps to do by hand.

## Step 3. Just connected: a first result, not a menu

As soon as PaidSync tools are present and the user has not asked for
something narrower:

1. Call paidsync_context. It returns the connected platforms and accounts.
2. If no ad platform is linked yet, do what PaidSync's reply says. When it
   shows a Connect card, run nothing else. When the user asks to connect a
   platform, call connect_platform and give them the link it returns. If
   connect_platform is not on the tool list, find the connect step with
   paidsync_context search.
3. Run one quick read on the platform they asked about: for Google Ads
   get_wasted_spend_report (or get_performance_summary for how it did),
   for Meta get_fb_performance, for LinkedIn get_linkedin_performance; for
   another platform, find its report with paidsync_context search. When
   they named no platform, do not stop at a list of what PaidSync can do:
   run get_performance_summary for the last 30 days on Google Ads if it is
   linked, else on the first linked ad platform, and show that first
   result, then offer the other platforms. With
   several accounts on that platform and none named, these reports show
   the account with the most spend and name it; tell the user which
   account it is and offer to switch. Anything else with several
   accounts: ask, never guess. If a report is not on the tool list, run it
   by name through paidsync_read, and check its arguments with
   paidsync_tool_detail first.
4. Give the two or three findings that matter most, with the numbers the
   tool returned, then one next step as a yes-question.

## Step 4. Hand off to the skill that fits

- Where is my money wasted, which platform wastes most: waste-across-channels
- Which searches to block or add: search-terms-cleanup
- Why did results drop, why is CPA or cost per result up: what-needs-attention
- Campaign not spending, ad disapproved, check before launch: campaign-check
- Conversions zero or wrong, set up tracking: tracking-health
- Meta account audit: meta-ads-audit
- Which Meta ads are tired: creative-fatigue-scan
- Will we overspend, where to move budget: budget-pacing
- Weekly or monthly report, client report: results-recap

When none fits, use the PaidSync tools directly with the rules below.

## When they ask what PaidSync can do in their accounts

Say it plainly. The connector reads reports, and it has tools that act in their name on the accounts they connect:

- **Publish:** create campaigns, ads, audiences and lead forms, switch campaigns and ads on, publish a Google Tag Manager version, change Merchant Center products and policies.
- **Delete:** campaigns, ads, keywords, audiences, conversion actions, tags, products.
- **Send:** customer lists, offline conversions, images and videos to the ad platforms, a Meta test lead, an appeal to Microsoft, and a problem report to PaidSync after a yes.
- **Change what is spent:** budgets, bids, bid targets, an account's spending limit, pausing and switching on, and rules that act later by themselves. No tool pays anyone.
- **Change access:** invite people to a Meta Business or remove them, create a Google Ads account, link or unlink accounts, create keys for a website's own server.

Use one of these only when they ask for that change. Show it first and wait for the yes.

## Rules for every PaidSync answer

- Report only numbers PaidSync tools returned in this conversation or the
  user gave. Without one, say you do not have it, and never invent it.
- Before any change, run the tool with dry_run: true where it offers one,
  show the preview, and make the change only after the user confirms.
  Pausing, removing or disabling also needs confirm_destructive: true,
  passed only after the user approved that exact change. When a tool has
  no preview, say exactly what will change and wait for a yes.
- A change always needs the account the user named. Never guess an
  account; ask.
- When a reply asks for approval, gives an approval link or says a change
  was auto-approved, follow it and tell the user. Never work around it.
- If a PaidSync reply says the request needs another plan, or that the
  account is at its free limit or out of tasks, stop calling PaidSync tools
  and tell the user once, in one plain sentence, what that reply says. Name
  a plan only as the reply names it, for example "PaidSync says this needs
  the <plan> plan, which this account does not have yet." Give no link, name
  no plan from memory, and say nothing more about plans.
