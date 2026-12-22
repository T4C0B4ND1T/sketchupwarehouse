---
title: "AI Render Extensions for SketchUp: Credits vs Third-Party Options"
description: Third-party AI render extensions for SketchUp are arriving. Here is what SketchUp's own AI Render costs in Trimble Credits, and how the alternatives bill you.
pubDate: 2026-12-22
category: news
tags:
  - ai render
  - trimble credits
  - extensions
  - sketchup
  - rendering
aiAssisted: true
author: rosa
beat: tuesday-brief
sources:
  - title: Trimble Credits (formerly AI Credits) - SketchUp Help
    url: https://help.sketchup.com/en/ai-credits
  - title: Ai Render&Remember - SketchUp Community
    url: https://forums.sketchup.com/t/ai-render-remember/352126
  - title: "Render AI: a third-party alternative to SketchUp's AI Render (early access) - SketchUp Community"
    url: https://forums.sketchup.com/t/render-ai-a-third-party-alternative-to-sketchups-ai-render-early-access/352393
  - title: SketchUp AI Subscription - SketchUp Help
    url: https://help.sketchup.com/en/sketchup-ai-subscription
imageQuery: designer comparing sketch and rendered interior on laptop
cover:
  src: ./images/ai-render-extensions-for-sketchup-credits-vs-third-party-options.jpg
  alt: Close-up of hands sketching design plans with tile samples and a laptop, ideal for interior design contexts.
  credit: kaboompics
  creditUrl: https://www.pexels.com/photo/a-person-using-a-pencil-near-tile-samples-4977404/
  pexelsId: 4977404
  kind: photo
---

Third-party AI render extensions for SketchUp are showing up on the SketchUp forum, and they bill differently from SketchUp's built-in AI Render. The short version: the built-in tool costs 10 Trimble Credits per image, while the extensions below charge you by their own tokens or by your own OpenAI API usage. Pick on cost and control, not on novelty.

This is a community-driven trend, not a Trimble announcement. Treat the extension details below as what the developers said in their forum posts, not as tested results.

## What changed

Two extensions were posted or updated on the SketchUp Community forum in recent weeks:

- **Ai Render&Remember.** Per the developer's thread, version 0.6.43 went live in the Extension Warehouse on December 9, 2026. It renders your active view using OpenAI's image models, with presets (daylight, evening, winter, overcast, product shots), saved "recipes" you can reuse on other models, and an image style reference. A newer 0.6.47, aimed at matching the original view's framing more closely, had passed automated review and was awaiting final approval as of the December 10 update.
- **Render AI.** Posted November 23, 2026 and in early access. It is a separate extension that, per the developer, doesn't use your SketchUp AI credits. It has a panel that follows your live view, can render from a saved scene, and has a before/after slider. It isn't on the Extension Warehouse yet and installs from an .rbz file.

Neither is a Trimble product. Both send an image of your view to an AI service, so read the privacy terms before using them on client work.

## What SketchUp's own AI Render costs

AI Credits were renamed Trimble Credits on November 9, 2026, and they work the same way. Our [Trimble Credits explainer](/blog/sketchup-trimble-credits-what-ai-credits-became-and-what-they-cost/) covers the rename in full. The numbers that matter here, from SketchUp's help page:

- AI Render costs 10 credits per generation. Credits are deducted only when the output image is added to your Gallery, and failed generations aren't charged.
- Generate Object costs 30 credits per object. Help is free for all subscribers.
- Monthly plan credits: Free 0, Go 100, Pro (and Pro Scan, Advanced Workflows, Civil Contractor) 150, Studio 200.
- Unused plan credits reset on your renewal date and don't carry over.
- Extra credits cost $0.01 each with a $20 minimum (2,000 credits). Purchased credits carry over but expire 365 days after purchase.

Do the math: a Pro seat gets 15 AI Renders a month, a Studio seat 20, and a Go seat 10. Buying more works out to $0.10 per render. If you iterate on a single view ten times to get a usable image, that is a dollar. Cheap per image, but it adds up across a team.

## How the alternatives bill you

| | SketchUp AI Render | Ai Render&Remember | Render AI |
|---|---|---|---|
| Billing | Trimble Credits (10 per image) | Your own OpenAI API key, billed by OpenAI | The developer's tokens; new accounts get 10 free, plus 20 on first SketchUp sign-in |
| Per-render price | $0.01 per purchased credit, so $0.10 | Not stated; extension shows estimated usage | Developer says roughly 7 to 30 renders from the starter tokens |
| Install | Built in | Extension Warehouse | .rbz via Extension Manager |
| Status | Shipping | v0.6.x | Early access |
| Sign-in | Trimble account | OpenAI API key with billing enabled | Google or Microsoft account |

Details come from the developers' own forum posts. Prices and plans for early-access tools can change, so check the thread before you commit.

### Worth it?

- **Time saved:** You skip nothing in setup, but you get a second opinion on the same view without burning plan credits.
- **Cost:** Built-in is predictable and already paid for in your plan. Ai Render&Remember is pay-as-you-go through OpenAI, which means a second account and a billing card. Render AI is token-based and in early access.
- **Who should skip it:** Anyone who needs accurate geometry and materials. Render AI's own developer says AI output can vary or invent details between renders and points to traditional engines such as V-Ray when precision matters. If you need a client-ready, dimensionally faithful image, use a real renderer. See our renderer comparison for options.

## Check any AI extension before you install it

I lean toward extensions with active developers and a clear update history, and away from anything that traps your files. A short checklist:

1. **Where does it install from?** Extension Warehouse listings go through review. An .rbz you download yourself doesn't. Our guide to [where to download SketchUp plugins](/blog/where-to-find-sketchup-plugins-extension-warehouse-vs-sketchucation-and-others/) explains the trade-offs.
2. **What leaves your machine?** Render AI's developer says only the captured image and your instructions are sent and the .skp stays local. Confirm that for any tool before using client models.
3. **Which SketchUp versions are supported?** Render AI was tested on SketchUp 2026 on Mac and Windows, with older versions still being tested. Ai Render&Remember's post doesn't state supported versions. Test on a copy of your model.
4. **How will you remove it?** Know how to [disable or uninstall an extension](/blog/how-to-manage-update-and-uninstall-sketchup-extensions/) if it misbehaves.

## What this means for you

- **You rarely render with AI and have plan credits left:** Use the built-in AI Render. Ignore the extensions.
- **You burn through your monthly credits:** Compare the cost of buying credits at $0.01 each against an OpenAI API bill or a token plan. Try the extensions on a throwaway model first.
- **You work with client or confidential models:** Hold off until you've read the data terms. Act before installing, not after.
- **You need accurate, presentation-grade images:** Ignore AI tools for the final deliverable and stick to a real renderer.
- **Your team shares a license:** Decide who is allowed to install unreviewed .rbz extensions before someone does it for you.

## FAQ

### Does SketchUp's AI Render work on the Free plan?

Free plans receive 0 monthly plan credits, per SketchUp's help page, so you would need to buy credits (minimum $20) or use another tool.

### Do the third-party extensions use my Trimble Credits?

Render AI's developer says it doesn't use your SketchUp AI credits. Ai Render&Remember uses your own OpenAI API key, so it bills OpenAI directly.

### Are these extensions official?

No. They are community extensions. Ai Render&Remember is listed on the Extension Warehouse; Render AI was an .rbz install at last report.

### Which SketchUp version do I need?

SketchUp's help does not tie AI Render to a version in the sections I checked. For the extensions, Render AI reports testing on SketchUp 2026 and Ai Render&Remember doesn't state supported versions, so check with the developer.
