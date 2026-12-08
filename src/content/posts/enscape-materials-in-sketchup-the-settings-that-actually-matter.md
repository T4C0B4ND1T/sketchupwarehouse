---
title: "Enscape Materials in SketchUp: The Settings That Matter"
description: "Which Enscape material settings actually change your render in SketchUp: albedo, roughness, bump and normal maps, grass, water and glass, plus starting values."
pubDate: 2026-12-08
category: rendering
tags:
  - enscape
  - materials
  - rendering
  - pbr
  - sketchup
aiAssisted: true
author: theo
beat: render-lab
topicId: enscape-materials-in-sketchup-the-settings-that-actually-matter
imageQuery: interior designer comparing material samples
sources:
  - title: Elevate your visual storytelling with this Enscape materials guide (SketchUp Blog)
    url: https://sketchup.trimble.com/en/blog/article/elevate-your-visual-storytelling-with-this-enscape-materials-guide
  - title: Editing Materials (SketchUp Help Center)
    url: https://help.sketchup.com/en/sketchup/editing-materials
  - title: "Best practices: glass in architectural design (Chaos blog)"
    url: https://blog.chaos.com/best-practices-glass-in-architectural-design/
  - title: Texture maps - SketchUp (Enscape forum)
    url: https://forum.enscape3d.com/index.php?thread/1941-texture-maps/
cover:
  src: ./images/enscape-materials-in-sketchup-the-settings-that-actually-matter.jpg
  alt: Hands selecting and comparing textile and wood samples for interior design.
  credit: cottonbro studio
  creditUrl: https://www.pexels.com/photo/hand-of-a-person-holding-wooden-plank-samples-6583355/
  pexelsId: 6583355
---

SketchUp's own material editor only gets you as far as a color or an image and an opacity value. In Enscape, the settings that make a render look real live in a separate Enscape Material Editor: albedo, roughness, bump or normal maps, and a handful of special material types such as water and grass. This guide covers the settings worth your time and the ones you can mostly leave alone.

## Two editors, two jobs

Start in SketchUp. On the Edit tab of the Materials panel you set the color, the texture image and its size, and opacity (0 is fully transparent, 100 is fully opaque), per the [SketchUp Help Center](https://help.sketchup.com/en/sketchup/editing-materials). The Edit tab is only available for a material that is applied in your model. SketchUp also has photoreal options (Metalness, Roughness, Normal, Ambient Occlusion), but these only work with materials that have photoreal texture maps and a Style using the Display Photoreal Materials face style. Enscape has its own controls, so treat those as separate.

Then open the Enscape Material Editor from the Enscape toolbar. Its left side lists the materials in your SketchUp model, with an icon showing each one's Enscape material type, as described in the [SketchUp Blog's Enscape materials guide](https://sketchup.trimble.com/en/blog/article/elevate-your-visual-storytelling-with-this-enscape-materials-guide). Button names and layout can vary a little by Enscape version, so look for the checkered-ball icon if you can't find it.

A practical rule: name and organize materials in SketchUp first, one material per real-world surface. Enscape edits are tied to those materials, so ten oak variants you never merged means ten editor sessions.

## Pick the right material type first

The type decides which settings you even get. Per the SketchUp Blog guide:

| Type | Use it for | Notes |
|---|---|---|
| Generic | Most things | Default; albedo plus bump/normal/roughness sections |
| Foliage | Single-face leaves, curtains | Gives a translucent look |
| Water | Pools, ponds | Horizontal surfaces only |
| Grass | Lawns | Horizontal or sloped surfaces, not vertical |
| Self-Illuminated | Light-emitting surfaces | Luminance and light color |
| Carpet | Fibrous floors | Pre-built sprites mimic fibers |
| Clearcoat | Car paint | Glossy coat over a base |

If a material looks wrong, check the type before touching a slider. A curtain left as Generic won't glow when the sun hits it.

## Albedo: color without baked-in lighting

Albedo is the base color. Unlike a typical diffuse photo, a proper albedo has the shadows removed, so the material looks natural under any lighting. Many SketchUp users paste a photo of a wall that has a shadow gradient across it, then wonder why the render looks dirty. Fixes:

- Use texture-library images made for PBR (flat lighting) rather than snapshots.
- Avoid very dark or pure-white albedos. Real surfaces rarely sit at the extremes, and a near-white wall will blow out under strong sun.
- Set the texture size correctly in SketchUp. A brick that is the wrong scale makes everything look like a model.

## Roughness: the setting that does most of the work

Roughness controls how blurry reflections are. Smooth surfaces give sharp reflections; rough ones scatter light and give soft, blurry ones. Enscape's material documentation describes the slider the same way: toward 0% the material mirrors its environment, and higher values diffuse incoming light (as paraphrased from Enscape guide copies; exact wording varies by version).

My opinion: if you only learn one slider, learn this one. A floor that reads as plastic is usually too glossy; a dull car or glass table is usually too rough.

Roughness and glossiness maps are inverses, so a roughness value is 1.0 minus the glossiness value, per an [Enscape forum thread](https://forum.enscape3d.com/index.php?thread/1941-texture-maps/). If you load a glossiness map from a texture pack, it will look backwards until you account for that.

## Reflections: metallic and specular

Beyond roughness, Generic materials let you describe whether the surface is metal. Metallic tells Enscape whether to treat it as a non-metal (plastic, ceramic, painted wood) or a metal. Specular tunes the reflectivity of non-metals. I'd leave Specular at its default for most materials and only set Metallic for actual metals. The exact slider names and behavior may differ between Enscape releases, so confirm in your version.

Per the same forum thread, in older versions specular and metal were single values for the whole material rather than textured maps. Newer versions may differ.

## Bump and normal maps

Both add surface detail without adding geometry, which keeps your SketchUp file light (see [why models get slow](/blog/sketchup-slow-model-file-size/)).

- **Bump:** simpler height-based detail. A convenient shortcut: you can derive a bump from the albedo using the Use Albedo link in the Bump section.
- **Normal:** stores directional detail using XYZ information, so it handles dents and edges better than bump.
- **Displacement:** adds a real 3D effect and is described as a more advanced version of bump; availability depends on your Enscape version.

Keep bump strength modest. Heavy values on a flat tile make it look like a stucco ceiling, and the tell-tale sign is lighting that fights the texture.

## Grass and water

**Grass** turns horizontal or sloped surfaces into a lawn, with controls for height and height variation. It can't be applied to vertical surfaces. The albedo colors the blades. Start with a height that suits the setting; a sports field and a meadow want very different values. Use a different material for the surface below if you need a path, since the grass applies to the whole face.

**Water** turns a surface into water, with controls for water color, wave settings and caustic intensity. It works on horizontal surfaces only, and the texture underneath affects the water color, so a pool with a pale tile reads brighter than one with dark. Model the pool as a recess with real depth, then put the water face just below the rim.

## Transparency and glass

For glazing, use the dedicated Glass type if your Enscape version has it, rather than fighting SketchUp's opacity slider. Chaos' [glass best-practices article](https://blog.chaos.com/best-practices-glass-in-architectural-design/) (written around architectural glazing generally, so some terms may reflect other host apps) suggests:

- Tint color for typical visible light transmission.
- A transmittance-type transparency texture for frit or pattern.
- Albedo/opacity or roughness-based frosting for frosted or etched looks.
- Reflection roughness for a satin glass look.
- Real thickness for thick glass; typical window glass has an index of refraction around 1.52, per that article.

Avoid stacking SketchUp's opacity slider and Enscape's transparency settings on the same material, because you can no longer tell which is doing what. Pick one place and stay there.

## Settings I'd start with

These are my starting points, not official values. Adjust by eye in a live view.

| Setting | Starting value | Why |
|---|---|---|
| Material type | Generic | Covers most surfaces; change only for water, grass, glass, foliage or lights |
| Albedo | Flat-lit texture, not too dark or white | Avoids baked shadows and blown highlights |
| Roughness (painted wall) | High, near matte | Walls scatter light; shiny walls look wet |
| Roughness (polished floor, glass) | Low | Sharp reflections sell hard surfaces |
| Metallic | 0% unless real metal | Plastic and wood aren't metal |
| Bump/normal | Low strength | Subtle relief reads better than heavy relief |
| Grass height | Small, then increase | Easy to overdo |
| Water | Dark tile beneath, small waves | Keeps color believable |

## Common mistakes and fixes

1. **Everything looks plastic.** Roughness too low on non-reflective materials, or albedo too saturated. Raise roughness first.
2. **Texture looks flat.** Add a normal map, or derive a bump from albedo.
3. **Grass won't apply.** You may have used a vertical face. Grass only works on horizontal or sloped surfaces.
4. **Water looks like a blue plane.** Check the surface is horizontal, then check the texture beneath.
5. **Glass is invisible or milky.** Check whether both SketchUp opacity and Enscape settings are active.
6. **Edits vanish after swapping materials.** Enscape edits belong to the SketchUp material, so deleting or purging it loses them.

Lighting matters more than any of this: a perfect material under a flat sky still looks flat. Material work tends to pay off most once the sun and interior lights are right. For where Enscape sits against other tools, see [Lumion vs Enscape for SketchUp users](/blog/lumion-vs-enscape-for-sketchup-users/) and [best rendering software for SketchUp](/blog/best-rendering-software-for-sketchup/). If you'd rather not build every material yourself, [Chaos Cosmos assets](/blog/chaos-cosmos-in-sketchup-free-3d-assets-for-v-ray-and-enscape/) come with materials already set.

## FAQ

### Where do I find Enscape materials in SketchUp?
Use the Enscape Material Editor button on the Enscape toolbar. Its left column lists the SketchUp materials in your model with their Enscape type.

### Does Enscape use SketchUp's opacity or its own transparency?
Both exist, but they're separate controls. SketchUp's Edit tab has an opacity slider from 0 to 100. Enscape adds its own settings, including a Glass type in versions that offer it. Use one per material.

### What's the difference between bump and normal maps?
Bump maps are simpler height-based detail; normal maps store directional XYZ information and handle fine detail better. Neither changes geometry.

### Why won't my Enscape grass or water material work?
Grass needs horizontal or sloped faces, and water needs horizontal faces. Check face orientation and the material type in the editor.
