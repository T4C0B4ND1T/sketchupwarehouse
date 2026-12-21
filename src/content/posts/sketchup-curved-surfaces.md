---
title: "How to Create Curved Surfaces in SketchUp: 5 Methods That Work"
description: Learn how to create curved surfaces in SketchUp with arcs, Push/Pull, Follow Me, Sandbox Smoove and curve extensions, plus fixes for faceted, blocky results.
pubDate: 2026-12-21
category: tutorials
tags:
  - curves
  - arcs
  - follow me
  - sandbox
  - modeling
aiAssisted: true
author: dana
beat: fundamentals
topicId: sketchup-curved-surfaces
sources:
  - title: Drawing Arcs (SketchUp Help Center)
    url: https://help.sketchup.com/en/sketchup/drawing-arcs
  - title: Sculpting and Fine-Tuning Terrain (SketchUp Help Center)
    url: https://help.sketchup.com/en/sketchup/sculpting-and-fine-tuning-terrain
  - title: Extruding with Follow Me (SketchUp Help Center)
    url: https://help.sketchup.com/en/sketchup/extruding-follow-me
  - title: Softening, Smoothing, and Hiding Geometry (SketchUp Help Center)
    url: https://help.sketchup.com/en/sketchup/softening-smoothing-and-hiding-geometry
  - title: Bezier Splines and Other Non-Circular Curves in SketchUp (Fine Woodworking)
    url: https://finewoodworking.com/2019/12/18/bezier-splines-and-other-non-circular-curves-in-sketchup
cover:
  src: ./images/sketchup-curved-surfaces.jpg
  alt: A SketchUp vase turned from stacked cones and cylinders beside a dome and a semicircular arc of dashed guide line
  kind: render
---

If your curves look like stacks of flat strips, you are probably drawing them with too few segments, or leaving every facet edge visible. SketchUp has no true curved surfaces: a "curve" is a series of short straight edges, and a "curved surface" is a set of flat faces that you make look smooth. Once you accept that, the fix is a short list of habits.

Here are five ways to build curved surfaces, from the everyday Arc tool to Sandbox terrain and extensions, plus the smoothing step that makes them read as round.

## How SketchUp actually makes curves

Every arc, circle and curve is made of segments. Arcs have 12 segments by default, according to the [SketchUp Help Center](https://help.sketchup.com/en/sketchup/drawing-arcs). More segments look smoother but can slow the model down. Fewer render quickly but look blocky.

So the real question is never "how do I make it curved?" It is "how many segments does this curve need, and what do I do with the edges?" A bench leg can be coarse. A hero column in the middle of a lobby deserves more.

## Method 1: Arcs and Pie for flat curves

Use the arc tools when you need a curved outline you will push, pull or extrude later. Draw on a face or on the ground so the profile sits where you want it.

### Arc and Pie

Arc draws an open arc. Pie draws a closed, pie-shaped face, which is handy when you want to push/pull a curved corner straight away.

1. Select the tool. A protractor appears to show the drawing plane.
2. Click to set the center point and plane.
3. Move to the start point and click.
4. Move to the end point and click, or type an angle and press <kbd>Enter</kbd>.

### 2 Point Arc and 3 Point Arc

The 2 Point Arc fits between two known points. Click the start, click the end (or type a chord length), then move perpendicular to the chord to set the bulge. You can type a bulge value, an R radius or an S segment count into the Measurements box right after drawing.

The 3 Point Arc takes a start point, a second point that sets the pivot, then a click to shape the arc. The arrow keys lock the arc to a plane when SketchUp guesses the wrong one.

### Set the segment count

Segment count is the single most useful habit for curves. Right after drawing, type a number followed by <kbd>S</kbd> and press <kbd>Enter</kbd>. Typing "24s" gives 24 segments. Typing a number followed by <kbd>C</kbd> sets segments as if the arc were part of a full circle with that many sides. You can also press <kbd>Ctrl</kbd> (Windows) or <kbd>Option</kbd> (Mac) with <kbd>+</kbd> or <kbd>-</kbd> to raise or lower the count.

If you have already moved on, right-click the arc, choose Entity Info and enter a new segment value.

## Method 2: Push/Pull a curved profile

Once an arc closes a face, Push/Pull turns it into a curved wall, an arched opening or a rounded counter edge. The curved side becomes a row of narrow, flat faces, one per segment.

Group the result before you move on. Curved faces share edges with everything around them, and grouping stops a stray click from stretching your arch. If you are unsure when to use a group, read [groups vs components](/blog/sketchup-groups-vs-components/).

## Method 3: Follow Me for revolved and swept curves

Follow Me is the native way to make domes, columns, bowls and vases. You draw a profile and a path, and the tool sweeps one along the other.

For a lathe shape, the Help Center steps are:

1. Draw a circle with the Circle tool.
2. Draw a half-profile of the object as a closed face, with all segments connected, and align it with the circle's center.
3. Select the circle, activate Follow Me and click the profile face.

For a sweep, such as a curved handrail, select the path edges first with the Select tool (hold <kbd>Shift</kbd> to add more), activate Follow Me, then click the profile. The profile must be perpendicular to the path, and if you use groups, the path and profile must be in the same group.

For more profiles and common pitfalls, see our [Follow Me tool guide](/blog/sketchup-follow-me-tool/). Note that basic Follow Me creates ordinary edges and faces, so changing the shape later usually means redoing the operation. SketchUp's procedural Follow Me creates a component you can edit by changing the profile or path.

## Method 4: Sandbox tools for organic surfaces

When the surface is not a clean arc or revolution, such as a hillside, a pillow or a rolling lawn, use the Sandbox tools. They work on a triangulated mesh (a TIN).

To reshape it with Smoove:

1. Select the area of the mesh you want to change. The vertices in the selection highlight.
2. Activate Smoove.
3. Optionally type a radius into the Measurements box.
4. Move the mouse to raise or lower the area, or type an exact value. Positive values raise it and negative values create depressions.

Add Detail adds a vertex where you click an edge or face, and holding <kbd>Shift</kbd> moves it horizontally. Flip Edge changes the diagonal across two triangles, which fixes odd creases. Hidden geometry must be visible for Flip Edge to work. All three are described on the Help Center's [terrain sculpting page](https://help.sketchup.com/en/sketchup/sculpting-and-fine-tuning-terrain).

If Smoove will not respond on a From Scratch mesh, open the group for editing first and deselect everything before you activate the tool. For a full site workflow, see [SketchUp Sandbox terrain](/blog/sketchup-sandbox-terrain/).

## Method 5: Curve extensions

The native arcs cover circular curves. For spline-shaped curves, such as a free-form bench edge or a lofted fascia, an extension is worth it. This is one of the few cases where I would reach for one.

- **Bezier and spline tools.** The Fredo6 BezierSpline set offers several curve types. Catmull, Cubic Bezier and FSpline curves pass through their control points. B-Spline curves shape themselves around control points instead. Fine Woodworking's [overview of Bezier splines in SketchUp](https://finewoodworking.com/2019/12/18/bezier-splines-and-other-non-circular-curves-in-sketchup) is a clear starting point. Check the current listing for your SketchUp version, since compatibility changes.
- **Bezier Curve Tool.** A simpler Bezier tool is available in the Extension Warehouse if you only need a basic curve.

Install from a trusted source, and see [where to download SketchUp plugins](/blog/where-to-find-sketchup-plugins-extension-warehouse-vs-sketchucation-and-others/) if you are unsure which to use.

## Smooth the result

Smoothing does not change geometry. It hides the facet edges and shades the faces so they look continuous.

1. Select the curved faces and edges.
2. Open Soften Edges: on Windows, Window > Default Tray > Soften Edges. On Mac, Window > Soften Edges. You can also right-click the selection and choose Soften/Smooth Edges.
3. Raise the Angle slider until the facets blend. A higher angle softens more edges.
4. Leave Smooth normals checked, which is the default, for the shading effect.

Leave Soften coplanar off unless you intend to remove edges between coplanar surfaces, since it effectively deletes those edges.

Which method fits which job?

| Method | Best for | Result |
|---|---|---|
| Arc / Pie + Push/Pull | Arches, curved walls, rounded corners | Extruded flat-faceted curve |
| Follow Me | Domes, columns, bowls, curved rails | Revolved or swept surface |
| Sandbox (Smoove) | Hills, pillows, lawns | Triangulated organic mesh |
| Bezier extensions | Free-form spline outlines | Smooth custom edge curve |

### Where it goes wrong

- **The curve looks blocky.** The segment count is too low. Select the arc, open Entity Info and raise the segments, or redraw with a value like "24s".
- **Follow Me does nothing or makes a mess.** The profile and path are in different groups, or the profile is not perpendicular to the path. Put them in the same group and redraw the profile square to the path.
- **Smoothing leaves some sharp edges.** The Angle slider is too low for those edges. Select them again and raise the angle. If faces show the blue-grey back color afterward, see [fixing reversed faces](/blog/sketchup-reversed-faces/).

## Practice drill

Spend five minutes on a vase. Draw a circle, then a half-profile with a 2 Point Arc for the belly, set to "24s". Select the circle, run Follow Me on the profile, group the result and smooth it with the Soften Edges panel. Then undo, redraw with "8s", and compare the two. You will see right away how much segment count matters.

## FAQ

### Can SketchUp make true curved surfaces?

No. SketchUp builds curves from straight edges and flat faces. Smoothing makes them look curved. For true NURBS surfaces you would use something like Rhino, covered in [SketchUp vs Rhino](/blog/sketchup-vs-rhino-which-should-designers-learn/).

### How do I make a curve smoother in SketchUp?

Increase the segment count (type a number plus <kbd>S</kbd> after drawing, or edit it in Entity Info), then use the Soften Edges panel to hide the facet edges.

### Why won't Follow Me work on my curve?

Usually the profile and path are in different groups, or the profile is not perpendicular to the path. Place them in the same group, then try again.

### Do I need an extension for curves?

Not for arcs, domes or lathe shapes. Extensions help most for spline-style curves that the native arc tools cannot draw.
