---
title: "Chaos Vantage with SketchUp: Real-Time Ray Tracing Explained"
description: "How Chaos Vantage works with SketchUp: the V-Ray live link, GPU requirements, and when it makes more sense than Enscape or V-Ray GPU for your models."
pubDate: 2026-12-23
category: rendering
tags:
  - chaos vantage
  - vantage
  - v-ray
  - ray tracing
  - real-time rendering
  - sketchup
aiAssisted: true
author: theo
beat: render-lab
topicId: chaos-vantage-with-sketchup-real-time-ray-tracing-explained
sources:
  - title: Live Link from SketchUp - Chaos Vantage - Chaos Docs
    url: https://documentation.chaos.com/space/LAV/125143221/Live+Link+from+SketchUp
  - title: System Requirements - Chaos Vantage - Chaos Docs
    url: https://documentation.chaos.com/space/LAV/124753566/System+Requirements
  - title: Chaos Vantage - Key Features
    url: https://www.chaos.com/vantage/features
  - title: Speed up your V-Ray archviz workflow with Chaos Vantage - Chaos blog
    url: https://www.chaos.com/blog/speed-up-your-v-ray-archviz-workflow-with-chaos-vantage
cover:
  src: ./images/chaos-vantage-with-sketchup-real-time-ray-tracing-explained.jpg
  alt: A small SketchUp house with a glass wall and a sphere light, with dashed ray-traced light paths bouncing across the floor and walls
  kind: render
---

Chaos Vantage is a standalone, ray-traced real-time renderer that can mirror your SketchUp model through a live link. If you already use V-Ray for SketchUp, it is the fastest way to see V-Ray-style lighting and materials while you keep modeling. The catch: it needs a ray-tracing-capable GPU on Windows, and it works from the V-Ray side of the Chaos family.

## What Vantage actually is

Vantage is not a SketchUp extension. It is a separate Chaos application that ray-traces your scene on the GPU and updates the picture as you work. Chaos describes it as real-time rendering "directly in your SketchUp or Rhino viewport," with ray-traced lighting, materials and shadows, and a live link that syncs scene changes without exporting files by hand ([Chaos features page](https://www.chaos.com/vantage/features)).

It reads V-Ray scene data, so materials and lights you set up in V-Ray for SketchUp are what you see. It can also open `.vrscene` files exported from Enscape 4.2+, V-Ray Next and newer, or Corona 12+, and Chaos lists a free Chaos Bridge plugin that exports `.vrscene` files from SketchUp and Rhino ([system requirements](https://documentation.chaos.com/space/LAV/124753566/System+Requirements)).

## Two ways to get a SketchUp model into Vantage

### Live Link (the one you'll use most)

Per the [Chaos Vantage docs](https://documentation.chaos.com/space/LAV/125143221/Live+Link+from+SketchUp), the live link needs V-Ray 5 for SketchUp (update 2 or later), plus the latest V-Ray and Vantage builds with appropriate licenses. To start it:

1. In SketchUp, turn on the toolbar with **View > Toolbars > Chaos Live Link**, or skip the toolbar and use the menu.
2. Click **Start Vantage**, or choose **Extensions > V-Ray > Live Link > Start Vantage**.
3. Vantage launches if it isn't already running, and the scene is sent over (default port 20701, or 20703 for DR2).
4. A thick blue contour appears around the viewport, and the status area shows [LIVE LINK].
5. To stop, click **Start Vantage** again, or stop interactive rendering in the V-Ray frame buffer.

If the automatic connection fails, use **Extensions > V-Ray > Live Link > Customize Live Link**. Set the address to localhost (127.0.0.1) and the port to match Vantage. In Vantage's **Live Link** menu, check that **Start Server** is active and that **Change Port...** shows the same number. Then choose **Start Custom Live Link** in SketchUp. A mismatched port is the most common cause of "nothing happens."

### Exporting a .vrscene

If you want to render on another machine or hand the scene to someone else, export a `.vrscene` and open it in Vantage. You lose the live updates, but you gain a portable file. Use this for client review sessions where the modeler isn't present.

## Hardware requirements

Vantage is stricter than SketchUp itself. According to the [official requirements](https://documentation.chaos.com/space/LAV/124753566/System+Requirements):

- **OS:** Windows 10 (Update 2004 or newer). No macOS support is listed.
- **GPU:** a DXR-compatible discrete GPU. NVIDIA RTX 20/30/40/50 series (and Quadro RTX/RTX Ada equivalents), AMD RDNA 2, 3 or 4 (RX 6000/7000/9000), or Intel Arc.
- **NVIDIA driver:** 535 or newer in WDDM mode; 537.13 or newer recommended. A GPU in TCC mode won't be detected.
- **CPU:** any 64-bit processor with AVX2.
- **RAM:** at least 8 GB, and system RAM should be at least equal to GPU memory (twice is recommended).
- **Multi-GPU:** up to two GPUs.

Two practical reads of that list. First, VRAM is the real limit, because the whole scene lives on the card, so a heavy model with many 4K textures wants more memory than a bare-minimum RTX card offers. Second, RAM matters more than people expect; the "equal to GPU memory" rule is a floor, not a target. For help choosing a card, see our [best GPU for SketchUp](/blog/best-gpu-for-sketchup/) guide.

## Settings I'd start with

Vantage has its own settings, but the scene content comes from V-Ray, so most of the tuning happens before the link starts.

| Setting | Starting value | Why |
|---|---|---|
| Texture size | Keep 2K–4K for most materials | Large maps eat VRAM fast; Vantage resizes dynamic textures automatically, but you still pay for the originals |
| Denoiser | Enable the GPU denoiser (OptiX needs NVIDIA driver 535+) | Real-time ray tracing is noisy until it converges |
| Lights | Build lighting in V-Ray first (sun, dome, IES, mesh lights) | Lighting before materials; see [V-Ray lighting basics](/blog/v-ray-for-sketchup-lighting-sun-dome-ies-and-mesh-lights/) |
| Proxies for heavy assets | Use them for trees, entourage and Cosmos objects | Keeps geometry memory down |
| Pause when app loses focus | Don't rely on it | The docs say this preference is ignored during a Live Link session |

These are my starting points, not Chaos defaults. Adjust them for your scene and card.

## Vantage vs Enscape vs V-Ray GPU

These three overlap, but they answer different questions.

| | Chaos Vantage | Enscape | V-Ray GPU (in SketchUp) |
|---|---|---|---|
| Runs as | Separate app, live-linked | Plugin inside SketchUp | Plugin inside SketchUp |
| Materials/lights | V-Ray's | Enscape's own | V-Ray's |
| Strength | Fast, ray-traced walkthroughs of V-Ray scenes | Easiest, quickest setup | Final-quality stills and control |
| Weak spot | Needs DXR GPU; extra app and licensing | Different material system from V-Ray | Slower feedback |
| Pick it if | You already author in V-Ray | You want simple real-time inside SketchUp | You need maximum control per frame |

Who should pick which:

- **You already use V-Ray for SketchUp** and want faster feedback and client walkthroughs: add Vantage. Your V-Ray materials carry over without rebuilding.
- **You want the lowest-friction setup** and mostly care about speed: Enscape is probably simpler. Our [Enscape vs V-Ray](/blog/enscape-vs-vray/) comparison covers that trade-off in detail.
- **You need the final, print-quality still** with every V-Ray control: V-Ray GPU remains the tool, and Vantage is the preview alongside it.

"Beats" depends on your goal. Vantage wins on interactive feedback for V-Ray scenes; it doesn't replace a full production render.

## Common mistakes and fixes

- **Nothing starts:** check that your V-Ray for SketchUp is update 2 or newer for V-Ray 5, and that both V-Ray and Vantage are licensed.
- **Vantage can't find the GPU:** confirm the card is DXR-capable and in WDDM mode, and update the NVIDIA driver to 535+.
- **Connection refused:** the port or **Start Server** setting is off. Re-enable it in Vantage's **Live Link** menu.
- **Scene crashes or goes black on big models:** you've likely run out of VRAM. Downsize textures and swap heavy geometry for proxies.
- **Expecting Vantage to edit your model:** it doesn't. Edits still happen in SketchUp; Vantage reflects them.

## FAQ

### Is Chaos Vantage free?
No. It needs a Vantage license (Chaos lists subscription sales), and the docs call for License Server 6.2.0 or newer. Check Chaos for current pricing, since it changes.

### Does Vantage work with SketchUp on Mac?
The system requirements list Windows 10 or newer and don't mention macOS, so plan on Windows.

### Do I need V-Ray to use Vantage with SketchUp?
For the live link, yes: it needs V-Ray 5 for SketchUp update 2 or later. Without V-Ray you can still bring in `.vrscene` files exported with Chaos Bridge, or from Enscape 4.2+.

### Is Vantage better than Enscape?
Neither is better for everyone. Vantage suits people who build scenes in V-Ray. Enscape suits people who want real-time rendering with less setup inside SketchUp.
