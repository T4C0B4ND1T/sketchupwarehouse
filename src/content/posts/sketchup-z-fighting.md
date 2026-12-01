---
title: How to Fix Z-Fighting and Flickering Faces in SketchUp
description: "Fix SketchUp z-fighting and flickering faces: find the overlapping groups, separate or merge them, and rule out camera clipping, FOV and far-from-origin models."
pubDate: 2026-12-01
category: tutorials
tags:
  - z-fighting
  - troubleshooting
  - camera
  - groups
  - geometry
aiAssisted: true
author: dana
beat: fix-it
topicId: sketchup-z-fighting
imageQuery: architect reviewing floor plans
sources:
  - title: Clipping and missing faces – SketchUp Help
    url: https://help.sketchup.com/en/sketchup/clipping-and-missing-faces
  - title: Screen 'Tearing' at Touching Parallel Planes in Sketchup Pro – SketchUp Community
    url: https://forums.sketchup.com/t/screen-tearing-at-touching-parallel-planes-in-sketchup-pro/134430
  - title: Why does sketchup do this? – SketchUp Community
    url: https://forums.sketchup.com/t/why-does-sketchup-do-this/214828
cover:
  src: ./images/sketchup-z-fighting.jpg
  alt: Architect reviewing floor plans indoors, wearing safety gear, focused on construction planning.
  credit: Thirdman
  creditUrl: https://www.pexels.com/photo/engineer-looking-on-a-floor-plan-8482555/
  pexelsId: 8482555
---

If two surfaces in your model shimmer, stripe or swap places as you orbit, you are probably asking SketchUp to draw two faces in exactly the same spot. That is z-fighting, and the fix is to give each surface its own space, or to make them one surface. A second, look-alike problem is camera clipping, where faces vanish or get sliced as you zoom. Your model isn't damaged in either case.

This guide helps you tell the two apart and fix each one.

## What z-fighting actually is

Z-fighting happens when two faces are coplanar or nearly coplanar and SketchUp tries to show both. According to the [SketchUp Help Center](https://help.sketchup.com/en/sketchup/clipping-and-missing-faces), ungrouped overlapping geometry simply cuts the surface, so it does not flicker. The flicker shows up when a face sits inside a group or component, or when two different groups share a plane. The group boundary stops the faces from merging, so they compete for display.

Community explanations add the why: with X-ray off, both faces are the same distance from the camera, so which one wins each pixel comes down to tiny numerical differences. That is also why the pattern changes as you orbit or zoom.

The typical scenes:

- A floor slab group and a rug or tile layer sitting on its top face.
- A wall group with a painted panel or window trim placed flush on it.
- Two copies of the same group stacked on top of each other (common after a bad paste or import).
- A sticker-like face, such as a logo or decal, drawn on a surface inside a different group.

## Step 1: Rule out camera clipping first

Clipping can look like flickering, so check it before you start moving geometry. The Help Center describes clipping as a fixed-distance cut-off that behaves like a section plane attached to your view, and objects that disappear or seem to shake when you zoom in.

Go through these in order:

1. **Check the field of view.** A very wide field of view is a known cause. The Help Center says the range is 1 to 120 degrees and that holding <kbd>Shift</kbd> while using the Zoom tool can change it unintentionally. Choose **Camera > Field of View** and type a sensible value in the Measurements box.
2. **Run Zoom Extents.** If you are in Parallel Projection, Zoom Extents resets the view. Newer SketchUp versions are designed to prevent clipping when you switch between Perspective and Parallel Projection.
3. **Look for stray geometry.** A model far from the origin (where the red, green and blue axes meet) clips more easily. Select everything, pick the **Move** tool, click a corner on the ground plane and type `[0,0,0]` in the Measurements box. Alternatively, use the **Axes** tool to move the origin to the model. Delete anything stray that sits far away.
4. **Handle very large models.** If clipping happens only when you zoom into small parts of a big model, turn on **Hide Rest of Model** from the **View** menu's **Component Edit** options while you work inside a component.
5. **Clean up DWG imports.** Turn on all tags in the Tags panel, choose **Edit > Unhide All**, enable **View > Hidden Geometry**, then Zoom Extents and delete far-off geometry. (The Help Center page uses the older "layers" wording for this panel; see our [tags and layers guide](/blog/sketchup-tags-layers/) if the names confuse you.)

If the surfaces still shimmer at a comfortable zoom and a normal field of view, you have real z-fighting. Keep going.

## Step 2: Find the two faces that overlap

You can't fix what you can't locate. Try this:

1. Turn on **X-ray** style. Both faces blend, which hides the flicker, but it confirms two surfaces are present.
2. Click the flickering area and note what gets highlighted. Double-click into groups until you reach the face.
3. Open the Outliner and hide one candidate at a time (right-click > Hide in the Outliner, or use the eye icon) to see which pair is fighting.

Knowing which two groups are involved tells you which of the fixes below fits.

## Step 3: Pick the right fix

### Give the surface thickness

If a zero-thickness face is sitting on a solid, make it a real object. Use **Push/Pull** to pull the face out to a real depth, for example a rug of a few millimeters or a tile layer. The Help Center lists this as a fix, and one community reply reports that a half-inch wall stopped a flicker for good. It also makes the model more honest: real parts have thickness.

### Move the faces apart

Move one face or group a small distance off the other. The Help Center notes that faces that stay nearly coplanar may still flicker at some zoom levels. A community reply makes the same point: a gap only helps if it is large relative to how far the camera is from the faces, and a tiny gap fails when you zoom out. Choose a gap that matches the real-world detail, such as the actual trim reveal, rather than a hairline.

### Delete the duplicate

Where two identical faces stack, delete one. This is the cleanest answer for duplicated groups and for coincident faces someone drew by accident. Forum regulars repeatedly list it as the first thing to try.

### Merge them by fixing the nesting

If the overlap exists only because a group boundary keeps two faces from merging, put the faces in the same context. You have two options:

- Explode the group or component, or re-nest the geometry so both faces live together.
- Without exploding, double-click into the group until you can select the piece, choose **Edit > Cut**, change the nesting level (double-click out, or use the Outliner to find the target), then choose **Edit > Paste In Place**.

Merging works best when you were never meant to keep the pieces separate. For the reasoning behind that choice, see [groups vs components](/blog/sketchup-groups-vs-components/).

### Cut a hole instead of covering one

For a window, door or inset panel that sits in a surface, cut the opening in the host instead of laying a face over it. A community answer suggests using a component with the cutting property so the instance cuts a hole in the face it is placed on.

## Where it goes wrong

**Faking the fix with opacity.** Some forum users report that setting material opacity to 99% stops the flicker. They also report the object then looks transparent or hollow. Treat it as a last resort rather than a repair.

**Using a tiny gap and calling it done.** The flicker comes back the moment you zoom out. Fix: either add real thickness or use a gap that reflects a real dimension.

**Blaming the graphics card too early.** Forum threads mention drivers, but the same threads show that overlapping geometry is the usual cause, and DaveR notes this is a thing with OpenGL and other rendering applications generally. Check geometry and camera first. If the model looks fine on another computer, update your graphics driver and check [SketchUp's system requirements](/blog/sketchup-system-requirements/).

## Practice drill

Spend five minutes on this:

1. Draw a 10 ft by 10 ft rectangle and make it a group. Name it "Slab".
2. Draw a 4 ft by 4 ft rectangle on top of it and make that a separate group named "Rug". Orbit and zoom out to see the flicker.
3. Open "Rug" and Push/Pull its face up by 1/2 in. Orbit again.
4. Undo that step. Now move "Rug" up by 1/2 in with the Move tool and compare how it behaves when you zoom out.
5. Check the field of view under **Camera > Field of View**, change it to a wide value, and see how the view distorts. Set it back.

You will see the difference between a face that has a real place in the model and one that only hopes to win a pixel contest.

## FAQ

### Why do my SketchUp faces flicker when I zoom out?

Two faces are probably coplanar or nearly so, and SketchUp can't decide which to draw. The effect worsens with distance, so a tiny gap that looks fine up close can flicker from far away.

### Is z-fighting the same as camera clipping?

No. Z-fighting comes from overlapping faces. Camera clipping is a view problem that cuts geometry at a fixed distance and is fixed through field of view, Zoom Extents or by moving the model close to the origin.

### Why doesn't ungrouped geometry z-fight?

Ungrouped faces that overlap cut each other and merge into one surface. Groups and components keep their geometry separate, which is what lets two faces end up in the same place.

### Can I fix z-fighting by changing style or turning on X-ray?

X-ray only hides the symptom because it blends both faces. The cure is to separate, thicken, delete or merge the overlapping geometry.
