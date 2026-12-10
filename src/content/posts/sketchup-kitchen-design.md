---
title: "How to Model a Kitchen in SketchUp: Cabinets, Components, Appliances"
description: "A step-by-step SketchUp kitchen design tutorial: build one base cabinet as a component, copy it into a run, add dynamic components and 3D Warehouse appliances."
pubDate: 2026-12-10
category: tutorials
tags:
  - kitchen
  - components
  - dynamic components
  - 3d warehouse
  - interior design
aiAssisted: true
author: dana
beat: build-along
topicId: sketchup-kitchen-design
imageQuery: modern kitchen interior cabinets
sources:
  - title: Pushing and Pulling Shapes into 3D – SketchUp Help
    url: https://help.sketchup.com/en/sketchup/pushing-and-pulling-shapes-3d
  - title: Creating a Basic Component – SketchUp Help
    url: https://help.sketchup.com/en/sketchup/creating-basic-component
  - title: Adding Attributes – SketchUp Help
    url: https://help.sketchup.com/en/sketchup/adding-attributes
  - title: Dynamic Component Predefined Attributes – SketchUp Help
    url: https://help.sketchup.com/en/sketchup/dynamic-component-predefined-attributes
  - title: Interacting with Dynamic Components – SketchUp Help
    url: https://help.sketchup.com/en/sketchup/interacting-dynamic-components
cover:
  src: ./images/sketchup-kitchen-design.jpg
  alt: Stylish empty kitchen with wooden cabinets and large windows.
  credit: Max Vakhtbovych
  creditUrl: https://www.pexels.com/photo/brown-and-white-counter-in-the-kitchen-8146322/
  pexelsId: 8146322
---

Most people model a kitchen by drawing the whole room as one pile of loose edges and faces, then fight it every time a client moves a cabinet. The fix is to build one cabinet properly, make it a component, and let copies do the work. This tutorial walks through that approach, then adds dynamic components and appliances from 3D Warehouse.

## Plan before you draw

A kitchen is a repetition problem. Most of the room is a handful of cabinet types repeated along walls, so every minute spent on the first cabinet pays off many times.

Before you start, have these ready:

- Room dimensions, including window and door positions. If you only have a plan image or PDF, [scale it first](/blog/sketchup-import-floor-plan-scale/) so everything you build is true size.
- A list of cabinet widths. Use the dimensions you actually plan to order or build, not guesses.
- A decision on units. Choose them in the model's units settings before drawing, so typed values mean what you expect.

## Step 1: Build the room shell

Draw the floor outline with the Rectangle or Line tool, then pull it up into walls. The Push/Pull tool (<kbd>P</kbd>) extrudes a face: click the face, move the cursor, then click again or type an exact distance in the Measurements box and press <kbd>Enter</kbd>. Typing is better than eyeballing because wall height then matches your plan exactly.

Make the walls a group and name it "Room shell". Grouping early keeps the walls from sticking to the cabinets you add later. If you are unsure which to use, read [groups vs components](/blog/sketchup-groups-vs-components/).

## Step 2: Model one base cabinet

Work off to the side of the room, in open space, so nothing sticks to your geometry.

1. Draw a rectangle for the cabinet footprint, using your chosen width and depth.
2. Press <kbd>P</kbd>, click the face, and push it up to the cabinet height. Type the value rather than clicking.
3. Add detail on the front: draw a rectangle for a door panel, then push it inward a small amount for a reveal. The Help Center notes that Push/Pull pushed partway removes only part of the volume, which is what you want for a recessed panel.
4. Add a toe kick by drawing a rectangle at the bottom front and pushing it back.
5. Leave handles and hardware for later. They can be separate components so you can swap them.

Keep the cabinet simple. A kitchen with twenty cabinets multiplies every unnecessary edge by twenty, which is one of the usual causes of a [slow model](/blog/sketchup-slow-model-file-size/).

## Step 3: Make it a component

Select the cabinet geometry, then choose **Edit > Make Component** (or right-click and choose **Make Component**). According to the Help Center, the dialog gives you these fields:

- **Definition:** Give it a specific name such as "Base 600 – 1 door". You will find it in the Outliner by this name.
- **Description:** A short note about the unit.
- **Glue To:** Choices are Any, Horizontal, Vertical or Sloped. For a floor cabinet, Horizontal is the sensible choice so it sits on the floor. Wall cabinets can use Vertical.
- **Set Component Axes:** Sets the insertion origin. Place the origin at a back corner so cabinets line up against the wall predictably.
- **Replace Selection with Component:** Checked by default, which converts your geometry.

Click **Create**. Now every copy shares one definition: edit one, and all instances update. For a deeper walkthrough of axes and glue, see [how to make a component](/blog/how-to-make-your-own-components-in-sketchup-axes-glue-and-cut-openings/).

### Where it goes wrong

- **Cabinets will not move or pull apart cleanly.** Geometry is stuck to neighboring edges. Make sure the cabinet is a component or group before you move it, and build it away from the walls.
- **Push/Pull does nothing inside a component.** The Help Center says to double-click the group or component to open it for editing first, then select the face.
- **Copies change when you did not intend it.** That is how components behave: editing one instance edits them all. To make a one-off variant, right-click the instance and choose **Make Unique**.

## Step 4: Build the run

1. Select the cabinet and press <kbd>M</kbd> for the Move tool.
2. Tap the Copy modifier (<kbd>Ctrl</kbd> on Windows, <kbd>Option</kbd> on Mac), click a corner, and move along the wall.
3. Type the distance, such as the cabinet width, and press <kbd>Enter</kbd>.
4. Typing a multiplier such as <kbd>4x</kbd> right after the first copy repeats it, so a row of cabinets is a few keystrokes.

For different widths, make a second component rather than scaling the first. Scaling distorts doors and reveals, and each width then has a clean definition.

Add a countertop as its own group on a dedicated tag. If your tags are not set up yet, [organize them first](/blog/sketchup-tags-layers/): cabinets, counters, appliances and walls on separate tags make it easy to hide layers while you work.

## Step 5: Add dynamic components

Dynamic components store behavior in the component, so a cabinet can resize or change material from a dialog. Per the Help Center, dynamic component attributes are a Pro-only feature, so check your SketchUp plan first.

To make a cabinet dynamic:

1. Select the component.
2. Open **Window > Component Attributes** (or use the Component Attributes tool on the Dynamic Components toolbar).
3. Click the plus icon to add an attribute and pick from the predefined list, or choose a custom name. Custom names must start with a letter and have no spaces.
4. Use predefined attributes such as **LenX, LenY, LenZ** (length along each axis), **Material** (the material to apply), **Hidden** (1 hides, 0 shows), and **Name**, **Summary** and **Description**, which show in Component Options.

Then people use it via **Window > Component Options**, or the **Interact** tool (**Tools > Interact**) to click an interactive component.

Be careful with axes: the Help Center warns that a vertical glue plane or vertical cutting face swaps the Y and Z axes, which affects LenY and LenZ in formulas. If a dynamic cabinet stretches the wrong direction, check this first.

A practical use: a drawer or door component with a Hidden attribute, so you can show or hide hardware options. Keep it modest. Dynamic components are powerful, but a simple kitchen runs fine on ordinary components.

## Step 6: Bring in appliances from 3D Warehouse

Appliances are tedious to model and ideal to download. Open **File > 3D Warehouse > Get Models** (or use the 3D Warehouse site), search for the item, such as "dishwasher" or "range 30 in", and load it.

Before you place it:

1. Check the size against the real product spec. Warehouse models are often wrong in scale.
2. Open the Statistics or Outliner to see how heavy it is. Detailed models with high polygon counts slow everything.
3. Purge unused materials and layers that came with it.
4. Rename the component and put it on your appliances tag.

The full cleanup routine is in [the 3D Warehouse download and cleanup guide](/blog/3d-warehouse-sketchup-download/).

Size gaps matter. Leave the appliance opening the width the manufacturer specifies and model cabinets around it, not the other way around.

## Step 7: Finishing touches

- Add the sink as a component cutting through the countertop. Components with **Cut Opening** enabled can cut a hole in the face they are glued to.
- Insert windows and doors as components, since they cut openings in walls.
- Apply materials to groups and components, not raw faces, so changing a cabinet finish takes a few clicks.
- Save a scene for each view: plan, elevations and a perspective.

## Practice drill

Spend five minutes on this. Model a single 600 mm (or 24 in) base cabinet away from any walls. Make it a component named "Base 600", with Glue To set to Horizontal and the axis origin at the back-left corner. Copy it three times in a row using the Move tool with typed distances. Then open one copy, add a drawer line, and confirm all four update.

## FAQ

### Do I need SketchUp Pro to model a kitchen?
No. Everything except dynamic components is standard modeling. The Help Center states that dynamic component attributes are a Pro-only feature.

### What size should I model kitchen cabinets?
Use the sizes you plan to order or build. Standard sizes vary by country and manufacturer, so take them from the cabinet supplier's spec sheet.

### Should kitchen cabinets be groups or components?
Components, for anything repeated, since an edit updates every copy. Use groups for unique items such as the room shell or one custom countertop.

### Can I render my SketchUp kitchen?
Yes. Several renderers work with SketchUp, which we compare in [best rendering software for SketchUp](/blog/best-rendering-software-for-sketchup/). Clean tags and materials make the transfer easier.
