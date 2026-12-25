---
title: "SketchUp to 3ds Max: Move Models Without Losing Materials"
description: "How to get a SketchUp model into 3ds Max: direct .skp import vs FBX, what happens to materials, instances and flipped faces, plus a cleanup checklist."
pubDate: 2026-12-25
category: workflows
tags:
  - 3ds max
  - fbx
  - import
  - materials
  - workflows
aiAssisted: true
author: rosa
beat: on-the-job
topicId: sketchup-to-3ds-max-moving-models-without-losing-materials
sources:
  - title: SketchUp Importer — 3ds Max Interoperability (Autodesk Help)
    url: https://help.autodesk.com/cloudhelp/2024/ENU/3DSMax-Interoperability/files/GUID-AD50EB5B-A535-431B-8066-E2F4836E42D3.htm
  - title: Exporting FBX Files — SketchUp Help
    url: https://help.sketchup.com/en/sketchup/exporting-fbx-files
  - title: SketchUp to 3ds Max Workflow with V-Ray — SketchUp Community
    url: https://forums.sketchup.com/t/sketchup-to-3ds-max-workflow-with-v-ray/344367
  - title: "sketchUp : ImporterPlugin — 3ds Max MAXScript Help (Autodesk)"
    url: https://help.autodesk.com/cloudhelp/2020/ENU/3DSMax-MAXScript/files/GUID-ACB2B27F-0E55-4402-8A16-F8A13EBFBFCD.htm
cover:
  src: ./images/sketchup-to-3ds-max-moving-models-without-losing-materials.jpg
  alt: A SketchUp chair with a wooden seat and grey frame, beside a row of three material swatch cubes joined by a dashed line
  kind: render
---

The fastest way from SketchUp to 3ds Max is to import the .skp file directly. Use FBX when the direct import gives you trouble or when you only want part of the model. Either way, plan to rebuild materials for your renderer in Max. Geometry and textures travel well; render-ready shaders mostly don't.

## Pick your route first

| | Direct .skp import | FBX export from SketchUp |
|---|---|---|
| Where | 3ds Max, File > Import | SketchUp Pro, File > Export > 3D Model |
| Needs SketchUp Pro? | No, you only need the .skp file | Yes, FBX export is documented as a SketchUp Pro feature |
| Groups, layers, cameras | Importer options for hierarchy and cameras | Geometry and materials; test anything else |
| Instances | Components import as instances when possible | Not documented by SketchUp; test a sample |
| Best for | Whole models, repeat updates | Partial exports, a clean hand-off to a colleague |

My default: direct import first, FBX as the fallback. It's one less export step per revision, and every extra step is time you pay on each design change.

## Route 1: Direct .skp import

Autodesk's help describes a SketchUp importer in 3ds Max that can import any SketchUp file, and brings geometry in as editable poly objects. The older legacy importer was limited to files from SketchUp 6 through 2014 and is deprecated, so don't go looking for it. Option names can differ between 3ds Max releases, so check the help page for the version you run.

1. In 3ds Max, choose **File > Import** and select your .skp file.
2. In the SketchUp import dialog, set **Up Axis**. The default is Z-Up, which matches SketchUp.
3. Pick a **Hierarchy Mode**: use groups, use layers, or flattened. Groups keep your SketchUp structure. Flattened gives you loose objects.
4. Tick **Import Textures** so image maps are saved to the project's textures folder.
5. Decide on **Import Hidden Objects**. Leave it off unless you need the hidden items.
6. Tick **Import Cameras** if you set up scenes in SketchUp. Max keeps your current viewport; it doesn't switch to the new camera.
7. Click OK, then check scale before anything else (see below).

### Instancing

Autodesk states that components, and groups inside components, are imported as instances where possible. There's a catch: instancing doesn't happen when components of the same type have different numbers of materials. So if forty identical chairs come in as forty separate meshes, look for a copy with an extra or missing material. This is the same discipline as in [groups vs components](/blog/sketchup-groups-vs-components/): real components behave better downstream than copied groups.

### Flipped faces

The importer has a **Double Sided Materials** option that makes flipped faces look correct. The docs note the faces themselves still export in their original orientation. That hides the problem in the viewport but doesn't fix it. If you will run modifiers, smoothing or a mesh-sensitive renderer later, fix the source model instead; here's [how to fix reversed faces in SketchUp](/blog/sketchup-reversed-faces/).

## Route 2: FBX export from SketchUp Pro

SketchUp's help describes FBX as an Autodesk format meant for sharing data with film, game and other 3D applications.

1. Choose **File > Export > 3D Model**.
2. Set the file type to **FBX File (*.fbx)**.
3. Click **Options** and set the following:
   - **Export Only Current Selection** for partial exports.
   - **Triangulate All Faces** only if the receiving app needs triangles. Leave it off if you want to keep clean polygons for editing.
   - **Export Two-Sided Faces** keeps front and back materials, but doubles the polygon count.
   - **Separate Disconnected Faces** controls whether joined faces come out as separate meshes or share one.
   - **Export Texture Maps** must be on if you want textures.
   - **Swap YZ Coordinates (Y Is Up)** leave unchecked unless the target app expects Y-up.
   - **Units** defaults to Model Units.
4. Click OK, then **Export**.
5. In 3ds Max, use **File > Import** and pick the .fbx file.

SketchUp's page doesn't say how components and groups are exported, and I wouldn't assume they survive as instances. Export a small sample with two copies of one component and see what Max gives you before you commit a whole project to this route.

## Materials: what to expect

Textures come through when you enable the texture options. Shader behavior is a different story. One SketchUp Community thread reports that materials imported from a .skp arrived in 3ds Max as Physical materials, and that SketchUp's newer material maps may not carry over. That's a user report rather than vendor documentation, so check what you get in your own version.

If you rendered in V-Ray inside SketchUp, don't expect those V-Ray materials to appear as ready-made V-Ray materials after an .skp or FBX import. I couldn't find official Chaos documentation promising that, so treat it as unsupported. The same thread suggests exporting a .vrscene from V-Ray for SketchUp as an alternative route, but I haven't verified its scope, so test it on a small scene.

A repeatable setup beats fixing materials one at a time:

1. Name SketchUp materials by function ("Oak_Floor", "Paint_White"), not "Material3".
2. Import, then open the Material Editor and list what arrived.
3. Replace or convert to your render shader. Max has a Scene Converter, reportedly under the Rendering menu, but check what target material it produces in your install.
4. Save the result as a material library and reuse it on the next project.

If you're still deciding which engine to render with, see [rendering software for SketchUp compared](/blog/best-rendering-software-for-sketchup/).

## Scale and smoothing

**Scale.** SketchUp works in inches or millimeters depending on your template; Max has its own system unit setup. The documentation I consulted doesn't describe unit handling in the importer, so don't assume. After import, create a standard box or measure a known dimension (a door height is a good one) and compare it against the original. If it's off, fix the unit setup in Max and re-import rather than scaling the objects, which causes trouble with lights, modifiers and plug-ins later.

**Smoothing.** Autodesk's SketchUp importer page doesn't cover smoothing, so I can't tell you how soft edges map to smoothing groups. Check curved objects after import, such as cylinders, railings and arches. If you see faceting or odd shading, apply a Smooth or Edit Poly smoothing pass in Max, or try the FBX route and compare. Keep curved geometry sensible in SketchUp too, since heavy segment counts hurt in any app.

## A realistic deliverable: one kitchen, SketchUp to render

Say you've modeled a kitchen in SketchUp and need a still from 3ds Max.

1. Clean up in SketchUp: purge unused materials and components, fix reversed faces, put cabinets and appliances in components, and tag-organize so hidden objects are deliberate.
2. Save the .skp. Import into Max with Groups hierarchy, textures on, cameras on.
3. Measure a cabinet and a door to confirm scale.
4. Check the instance count: repeated base cabinets should be instances, not unique meshes.
5. Swap in your render materials and apply a smoothing pass where needed.
6. Save the Max scene and the material library. For the next revision, re-import into a fresh scene and reapply the library rather than patching the old one.

### Worth it?

- **Time:** Direct import is minutes; the real cost is material rebuilding on the first project. A reusable library makes later jobs faster.
- **Cost:** The importer is built into 3ds Max. FBX needs SketchUp Pro. No extra plug-in needed.
- **Skip it if:** your render is a one-off still and an engine that reads SketchUp directly (such as V-Ray for SketchUp or Enscape) already does the job. Moving to Max only pays off when you need its modeling, animation or pipeline.

## Common mistakes

- **Importing with hidden stuff on.** Scrap geometry you hid in SketchUp shows up in Max.
- **Trusting the viewport.** Double Sided Materials makes bad faces look fine. They still aren't.
- **Fixing scale on objects.** Fix the unit setup, not the object scale.
- **Rebuilding on every revision.** Keep a material library and a named-material convention.

## FAQ

### Can 3ds Max open SketchUp files directly?

Yes. Autodesk documents a SketchUp importer that can import any SketchUp file. The older legacy importer only handled SketchUp 6 through 2014 and is deprecated.

### Do I need SketchUp Pro to export FBX?

SketchUp's help documents FBX export under SketchUp Pro. If you don't have Pro, import the .skp file directly into 3ds Max.

### Will my V-Ray materials from SketchUp carry over to 3ds Max?

Don't count on it. Textures can come across, but one community report says imported materials arrive as Physical materials. Plan to rebuild or convert shaders for your renderer in Max.

### Why does my model look the wrong size in 3ds Max?

The importer docs don't describe unit handling, so unit mismatch is the likely cause. Measure a known dimension, correct the unit setup in Max, and re-import.

If your target is Revit instead, see [SketchUp to Revit: import, link and keep your model clean](/blog/how-to-get-a-sketchup-model-into-revit-and-keep-it-clean/).
