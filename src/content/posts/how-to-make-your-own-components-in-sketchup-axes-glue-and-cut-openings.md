---
title: "How to Make a Component in SketchUp: Axes, Glue and Cut Opening"
description: "Learn how to make a component in SketchUp: every Create Component option explained, plus setting axes, Glue To, Cut Opening for doors and windows, and swapping."
pubDate: 2026-12-07
category: tutorials
tags:
  - components
  - tutorials
  - axes
  - doors
  - windows
  - fundamentals
aiAssisted: true
author: dana
beat: fundamentals
topicId: how-to-make-your-own-components-in-sketchup-axes-glue-and-cut-openings
imageQuery: architect reviewing floor plans
sources:
  - title: Creating a Basic Component – SketchUp Help
    url: https://help.sketchup.com/en/sketchup/creating-basic-component
  - title: Component Axes – SketchUp Help
    url: https://help.sketchup.com/en/sketchup/component-axes
  - title: Editing a Component – SketchUp Help
    url: https://prod-aws-help.sketchup.com/sketchup/editing-component
cover:
  src: ./images/how-to-make-your-own-components-in-sketchup-axes-glue-and-cut-openings.jpg
  alt: Two architects in hard hats and masks review blueprints during a building project.
  credit: Thirdman
  creditUrl: https://www.pexels.com/photo/a-man-and-a-woman-in-hard-hats-looking-at-a-floor-plan-on-a-wall-8482821/
  pexelsId: 8482821
---

If you make a component by selecting some geometry and clicking Create without reading the dialog, you will get a component that works but behaves badly. It will land on the wrong corner when you place it, it won't stick to walls, and a window won't cut its own hole. The fix is a few seconds of attention in the Create Component dialog.

This guide walks through each option, then shows how to set axes, use Glue To and Cut Opening, and swap a component later without redrawing anything.

## Before you make the component

Components are worth making for anything you use more than once, and for anything you may want to change everywhere at once. Editing a component's definition updates every instance in the model. If you are unsure whether you need a component or a group, read [groups vs components](/blog/sketchup-groups-vs-components/) first.

Two habits help here. Model the object cleanly, with no stray edges, before you wrap it. And give it a name you will recognize in the Outliner later, such as "Door_Interior_30x80", not "Component#14".

## Make a component: the basic steps

1. Select all the geometry that belongs to the object.
2. Choose **Edit > Make Component**, or context-click (right-click) the selection and choose **Make Component**. The Create Component dialog opens.
3. Type a **Definition** name.
4. Set any options you need (explained below).
5. Leave **Replace Selection with Component** checked, then click **Create**.

The SketchUp Help Center does not list a default keyboard shortcut for Make Component. If you make components often, assign your own; our [SketchUp keyboard shortcuts](/blog/sketchup-keyboard-shortcuts/) guide shows how.

## The Create Component dialog, option by option

| Option | What it does | When to use it |
|---|---|---|
| Definition | The component's name | Always. Make it specific enough to find in the Outliner |
| Description | A short note about the component | Shared models and libraries |
| Glue To | Sets a gluing plane: Any, Horizontal, Vertical or Sloped | Furniture on floors, windows in walls, solar panels on roofs |
| Set Component Axes | Lets you place the origin | When the default origin is in an awkward place |
| Cut Opening | Cuts a hole in the face the component is placed on | Doors, windows, vents, skylights |
| Always Face Camera | Makes the component a 2D form that always faces the viewer | Flat cut-out people or plants |
| Shadows Face Sun | Shadows behave as if the component always faces the sun | Components with short bases, such as trees |
| Replace Selection with Component | Turns your selection into the component | On by default |

If you uncheck **Replace Selection with Component**, your geometry stays as it is. SketchUp still creates the definition and adds it to your In Model list, which is useful when you want to build a library without touching the model.

### Advanced attributes

The dialog also has optional advanced attributes: **Price**, **Size**, **URL** and **Type**. Price is a plain number, and SketchUp does not apply a currency to it. Size is a note such as "30x80" for a door. Type is a dropdown for IFC classification. These attributes can flow into LayOut through a CSV report, which makes them useful for schedules.

## Set the axes so it places correctly

Every component has its own origin, and its position, size and movement are measured from it. Where the axes sit decides which point of the component hangs on your cursor when you place it.

1. In the Create Component dialog, click **Set Component Axes**. The cursor becomes an Axes-style tool.
2. Click where you want the origin. For a door, the bottom corner on the hinge side or the middle of the threshold both work well.
3. Set the red and green directions with the next clicks, as you would when adjusting the drawing axes.
4. Finish, and the dialog becomes active again.

Choose the origin with placement in mind. A window with its origin at the center of its sill is easier to align to a wall centerline than one with its origin floating somewhere inside.

If the component already exists, context-click it and choose **Change Axes**. The Axes cursor activates for that component, and you can reposition the origin.

## Glue To: make it stick to the right surface

Glue To sets the gluing plane. It limits the component to surfaces of a matching orientation: **Any**, **Horizontal**, **Vertical** or **Sloped**. Pick the one that matches reality. A chair is Horizontal, a window is Vertical, and a roof vent is Sloped.

The gluing plane is based on the component's axes, so set the axes first. The Help Center notes that for components glued to vertical surfaces, the blue (Z) and green (Y) axes trade roles in the Component Attributes dialog. This matters if you ever constrain a window's height with dynamic component attributes, since you would constrain `LenY`, not `LenZ`.

## Cut Opening: doors and windows that cut their own holes

Cut Opening is only available once you have chosen a gluing plane. When it is on, the component cuts an opening in the face it is placed on.

1. Model the door or window. The part of its geometry that sits flat against the wall should include a closed outline: a loop of connected edges on one plane that defines the hole.
2. Select it and open **Make Component**.
3. Set **Glue To** to **Vertical**.
4. Check **Cut Opening**.
5. Click **Set Component Axes** and place the origin so the red/green plane lies flat against the wall surface. The Help Center says this plane defines the cutting plane, so on a vertical face the axes must be repositioned to make one.
6. Click **Create**.
7. Place the component on a wall face. The hole should appear when it lands.

### Where it goes wrong

- **The hole doesn't cut.** The cutting plane is wrong, usually because the red/green plane isn't flat against the wall. Use **Change Axes** to reorient it, and check the component has a closed loop of edges on that plane.
- **It won't stick to the wall.** Glue To is set to Horizontal or the axes are rotated. Change Glue To to Vertical or Any, then check the axes.
- **It lands on the wrong corner.** The origin is in the wrong place. Use **Change Axes** and move it to a point you want to snap to.

## Edit, replace and reload

Open a component for editing and change the geometry, and every instance in the model updates. If one instance needs to differ, context-click it and choose **Make Unique**. After that it stops reflecting changes made to its sibling instances, and SketchUp adds a number such as #1 to the definition name.

To swap one component for another, select the instances you want to change. In the Components panel, find the replacement, context-click it and choose **Replace Selected**.

In the In Model list, the Components panel context menu also offers **Reload** and **Save As**. Reload, as described by community users, replaces the instances with a new file you choose, and Save As writes the definition out as a .skp file for reuse. I could not confirm exact behavior in the official Help Center, so check how it behaves in your version on a copy of the model.

For turning the components you save into a tidy library, see our guide to [downloading and cleaning up 3D Warehouse models](/blog/3d-warehouse-sketchup-download/).

## Practice drill

Spend five minutes on this:

1. Draw a 36 in wide by 80 in tall rectangle and push/pull it 1.75 in to make a door slab.
2. Make a component named "Door_Test", set **Glue To** to **Vertical** and check **Cut Opening**.
3. Use **Set Component Axes** to put the origin at the bottom corner, with the red/green plane against the wall side.
4. Draw a wall box and place the door on its face. Confirm the hole cuts.
5. Context-click the door, choose **Change Axes**, and move the origin to the other bottom corner. Place it again and note how it lands differently.

## FAQ

### How do I make a component in SketchUp?

Select the geometry, choose **Edit > Make Component** (or context-click and choose Make Component), name it, adjust the options and click **Create**.

### How do I change a component's axes after creating it?

Context-click the component and choose **Change Axes**, then click to place the new origin.

### Why won't my window cut a hole in the wall?

Cut Opening needs a gluing plane, and the component's red/green plane must lie flat against the wall face. Fix the axes with Change Axes and make sure the outline is a closed loop.

### What's the difference between Make Unique and editing a component?

Editing the definition changes every instance. Make Unique detaches one instance so edits no longer affect its siblings.
