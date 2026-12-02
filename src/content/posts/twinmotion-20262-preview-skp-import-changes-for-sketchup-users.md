---
title: "Twinmotion 2026.2 Preview: SKP Import Changes for SketchUp Users"
description: "Twinmotion 2026.2 Preview makes Interchange the only importer: SKP stays, but 3DS, DAE, DXF, STL and C4D are gone. What SketchUp users should check first."
pubDate: 2026-12-02
category: news
tags:
  - twinmotion
  - sketchup
  - import
  - interoperability
  - rendering
aiAssisted: true
author: rosa
beat: tuesday-brief
imageQuery: architect reviewing 3D building visualization
sources:
  - title: Twinmotion 2026.2 Preview Release Notes (Epic Games)
    url: https://dev.epicgames.com/documentation/twinmotion/twinmotion-2026-2-preview-release-notes
  - title: Release Notes for Twinmotion 2026.2 Builds (Epic Games)
    url: https://dev.epicgames.com/documentation/twinmotion/release-notes-for-twinmotion-2026-2-builds
  - title: SketchUp Desktop 2027.0 Release Notes (SketchUp Help Center)
    url: https://help.sketchup.com/en/release-notes/sketchup-desktop-20270
  - title: Datasmith Exporter Plugin Release Notes (Epic Games)
    url: https://dev.epicgames.com/documentation/en-us/unreal-engine/datasmith-exporter-plugin-release-notes-for-unreal-engine
cover:
  src: ./images/twinmotion-20262-preview-skp-import-changes-for-sketchup-users.jpg
  alt: Three architects in office reviewing blueprints, showcasing teamwork and professional attire.
  credit: Gustavo Fring
  creditUrl: https://www.pexels.com/photo/men-reviewing-architectonic-plans-together-6285157/
  pexelsId: 6285157
---

If you send SketchUp models to Twinmotion, the 2026.2 Preview changes how files come in. Interchange is now the only import pipeline, SKP is one of its four supported formats, and five older formats (3DS, C4D, DAE, DXF, STL) are removed. Your .skp workflow survives, but anything you did through the legacy importer needs a second look before you upgrade a live project.

One caveat first: Epic's documentation currently lists 2026.2 as a **Preview** build, and the page gives no release date. I'm treating this as a heads-up on what is coming, not a final release. Details can change before the stable build.

## What changed in the importer

According to Epic's [2026.2 Preview release notes](https://dev.epicgames.com/documentation/twinmotion/twinmotion-2026-2-preview-release-notes):

- Interchange is the only import pipeline. It supports FBX, OBJ, glTF/GLB and SKP.
- The legacy importer, and the Preferences option that switched to it, are removed.
- 3DS, C4D, DAE, DXF and STL are no longer supported.
- Interchange adds reset transform, reset material and reimport of deleted objects for all supported formats.
- Assets imported with the legacy importer cannot be reimported, and they cannot be converted to Interchange. You have to import them again.

The Preview also lists about 60 fixes. For SketchUp users, the notes call out fixes for incorrect transforms, lost instances, two-sided geometry defaults, glass materials and UV mapping after reimport.

## Who this matters to

**Direct .skp import users.** You stay on a supported path, and the fixes above target problems people hit with SketchUp files. Expect a better reimport experience, but test it.

**Anyone moving SketchUp geometry through DAE or DXF.** SketchUp can export COLLADA (DAE) and DWG/DXF, and some people use those to pass geometry to other tools. If Twinmotion was the destination, those routes are closed in 2026.2. Switch to SKP, or to FBX, OBJ or glTF if you need to leave the SketchUp file format behind. SketchUp 2027's release notes list FBX and COLLADA fixes and USD changes in its interoperability section, but check what your own version can export before you build a pipeline around it.

**People who keep old Twinmotion projects alive.** Epic says projects saved in 2026.2 Preview won't open in earlier versions, and older projects may load more slowly in the Preview. That is a one-way door.

**Direct Link users.** The Direct Link plugin is a separate route from file import. The notes list a known bug: materials may be assigned incorrectly after SketchUp Direct Link syncs. Epic's Datasmith Exporter notes cover the plugin builds, but I could not confirm from official pages which SketchUp versions the current plugin supports. Check the plugin page for your SketchUp version before you plan a deadline around live sync.

## Known issues to plan around

The Preview's own known-issues list includes these items that touch SketchUp work:

- Materials may be assigned incorrectly after SketchUp Direct Link syncs.
- SKP instances don't update new materials applied in Twinmotion after a reimport.
- The Preview also lists general risks, such as two simultaneous Twinmotion instances possibly crashing on macOS.

The second item matters if you dress a scene in Twinmotion and keep revising the SketchUp model. After a reimport, the material you changed in Twinmotion may not carry through on instances. Budget time to re-check materials after each model revision, or lock the geometry before you start texturing.

## How to prepare, step by step

Take one real deliverable: a house exterior you need to render for a client review. Here is a safe way to test the change without risking it.

1. **Don't upgrade the project machine yet.** Install the Preview only on a separate test setup if you can. Saved projects won't open in earlier versions.
2. **Copy the project.** Work on a duplicate of the Twinmotion project and the .skp, not the originals.
3. **Clean the SketchUp file first.** Purge unused materials and components, and keep repeated items as components so instances stay instances. See [groups vs components](/blog/sketchup-groups-vs-components/) if your model mixes them.
4. **Reimport the model with Interchange.** Check transforms, instance counts, glass and two-sided faces.
5. **Revise and reimport once.** Move a wall in SketchUp, save, reimport, and see whether your Twinmotion materials survive.
6. **Write down the result.** Keep a one-page note of what broke, so you can repeat the test on the stable release.

If you are still choosing a renderer, the [Lumion vs Twinmotion](/blog/lumion-vs-twinmotion-for-sketchup-models/) comparison covers the broader trade-offs, and the [SketchUp 2027 file exchange](/blog/sketchup-2027-file-exchange-dwg-ifc-usd-and-crs-changes/) article explains what SketchUp itself now exports.

### Worth it?

- **Time cost:** An hour or two for a test project is reasonable. Re-checking materials after each revision is the ongoing cost.
- **Money:** Nothing for the Preview itself, per Epic's description of it as available through the Epic Games launcher.
- **Skip it if:** You have a client deadline in the next few weeks. Wait for the stable build.

## What this means for you

- **SKP import changes:** Act when the stable build ships. Test one copied project, then decide.
- **Removed 3DS, C4D, DAE, DXF, STL:** Act now if you rely on them. Move those handoffs to SKP, FBX, OBJ or glTF.
- **Legacy-imported assets can't be reimported:** Plan a re-import of long-running projects before you upgrade them.
- **Direct Link material bug:** Ignore it unless you use live sync. If you do, check materials after every sync.
- **Projects won't open in older versions:** Act now. Keep a backup copy of anything you open in the Preview.

## FAQ

### Does Twinmotion 2026.2 still import SketchUp files?

Yes. Epic's Preview notes list SKP among the formats Interchange supports, alongside FBX, OBJ and glTF/GLB.

### Is Twinmotion 2026.2 a final release?

The documentation I found describes it as a Preview. It gives no release date, so check Epic's release notes page for the stable version.

### Can I still bring DXF or DAE files into Twinmotion?

Not in 2026.2. The Preview removes 3DS, C4D, DAE, DXF and STL. Export from SketchUp as SKP, or use FBX, OBJ or glTF where your tools allow it.

### Will my old Twinmotion project open in 2026.2?

Older projects open in the Preview, though they may load more slowly. Projects you save in the Preview won't open in earlier versions, so keep a backup.
