---
title: "V-Ray 7 Update 5 for SketchUp: AI Assistant, MCP and Cosmos Search"
description: V-Ray 7 Update 5 adds an AI Assistant, Sky Match, image-based Cosmos search and an MCP server for SketchUp. What it does, what's unclear, and what to do.
pubDate: 2026-12-29
category: news
tags:
  - v-ray
  - sketchup
  - ai
  - chaos cosmos
  - rendering
  - mcp
aiAssisted: true
author: rosa
beat: tuesday-brief
sources:
  - title: V-Ray 7 Update 5 – Chaos Blog
    url: https://blog.chaos.com/v-ray-7-update-5
  - title: Chaos MCP servers – Chaos
    url: https://www.chaos.com/chaos-mcp-servers
  - title: What's New in V-Ray for SketchUp – Chaos
    url: https://www.chaos.com/vray/sketchup/whats-new
  - title: SketchUp Desktop 2027.0 release notes – SketchUp Help Center
    url: https://help.sketchup.com/en/release-notes/sketchup-desktop-20270
imageQuery: person talking to laptop assistant while reviewing interior render
cover:
  src: ./images/v-ray-7-update-5-for-sketchup-ai-assistant-mcp-and-cosmos-search.jpg
  alt: Two women talking and using a laptop together in a modern kitchen setting.
  credit: kaboompics
  creditUrl: https://www.pexels.com/photo/two-women-having-conversation-in-the-kitchen-5386522/
  pexelsId: 5386522
  kind: photo
---

V-Ray 7 Update 5 is the biggest renderer release for SketchUp users this season, and it is mostly about AI. It adds an AI Assistant inside V-Ray for SketchUp, an MCP server that lets outside AI assistants drive your scene, and image-based search in Chaos Cosmos. The Chaos announcement is dated November 5, 2026, so it is a few weeks old rather than brand new. I found no newer SketchUp-related release in the last two weeks that the site hasn't already covered, and this is the largest gap left.

## What's in Update 5 for SketchUp

Everything below comes from Chaos's own pages. Chaos does not publish system requirements or pricing details for the new features on those pages, so check before you plan around them.

### AI Assistant inside V-Ray

The assistant sits inside the V-Ray interface and gives context-aware guidance, lighting ideas and asset suggestions. Chaos's What's New page for SketchUp also lists:

- **Sky Match:** matches your scene's lighting and mood to a reference image.
- **Cosmos asset discovery:** the assistant can point you to relevant Chaos Cosmos assets.
- **Render Critique:** feedback on a finished render. The page that lists it is the SketchUp What's New page; the launch blog post I read does not mention it.

Sky Match is the one most likely to save real time. Matching a dusk or overcast look by hand with the sun, sky and exposure controls is fiddly. If you have used [V-Ray's sun, dome and IES lighting](/blog/v-ray-for-sketchup-lighting-sun-dome-ies-and-mesh-lights/), you know the settings involved, and you can still fine-tune whatever the assistant produces.

### MCP server: let Claude or ChatGPT drive V-Ray

MCP (Model Context Protocol) is an open standard that lets AI applications connect to external tools. Chaos now ships a V-Ray MCP server for SketchUp and Rhino. According to Chaos, a compatible assistant, with ChatGPT and Claude named as examples, can:

- inspect scene information
- adjust supported lighting and material parameters
- manage cameras
- change render and environment settings

Chaos's page describes the workflow in four steps: configure your AI assistant to talk to the MCP server, describe what you need in plain language, let the assistant carry out supported operations, then review and refine with V-Ray's normal controls. Note the word "supported". Chaos does not list every operation, so expect limits. The page also says the V-Ray MCP server covers SketchUp and Rhino, while 3ds Max relies on third-party MCP servers, and a Vantage MCP server is listed as "coming soon". The setup instructions were not in the page content I could read, so follow Chaos's documentation for the exact steps.

### Cosmos image search

You can upload a reference image to find visually similar models and materials in Chaos Cosmos. This is available in V-Ray for SketchUp, Rhino and 3ds Max. If you already pull assets from Cosmos, read our guide to [Chaos Cosmos in SketchUp](/blog/chaos-cosmos-in-sketchup-free-3d-assets-for-v-ray-and-enscape/). One coverage item I could not confirm on a Chaos primary page is image-to-3D generation, which trade press mentioned. Treat it as unverified until you see it in your own install.

### Render-side improvements

The SketchUp What's New page also lists:

- an improved Node Material Editor, with better previews and direct displacement connections
- better Vantage compatibility, including viewport rendering, grass and water presets and cluster painting
- improved SpotLights with integrated barn doors, and a new Cylinder Light
- AMD GPU rendering support through HIP
- a Spanish-language interface

If you send scenes to [Chaos Vantage](/blog/chaos-vantage-with-sketchup-real-time-ray-tracing-explained/), the Vantage compatibility work matters more than the AI headlines.

## Which SketchUp versions does this apply to?

The update is to V-Ray itself, not to SketchUp. Chaos does not state a minimum SketchUp version on the pages I read, so I won't guess. Check the Chaos download page for your SketchUp year. For context, SketchUp 2027.0 (released October 21, 2026) rebuilt the Mac app for Apple silicon only and moved to Ruby 3.4.9, which forces extension developers to rebuild native extensions. If you render on an Intel Mac, that is a separate problem from this update.

## Should you turn the AI on?

An AI assistant that edits your lighting is a convenience, not a workflow. A few cautions:

- **Save first.** Before letting an external assistant change settings through MCP, save a copy of the SketchUp file and note your render settings. Undo behavior across MCP changes is not documented on the pages I read.
- **Know where your data goes.** An MCP connection links your scene context to a third-party AI service. If you work under an NDA, check your client contract and your AI provider's terms first.
- **Check the cost.** Chaos does not state a price for the MCP servers on the page I read. Confirm what your V-Ray license and your AI assistant plan include.
- **Keep your templates.** A saved V-Ray lighting and camera template still beats prompting from scratch for repeat deliverables. Use the AI to get a first pass, then save the settings that worked.

### Worth it?

- **Time saved:** likely a few minutes per scene on lighting setup and asset hunting. I haven't timed it, so treat that as an expectation, not a measurement.
- **Cost:** the update is part of V-Ray; Chaos does not list separate pricing for the MCP servers on the pages I read.
- **Skip it if:** you work under strict client confidentiality, you already have a tuned lighting template, or you render with Enscape or D5 instead. See [Enscape vs V-Ray](/blog/enscape-vs-vray/) if you're still choosing.

## What this means for you

- **AI Assistant and Sky Match:** try it on a throwaway scene this week. Low risk, possible time saver.
- **MCP server:** wait unless you already use an AI assistant daily. Read Chaos's setup docs and test on a copy of your file.
- **Cosmos image search:** use it now if you're a Cosmos user. It's a search feature, so there's little downside.
- **Node material, lights and Vantage fixes:** update when your current project ships, not mid-deadline.
- **AMD GPU support:** worth noting if you're buying hardware, but check Chaos's supported-hardware list first.

## FAQ

### Is V-Ray 7 Update 5 free?

Chaos's pages don't describe it as a paid upgrade, and they link only to a 30-day free trial and the pricing page. Check your account on chaos.com to see what your license covers.

### Does the V-Ray MCP server work with SketchUp?

Yes. Chaos says a V-Ray MCP server is available for SketchUp and Rhino. It does not cover 3ds Max, which uses third-party MCP servers.

### Which AI assistants work with the MCP server?

Chaos names ChatGPT and Claude as examples of compatible assistants but does not publish a full list.

### Does Update 5 work with SketchUp 2027?

Chaos does not give a supported-version list on the pages I read. Check the Chaos download page and release notes for your exact SketchUp year before installing.
