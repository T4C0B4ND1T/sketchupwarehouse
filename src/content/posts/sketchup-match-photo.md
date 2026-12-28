---
title: "SketchUp Match Photo: Model a Building from a Photograph"
description: "Learn how SketchUp Match Photo works: pick the right photo, align the vanishing point bars, set the origin and scale, then trace a model from the image."
pubDate: 2026-12-28
category: tutorials
tags:
  - match photo
  - photo modeling
  - camera
  - textures
  - beginners
aiAssisted: true
author: dana
beat: build-along
topicId: sketchup-match-photo
sources:
  - title: Matching a Photo to a Model (or a Model to a Photo) – SketchUp Help
    url: https://help.sketchup.com/en/sketchup/matching-photo-model-or-model-photo
  - title: Photo matching, What am I doing wrong? – SketchUp Forum
    url: https://forums.sketchup.com/t/photo-matching-what-am-i-doing-wrong/21518
cover:
  src: ./images/sketchup-match-photo.jpg
  alt: A photo frame leaning behind a small SketchUp building with red and green perspective lines running to the horizon and the building edges selected in blue
  kind: render
---

Most Match Photo attempts fail before the first click, because the photo was wrong from the start: a flat head-on shot, a cropped image, or a hallway with only one vanishing point. Pick the right photo, line up the colored bars carefully, and SketchUp will set its camera to match the picture so you can trace a model directly over it.

This guide walks through the whole process on a building photo, with the mistakes that cause most of the trouble.

## What Match Photo actually does

Match Photo adjusts SketchUp's camera so its perspective agrees with the perspective in your photo. Once they agree, the photo sits behind your model as a background, and anything you draw lines up with the picture. You can use it two ways, per the official [SketchUp Help page on matching a photo](https://help.sketchup.com/en/sketchup/matching-photo-model-or-model-photo):

- **Model from a photo:** trace edges in the image to build geometry.
- **Photo onto a model:** match the photo to an existing model, then project the photo onto it as a texture.

It is a perspective tool, not a measuring tool. The result is only as accurate as your alignment and your scale, so treat it as a fast way to get proportions and detail right.

## Choose the photo first

Spend more time here than anywhere else. The Help Center is specific about what works:

- The subject should be mostly right angles, with at least one right angle visible.
- Shoot from roughly a 45-degree angle at a corner, so two sides of the building show.
- Use a photo with two vanishing points. One vanishing point, or a long telephoto lens, makes alignment harder.
- Do not crop the photo. Cropping misaligns the vertical lines.
- Avoid warped images, including anything distorted in an image editor, and avoid stitched panoramas.
- Avoid foreground objects such as trees that hide the building.

If you want to model several sides, photograph each corner separately and match each photo on its own.

## Step by step: match the photo

The Help Center names the command "Camera > Match New Photo" in its steps and "Camera > Match Photo" in its intro, so check the exact wording in your version.

1. Open a new file and choose the Match Photo command from the **Camera** menu.
2. Pick your image and click **Open**. SketchUp switches to the Match Photo view and saves a scene tab for it. The words "Match Photo" appear in the upper left of the drawing window.
3. Drag the **axis origin**, where the red, green and blue axes meet, to a distinct corner in the photo, ideally where the building meets the ground. Everything you draw is measured from this point, so choose it deliberately.
4. Look for the two red and two green dashed bars. Each pair controls one vanishing point. Drag the square grips at the ends of each bar until the bar lies along a line in the photo that runs in that axis direction. Roof edges, window sills and door frames work well because they are straight and long.
5. Watch the yellow horizon line. It sets itself once the bars are aligned. If it sits at a believable height, you are close.
6. Check the solid axis bars. They should now follow the building's real edges. Nudge the grips until the red and green axis lines sit on top of the building's bottom edges.
7. Drag the blue axis bar to scale the model so that it matches the real size of the building. The photo itself has no scale, so you need one known dimension, such as a door height, to do this honestly.
8. If the Match Photo panel is showing, adjust the style, planes and spacing options to make the grid easier to read. Uncheck **Model** if an existing model gets in the way while you align the bars.

Work with long lines first. Short lines near the origin magnify tiny errors, while long lines across the whole width of the photo keep the alignment steady.

## Model over the photo

Once the match looks right, build the model.

1. Select the **Line** tool.
2. Click the axis origin, then trace an edge in the photo. Keep tracing until the edges close into a face.
3. Continue with the usual drawing tools, such as Push/Pull, to turn the traced faces into volume.
4. Orbit away when you want to inspect the result. The photo view disappears, and clicking the matched-photo scene tab brings the view back.

Because this is real geometry, treat it like any other modeling job. Put each traced part in a group or component as you go (see [groups vs components](/blog/sketchup-groups-vs-components/) for when to choose which) and keep the work tidy with [tags](/blog/sketchup-tags-layers/). A traced wall that is loose geometry will stick to everything near it.

## Put the photo onto the model

When the geometry is done, open the Match Photo panel and click **Project Textures From Photo**. SketchUp paints the photo onto your faces as a texture, which gives you a realistic surface without any hand-built materials. Click **Done** to leave the Match Photo view.

Remember that a projected photo only looks right from the matched view and nearby angles. Surfaces the camera could not see have nothing to show, so expect gaps on hidden sides unless you match a second photo.

### Where it goes wrong

**The bars will not agree with the photo.** This almost always means the photo has only one real vanishing point, or it was cropped or edited. The SketchUp Forum thread on [photo matching problems](https://forums.sketchup.com/t/photo-matching-what-am-i-doing-wrong/21518) involved a straight-on hallway shot, which has one vanishing point and is hard to match. Pick a corner view at about 45 degrees instead. If you can only get that hallway, model it from measurements and skip the photo.

**The model drifts away from the photo as you trace.** Your alignment was done with short lines or a poorly chosen origin. Return to the matched scene tab, move the bars to long straight edges, and re-check the origin on a clean corner.

**The size is wrong.** Match Photo does not know real units. Drag the blue axis bar until a known dimension, such as a door height, reads correctly. If you also have a floor plan, the process in [importing a floor plan and scaling it](/blog/sketchup-import-floor-plan-scale/) gives you a measured reference to compare against.

## Practice drill

Take a photo of a simple building, such as a shed or a garage, from about 45 degrees at one corner, with no cropping. Match it in under five minutes by placing the origin at the ground corner, aligning each bar to a long roof or wall edge, and scaling with a door height. Trace the two visible walls with the Line tool, pull them up with Push/Pull, and group the result. Then try projecting the photo as a texture and orbit around to see where it breaks down.

## FAQ

### Where is Match Photo in SketchUp?

It is in the **Camera** menu. The Help Center calls the command Match New Photo in its step-by-step section and Match Photo in its introduction, so the label may differ slightly between versions.

### What kind of photo works best for Match Photo?

A photo of a structure with mostly right angles, shot at roughly 45 degrees from a corner so that two vanishing points show. It should be uncropped, undistorted and free of foreground clutter.

### Why can't I align the vanishing point bars?

Usually the photo is at fault: it has a single vanishing point, a long telephoto lens, a crop or a stitched panorama. Try a different photo before spending more time on the bars.

### How do I delete a matched photo?

Right-click the matched photo's scene tab and choose **Delete**. You can also open the Scenes panel, select the scene and click **Remove Scene**.
