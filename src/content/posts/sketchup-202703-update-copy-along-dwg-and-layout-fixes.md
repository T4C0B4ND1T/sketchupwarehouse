---
title: "SketchUp 2027.0.3 Update: Copy Along, DWG and LayOut Fixes"
description: SketchUp 2027.0.3 (build 27.0.299, Dec 2, 2026) fixes Copy Along, DWG imports, Dynamic Components and LayOut tables. What changed and who should update now.
pubDate: 2026-12-09
category: news
tags:
  - sketchup 2027
  - release notes
  - copy along
  - layout
  - dwg
aiAssisted: true
author: rosa
beat: tuesday-brief
imageQuery: architect working at desk with laptop
sources:
  - title: SketchUp Desktop 2027.0.3 release notes (SketchUp Help Center)
    url: https://help.sketchup.com/en/sketchup-desktop-202703
  - title: SketchUp Desktop 2027.0.2 release notes (SketchUp Help Center)
    url: https://help.sketchup.com/en/sketchup-desktop-202702
  - title: SketchUp Desktop 2027.0.1 release notes (SketchUp Help Center)
    url: https://help.sketchup.com/en/release-notes/sketchup-desktop-202701
  - title: SketchUp Desktop 2027.0 release notes (SketchUp Help Center)
    url: https://help.sketchup.com/en/release-notes/sketchup-desktop-20270
  - title: Copy Along (SketchUp Help Center)
    url: https://help.sketchup.com/en/sketchup-copy-along
cover:
  src: ./images/sketchup-202703-update-copy-along-dwg-and-layout-fixes.jpg
  alt: A focused architect working on building designs using a laptop in a modern office setting.
  credit: Thirdman
  creditUrl: https://www.pexels.com/photo/close-up-photo-of-female-architect-using-laptop-5582862/
  pexelsId: 5582862
---

Trimble shipped SketchUp Desktop 2027.0.3 on December 2, 2026 (build 27.0.299 for both Windows 64-bit and Mac 64-bit). It is a bug-fix release, not a feature release, and the biggest fixes land on Copy Along, DWG import, Dynamic Components and LayOut. If you use any of those on live projects, update. If you don't, it can wait for a quiet day.

## What shipped, and when

2027.0 is the October 21, 2026 release (build 27.0.264) that introduced Procedures. Three point releases have followed, according to the official release notes:

| Version | Build | Date |
|---|---|---|
| 2027.0.1 | 27.0.267 | October 22, 2026 |
| 2027.0.2 | 27.0.277 | November 5, 2026 |
| 2027.0.3 | 27.0.299 | December 2, 2026 |

The 2027.0.1 note lists a single change: an updated list of trusted digital security keys, so compromised keys can't be exploited. The 2027.0.2 page I could read lists one fix for 3D DWG models importing as flat geometry. The pages may not list every fix, so check the Help Center if a specific bug matters to you.

For background on the major release, see our [SketchUp 2027 overview](/blog/sketchup-2027-is-out-procedures-mac-rebuild-intel-dropped/).

## What 2027.0.3 fixes

### Copy Along (Procedures)

Copy Along is the Procedures tool that places copies of a group or component along a path as a non-destructive procedural component. The Help Center describes three placement modes (On Corners, Each Segment, Entire Path) and lets you change the path, the placed object or the controls afterward from Entity Info. This release fixes three bugs:

- Copies no longer flip orientation along a path.
- A scale figure inside a Copy Along component now shows a shadow under every copy, not just the first.
- An extra copy no longer appears when the interval should have excluded it.

If you used Copy Along for fences, street trees, balusters or parking stalls and worked around flipped copies by exploding the result, it is worth reopening those files after updating. Exploding a procedural component throws away the editability that makes it useful.

### DWG and SubD import

Some 3D DWG models that came in as flat geometry now import correctly, and SubD meshes without a material texture import properly. Per the notes, this DWG fix also appears on the 2027.0.2 page, so you may already have part of it. If a DWG from a consultant previously imported flat, re-import it rather than assuming the file is bad. For the wider file-exchange picture, see [SketchUp 2027 file exchange: DWG, IFC, USD and CRS changes](/blog/sketchup-2027-file-exchange-dwg-ifc-usd-and-crs-changes/).

### Dynamic Components and docking

Adding all three lengths (to a Dynamic Component) at once no longer rescales the component to one-hundredth of its size. Dragging a floating model or tray to dock it is more reliable, and docking icons now appear above other floating windows.

### LayOut

- External styles stay in In Model Styles after you purge, save and reopen.
- Shadows from a SketchUp model render correctly the first time after you update the model reference.
- Relinking a table's file reference keeps each table's import settings (sheet, cell range, formatting), with fallbacks if the new file lacks the sheet or is smaller than the range.
- On macOS, Measurements accepts the number pad Enter key and the Fn+Return equivalent.

The table fix is the one to note if your title blocks or schedules come from spreadsheets. Relinking after a file move used to be a risk to your formatting; the notes say it now keeps the settings.

### Hidden Line Rendering (Public Labs)

This is an experimental feature. The notes list stability work: exported edges are no longer duplicated, hidden edges display as vector edges, and sectioned Dynamic Components no longer show hatches. Treat it as a preview and don't build a deliverable pipeline on it yet.

### API and macOS

For extension developers, `SUOverlayEnable()` now updates the Overlays panel check box and persists its state across sessions. `Sketchup::Entities#add_text` no longer renders misplaced leaders and instead raises an `ArgumentError` for instance paths outside the active context. That second change could surface as a new error in an older extension that was quietly misplacing leaders. A rare macOS crash when drawing dashed or dotted lines with an invalid line scale is also fixed.

## How to update without breaking your week

1. Finish the project you're on. Point releases are low risk, but a deadline week is the wrong time to change anything.
2. Install 2027.0.3 from your usual download source and confirm the build reads 27.0.299 under the About dialog.
3. Open one real file in each area you rely on (a Copy Along model, a DWG import, a LayOut document with a table) and check them before touching client work.
4. If an extension misbehaves, check for a newer version before blaming SketchUp. Our guide to [fixing plugins after an update](/blog/sketchup-plugins-not-working-after-an-update-how-to-fix-them/) covers the usual causes.

### Worth it?

- **Time:** a short install and a few minutes of spot checks.
- **Cost:** nothing beyond your current subscription.
- **Skip it for now if:** you're mid-deadline and none of the fixes above touch your workflow. Also note that SketchUp 2024 reaches end of support on January 31, 2027, which matters more than this patch if you're still on it; see [what to do before 2024 loses support](/blog/sketchup-end-of-support-2024-ends-jan-31-2027-what-to-do/).

## What this means for you

- **Copy Along fixes:** act now if you use Procedures; reopen and check old workarounds.
- **DWG and SubD import:** act now if you take consultant DWGs; re-import files that came in flat.
- **Dynamic Component scaling:** act now if you build DCs with length attributes; otherwise ignore.
- **LayOut table and style fixes:** act now if you run spreadsheet-linked tables or external styles.
- **Hidden Line Rendering:** ignore until it leaves Public Labs.
- **API changes:** extension developers should test for the new `ArgumentError`; everyone else can ignore it.
- **2027.0.1 security key update:** already included if you installed any later build.

## FAQ

### What is the latest version of SketchUp Desktop?

As of December 9, 2026, the newest release listed in the Help Center is SketchUp Desktop 2027.0.3, build 27.0.299, released December 2, 2026.

### Is SketchUp 2027.0.3 a free update?

Point releases are updates to the same 2027 version, so an active 2027-eligible subscription is all you need. I couldn't confirm any separate fee, and none is listed in the release notes.

### Does 2027.0.3 fix Copy Along flipping?

The notes say Copy Along objects no longer flip orientation along a path. Reopen affected files after updating and confirm the result.

### Do I have to install 2027.0.1 and 2027.0.2 first?

The release notes don't describe point releases as cumulative or sequential. Installing the newest build is the normal approach. Check the Help Center if you need the exact fix list for a given version.
