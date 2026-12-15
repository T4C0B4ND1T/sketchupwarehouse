---
title: "Grasshopper and SketchUp: Getting Parametric Designs In"
description: "How to get Grasshopper geometry into SketchUp: bake and export from Rhino, Speckle, what stays editable, and when to model parametrically in SketchUp itself."
pubDate: 2026-12-15
category: workflows
tags:
  - grasshopper
  - rhino
  - speckle
  - parametric
  - file exchange
aiAssisted: true
author: rosa
beat: on-the-job
topicId: grasshopper-and-sketchup-getting-parametric-designs-into-your-model
sources:
  - title: SketchUp (.skp) import/export – Rhino 8 Help (McNeel)
    url: https://docs.mcneel.com/rhino/8/help/en-us/fileio/sketchup_skp_import_export.htm
  - title: Export .SKP From GH? – McNeel Forum
    url: https://discourse.mcneel.com/t/export-skp-from-gh/211956
  - title: Speckle SketchUp connector
    url: https://speckle.systems/connectors/sketchup
  - title: SketchUp for Desktop 2027.0 release notes – SketchUp Help
    url: https://help.sketchup.com/en/release-notes/sketchup-desktop-20270
cover:
  src: ./images/grasshopper-and-sketchup-getting-parametric-designs-into-your-model.jpg
  alt: A parametric facade of twelve vertical fins rising and falling in a wave pattern on a base slab, with a dashed curve above tracing the wave
  kind: render
---

The most dependable way to get Grasshopper geometry into SketchUp is to bake it into Rhino and use File > Export to save a .skp. What arrives is plain geometry, not a live parametric model. The Grasshopper definition stays in Rhino, and SketchUp gets a snapshot you re-export whenever the design changes.

I'd treat that as the rule and plan around it. Below: the export route, the Speckle route, how to keep the result usable, and the cases where you should skip Grasshopper entirely.

## What actually crosses the gap

Grasshopper is a Rhino plugin. SketchUp has no Grasshopper runtime, so the *definition* (sliders, graph, logic) never travels. Only the output does: meshes, surfaces and curves. Once it lands in SketchUp it is faces, edges, groups and components, the same as anything you drew by hand.

Two things follow from that:

- Every design change means going back to Grasshopper and sending again.
- Anything you hand-edit in SketchUp is lost on the next re-export unless you keep edits in a separate layer of the model.

## Route 1: Bake in Rhino, export to .skp

This is the free, no-account option and it works with any Rhino that can write SKP.

1. In Grasshopper, bake the final geometry to Rhino layers. Bake one layer per intended SketchUp tag, such as facade, structure and glazing.
2. Where the same object repeats (fins, louvers, panels), bake it as a Rhino block, not as separate copies. Blocks become reusable pieces on the SketchUp side. See [groups vs components](/blog/sketchup-groups-vs-components/) for why that matters.
3. In Rhino, choose File > Export Selected and pick the SketchUp format.
4. In the options dialog, set "Export file as" to the SketchUp version you actually use. Rhino's help says it reads and writes SketchUp files up to version 2021 in Rhino 8, so check the current docs for your Rhino version before assuming a newer format is available.
5. Decide on "Export planar regions as polygons". Per McNeel's help, it merges welded, adjacent coplanar mesh faces into one face in SketchUp, which gives you cleaner faces to work with.
6. Open the file in SketchUp and check it before doing anything else (see the cleanup list below).

### Exporting blocks as components

A McNeel forum thread covers exporting blocks straight out of Grasshopper without baking. According to that thread, File > Export bundles each block into a component, but a script-based block export initially produced ungrouped geometry with only one definition coming through. A McNeel staff reply suggested adding one extra block definition to act as a container that holds everything else. That is a forum workaround, not documented behavior, so test it on a small file first.

## Route 2: Speckle

Speckle is a data platform with connectors for Rhino, Grasshopper and SketchUp. Its SketchUp connector page lists SketchUp 2021–2026 on Windows and macOS, and says it can receive models from Rhino, Grasshopper and other tools into SketchUp with geometry and metadata. You send from the Rhino or Grasshopper side, then receive into SketchUp.

When it makes sense:

- You want to resend repeatedly and have SketchUp pull the latest version without file juggling.
- You care about metadata (names, properties), not just shapes.
- A team shares one project and needs version history.

Caveats: it needs a Speckle account, and I could not find pricing details on the connector page, so check their pricing page before committing a team to it. The connector page also lists versions only through SketchUp 2026. Confirm support for 2027 before you upgrade. Older Speckle community threads about attributes and tags from Grasshopper to SketchUp describe workarounds from earlier connector generations, so don't rely on them.

## Compare the options

| | Bake + export .skp | Speckle | Rebuild in SketchUp |
|---|---|---|---|
| Cost | Rhino license you already have | Account required; check current plans | None beyond SketchUp |
| Stays parametric | No (re-export) | No (resend) | Partly (see below) |
| Metadata | Layers, blocks | Geometry plus metadata | Whatever you add |
| Repeatable | Manual steps | Send and receive | Edit in place |
| Best for | One-off handoffs | Teams iterating often | Simple repeats and arrays |

## Keeping it editable on the SketchUp side

Think of the .skp as a deliverable, not a source file. A few habits keep it usable:

- **Keep the Grasshopper file and the Rhino file as the source of truth.** Name the export with a version and date.
- **Import into a clean file, then reference it.** Use the geometry as a component inside your main model so you can swap it for a newer export without redoing anything else.
- **Check for open meshes.** McNeel forum users report exports where closed forms come back open or disjointed. If you need a solid, test early; [fixing reversed faces](/blog/sketchup-reversed-faces/) and checking solids are standard follow-ups.
- **Watch polygon count.** Dense meshes from smooth surfaces can slow SketchUp badly. [Why a model is slow](/blog/sketchup-slow-model-file-size/) covers what to trim.
- **Don't edit in both places.** If both sides change the same object, you will lose one set of changes.

## A realistic deliverable: a perforated facade panel set

Say you need a screen of 60 panels with varying hole sizes, for a SketchUp building model.

1. Build the panel logic in Grasshopper. Drive the hole radius from a curve or an attractor.
2. Bake the unique panels as blocks and put them on a "facade" layer. Leave the building to SketchUp.
3. Export a .skp with the version set to what your team runs.
4. Open it in SketchUp and put it in its own file or component. Move it onto the building at the right position.
5. Assign tags and materials in SketchUp, not Rhino, so the visuals stay with your main model.
6. When the architect moves the grid, change the definition, re-bake, re-export and swap the component.

That is a few minutes of mechanical work each round once the layers and blocks are set up. If you will do it a dozen times, the Speckle route may repay the setup.

### Worth it?

- **Time saved:** large for irregular geometry you would never draw by hand; small for anything repetitive and regular.
- **Cost:** Rhino with Grasshopper, plus a Speckle account if you use that route. Pricing varies, so verify.
- **Skip it if:** your pattern is a straight array or a path-based repeat. SketchUp can do that itself.

## When to model parametrically in SketchUp instead

SketchUp 2027 introduced Procedures. The release notes list Copy Along, Follow Me (multiple profiles in groups or components) and Solid Tools as non-destructive procedural components that you can edit, nest and reuse, with controls in Entity Info. An "Explode to Inputs" option removes the procedural component and keeps the geometry. The notes say more Procedures are planned. Our [SketchUp 2027 Procedures overview](/blog/sketchup-2027-is-out-procedures-mac-rebuild-intel-dropped/) has the details.

Use Procedures when you need a baluster rail along a path, spaced posts, or a molding profile, and the shape changes are about length and spacing. Use Grasshopper when the form comes from rules, data or curves that SketchUp has no tool for. If you're deciding which program to learn, see [SketchUp vs Rhino](/blog/sketchup-vs-rhino-which-should-designers-learn/).

## FAQ

### Can SketchUp run Grasshopper definitions?
No. Grasshopper runs inside Rhino. SketchUp receives the output geometry through an exported file or a connector such as Speckle.

### Is there a live link between Grasshopper and SketchUp?
Not an official one that I could confirm. Speckle lets you send and receive updates between the tools, but it is a send-and-receive workflow, not a live parametric connection.

### Why does my Rhino export look broken in SketchUp?
Common causes are open or disjointed meshes, very dense meshes, and a SketchUp version setting that doesn't match your file. Export a small test, try the planar-regions option, and check the Rhino version's current help.

### Does Rhino export to the newest SketchUp format?
Rhino 8's help says up to the 2021 version. Rhino 9's help includes an "Export file as" option to choose the SketchUp version. Check the help page for your release.
