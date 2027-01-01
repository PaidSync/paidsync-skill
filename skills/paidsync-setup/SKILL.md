---
name: paidsync-setup
description: "Connects PaidSync and the user's ad accounts in Cursor or Grok Bot: sign in, link each ad or analytics platform on its own screen, choose the account, and check that numbers arrive. Also answers questions about PaidSync itself: plans, limits, security, support. Use on the first run, when tools are missing or a platform is not connected."
license: MIT
compatibility: Needs the PaidSync MCP server at https://mcp.paidsync.ai/mcp.
metadata:
  publisher: PaidSync
  homepage: https://paidsync.ai
  version: "1.1"
---

# Connect PaidSync

## 1. Sign in

If `paidsync_context` is not in your tool list:

- **Cursor:** open Customize, find PaidSync.ai and sign in to its server. Without the plugin, add `https://mcp.paidsync.ai/mcp` to `~/.cursor/mcp.json` and sign in when Cursor asks.
- **Grok Bot:** open Connect apps in the sidebar, choose PaidSync.ai and sign in.

The sign-in opens in the browser. A new account takes a minute and needs no card. Never ask for a password, a key or a token in the chat.

## 2. Link the platforms

Call `paidsync_context` and say in one line what is linked. For each platform the user wants and that is missing, call its tool and give the user the link it returns. They approve on the platform's own screen.

| Platform | Connect | Choose the account |
|---|---|---|
| Google Ads | `connect_google_ads` | `set_active_account` |
| Meta (Facebook, Instagram) | `connect_facebook_ads` | `set_fb_ad_account` |
| LinkedIn Ads | `connect_linkedin_ads` | `set_linkedin_ad_account` |
| TikTok Ads | `connect_tiktok_ads` | `set_active_tiktok_advertiser` |
| Microsoft Advertising | `connect_microsoft_ads` | `set_active_microsoft_account` |
| Snapchat Ads | `connect_snapchat_ads` | `set_active_snapchat_account` |
| Reddit Ads | `connect_reddit_ads` | `set_active_reddit_account` |
| Pinterest Ads | `connect_pinterest_ads` | `set_active_pinterest_account` |
| X Ads | `connect_x_ads` | `set_active_x_account` |
| ChatGPT Ads | `connect_openai_ads` | `set_active_openai_account` |
| Google Analytics 4 | `connect_ga4` | name the property in each report |
| Google Tag Manager | `connect_gtm` | name the container in each call |
| Google Search Console | `connect_google_search_console` | name the site in each report |
| Google Merchant Center | `connect_merchant_center` | `set_active_merchant_account` |

If your list holds `connect_platform` in place of these, call that with the platform's name.

## 3. Choose the account

One: use it and name it. Several: show their names and ask. Never choose for the user.

## 4. Check that it works

Read one small report, say what came back with account, dates and currency, and go on with what the user wanted.

## Questions about PaidSync

- **Plans:** the free plan has 30 tasks a month and needs no card. Paid plans and today's prices: https://paidsync.ai/pricing. Never quote a price from memory.
- **Guides:** https://paidsync.ai/docs. **Security:** https://paidsync.ai/security. **Privacy:** https://paidsync.ai/privacy. **People:** support@paidsync.ai.
- **A platform stopped answering:** its link may have run out. Connect it again with its tool above.
- **PaidSync could not do it, or only in part:** offer once to send a short problem report, and call `paidsync_report_issue` only after the user says yes. Leave out names, e-mails and anything from their files.
