---
title: Best Free SketchUp Extensions Worth Installing (and Where to Get Them)
description: A short list of free SketchUp extensions that fix solids, clean up models and draw editable curves, plus where to get them safely and which ones to skip.
pubDate: 2027-01-01
category: extensions
tags:
  - extensions
  - free
  - extension warehouse
  - sketchucation
  - cleanup
aiAssisted: true
author: rosa
beat: worth-it
topicId: best-free-sketchup-extensions
sources:
  - title: Top 10 SketchUp Extensions to Boost Productivity (SketchUp Blog, Jan 2020)
    url: https://sketchup.trimble.com/blog/en-US/article/top-10-sketchup-extensions-to-boost-productivity
  - title: Extension Warehouse Interface (SketchUp Help)
    url: https://help.sketchup.com/en/extension-warehouse/extension-warehouse-interface
  - title: Adding Extensions to SketchUp (SketchUp Help)
    url: https://help.sketchup.com/en/extension-warehouse/adding-extensions-sketchup
  - title: Solid Inspector (thomthom, GitHub)
    url: https://github.com/thomthom/solid-inspector
  - title: More Fredo6 plugins becoming paid extensions (SketchUcation forum)
    url: https://community.sketchucation.com/post/1595428
cover:
  src: ./images/best-free-sketchup-extensions.jpg
  alt: A red toolbox with an open tray on a SketchUp ground plane, holding a wrench, a screwdriver and a hammer laid out beside it
  kind: render
---

The best free SketchUp extensions are the boring ones: a solid checker, a model cleaner and a curve tool. Install those three and you save real time on almost every project. Get them from the Extension Warehouse when you can, and from SketchUcation when an author only publishes there.

One caveat up front: free extensions come and go. Some authors have moved formerly free tools to paid licenses, so check the price on the listing before you build a workflow around anything.

## Where to get free extensions

### Extension Warehouse (start here)

The Extension Warehouse is SketchUp's official store, and you open it from inside SketchUp. Per the [Extension Warehouse help page](https://help.sketchup.com/en/extension-warehouse/extension-warehouse-interface), many extensions are free and some require a purchase. Your account's My Downloads list sorts what you have into Free, Perpetual (one-time purchase) and Fixed Term (subscription). For most listings, clicking **Install** on the details page is the whole process. Some listings say **Listing Page** instead and send you to the developer's own site.

### SketchUcation PluginStore

SketchUcation is a long-running community site with its own extension store. Free downloads there need a free account, and the site offers a tool to browse, install and update extensions from inside SketchUp. Some Fredo6 tools moved to paid licenses managed through SketchUcation, so read the listing first. There is more on the trade-offs in our guide to [official vs community extension sources](/blog/where-to-find-sketchup-plugins-extension-warehouse-vs-sketchucation-and-others/).

### Installing an .rbz file by hand

If you download a file from a developer's site or SketchUcation, it arrives as an .rbz. SketchUp's help describes the process like this:

1. Open **Extension Manager** from the **Extensions** menu, or use its toolbar icon.
2. Click **Install Extension**.
3. Select the .rbz file and click **Open**.
4. For third-party extensions, SketchUp warns you to install only from trusted sources. Click **Yes** if you trust it.

Then restart SketchUp if the extension does not show up. For updating and removing extensions later, see [how to manage SketchUp extensions](/blog/how-to-manage-update-and-uninstall-sketchup-extensions/).

## The free extensions worth installing

The picks below come from the SketchUp team's own [extensions roundup](https://sketchup.trimble.com/blog/en-US/article/top-10-sketchup-extensions-to-boost-productivity), which is dated January 2020. Prices and availability may have changed since then, so treat the price as "free when that list was written" and confirm on the listing.

### Solid Inspector2: find out why a group isn't solid

It checks groups and components and highlights what prevents them from being solids, such as reversed faces or stray edges. The author, ThomThom, publishes the source on [GitHub](https://github.com/thomthom/solid-inspector) under the MIT license, and the repository says version 2 needs SketchUp 2014 or newer. Use it before you hand a model to a 3D printer or rely on Solid Tools. It pairs well with our guides to [making a model solid for 3D printing](/blog/sketchup-solid-for-3d-printing/) and [fixing reversed faces](/blog/sketchup-reversed-faces/).

Check the Extension Warehouse listing for the current version and for support with your SketchUp release.

### CleanUp3: shrink and tidy the model

CleanUp3 purges unused items and removes hidden geometry, duplicate faces and stray edges. It can also merge materials and coplanar faces. The SketchUp list shows a free version plus a Pro version that was priced at $5 when the list was written. The free version covers the core cleanup. If your file is slow or bloated, run it on a copy before you send anything to a client.

### Bezier Spline: curves you can edit afterward

Fredo6's Bezier Spline draws polylines, Bezier curves and splines that you can edit through control points. It is useful for road centerlines, paths and organic outlines. The SketchUp list shows it as free, but Fredo6's tools live on SketchUcation and several became paid, so verify the current license before installing. It also depends on Fredo's shared library, so follow the listing's install notes instead of guessing.

### FredoTools: inspection and manipulation bundle

The same list names FredoTools (version 3.6a at the time), a collection of inspection and manipulation tools that includes an Edge Inspector. Downloads required a free SketchUcation account. Because of the later move of some Fredo6 extensions to paid licensing, confirm which of the tools are still free before you depend on them.

### Add Height from Datum: a niche reference tool

It marks key design levels so you can reference them while modeling. It is a small, single-purpose tool and was free with a SketchUcation account when listed. It is worth a look if you work from survey levels, and a skip if you don't.

### Worth it?

- **Time saved:** Solid Inspector2 and CleanUp3 can each save you a troubleshooting session on a problem model. Bezier Spline saves redrawing curves.
- **Cost:** Free, or near enough. Check each listing, because licenses change.
- **Who should skip it:** Beginners still learning the core tools. Learn the basics first, then add extensions one at a time. Our [SketchUp for beginners](/blog/sketchup-for-beginners/) guide covers them.

## Comparison

| Extension | What it does | Where to get it | Price note |
|---|---|---|---|
| Solid Inspector2 | Finds and highlights solid errors | Extension Warehouse | Free (per 2020 list) |
| CleanUp3 | Removes stray geometry, purges unused items | Extension Warehouse | Free; Pro version paid |
| Bezier Spline | Editable Bezier curves and splines | SketchUcation | Free per 2020 list; verify |
| FredoTools | Edge Inspector and other tools | SketchUcation | Verify current license |
| Add Height from Datum | Marks reference levels | SketchUcation | Free with account (2020) |

## How to avoid extension trouble

- **Install one at a time.** If SketchUp misbehaves, you will know which one caused it.
- **Prefer extensions with active developers.** A listing with no recent update is a risk after every new SketchUp release. If something breaks, see [SketchUp plugins not working after an update](/blog/sketchup-plugins-not-working-after-an-update-how-to-fix-them/).
- **Avoid files you can't inspect.** Only install .rbz files from sources you trust. SketchUp itself warns you about this.
- **Read the license.** "Free" sometimes means free with an account, free trial, or free with a paid Pro tier.

## FAQ

### Are SketchUp extensions really free?

Many are. The Extension Warehouse says many extensions are free while some require a purchase. Its My Downloads list labels each one as Free, Perpetual or Fixed Term.

### Is the Extension Warehouse safer than SketchUcation?

Both host legitimate extensions, but for any third-party extension SketchUp shows a trust warning when you install an .rbz. Install only from sources and developers you recognize.

### Why won't my free extension show up after I install it?

Open **Extension Manager** from the **Extensions** menu and check that it is enabled, then restart SketchUp. If it still fails, the extension may not support your SketchUp version.

### Do free extensions work in every SketchUp version?

No. Support varies by extension and version, so check the compatibility listed on the download page. Solid Inspector2's repository, for example, states SketchUp 2014 or newer for version 2.
