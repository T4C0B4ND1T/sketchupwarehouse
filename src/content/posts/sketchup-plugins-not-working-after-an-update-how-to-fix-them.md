---
title: SketchUp Plugins Not Working After an Update? How to Fix Them
description: SketchUp plugins not working after an update? Work through the load-error dialog, loading policy, a clean reinstall, the Ruby Console and the developer.
pubDate: 2026-12-04
category: extensions
tags:
  - extensions
  - plugins
  - troubleshooting
  - ruby
  - updates
aiAssisted: true
author: rosa
beat: worth-it
topicId: sketchup-plugins-not-working-after-an-update-how-to-fix-them
imageQuery: frustrated designer computer error message
sources:
  - title: Extension Errors – SketchUp Help
    url: https://help.sketchup.com/troubleshooting/extension-errors
  - title: Extensions Loading Policy – SketchUp Help
    url: https://help.sketchup.com/en/extensions-loading-policy
  - title: Important - Upcoming Ruby Update – SketchUp Forums
    url: https://forums.sketchup.com/t/important-upcoming-ruby-update/348793
  - title: Plugins not working in Sketchup 2027 – SketchUp Forums
    url: https://forums.sketchup.com/t/plugins-not-working-in-sketchup-2027/351106
cover:
  src: ./images/sketchup-plugins-not-working-after-an-update-how-to-fix-them.jpg
  alt: Elderly man confronted with job loss message on computer, symbolizing rejection.
  credit: Ron Lach
  creditUrl: https://www.pexels.com/photo/man-sitting-at-desk-facing-unemployment-9832472/
  pexelsId: 9832472
  kind: photo
---

Most plugins that break after a SketchUp update fall into three groups: the extension is out of date, it was copied over badly, or SketchUp is blocking it. Work through the fixes below in order, because the first three take minutes and cost nothing. If an extension still fails after a clean reinstall, the problem is almost certainly the developer's code, and the only real fix is an update from them.

## Start with the load-error dialog

When an extension fails at startup, SketchUp shows an error window. Don't dismiss it. SketchUp's own help page says extensions usually fail to load because they haven't been updated in a while, and the dialog is where it tells you which ones.

1. Sign in to SketchUp. It needs your account to look for updates in Extension Warehouse.
2. When the error appears, SketchUp checks Extension Warehouse for a newer version of the failing extension.
3. If one exists, click **Update Extension**. If several are affected, click **Update All Extensions**.
4. If no update exists, use the toggle beside the extension's name to **Disable** it. That stops the error without deleting anything.
5. To see what actually went wrong, click the down arrow under the extension author's name. The clipboard icon copies that entry, and **Copy All Errors** at the bottom copies everything.

Keep that copied text. You will need it if you end up contacting the developer.

## Check the Extensions Loading Policy

SketchUp can refuse to load extensions on purpose. Open the Extension Manager, click the gear icon (**Settings**) and look at the loading policy. There are three modes:

- **Identified Extensions Only**: loads only extensions signed by a registered SketchUp developer. Unsigned ones are blocked.
- **Approve Unidentified Extensions**: shows a list of installed extensions at startup so you can approve them.
- **Unrestricted**: loads everything.

If a plugin from outside Extension Warehouse has vanished, a restrictive mode is a likely suspect. Changing the policy takes effect for new loads, but SketchUp has to restart to unload extensions that no longer match it. Restart after any change.

## Reinstall instead of migrating

Updating SketchUp usually means a new version-specific plugins folder, and extensions have to get there somehow. The built-in migration copies them across, but it is not perfect. In a SketchUp Forums thread about plugins failing in 2027, a longtime contributor said the native migrate option "misses out some vital subfolder files," and that extensions such as Slicer misbehaved after being migrated. The suggested workaround was to reinstall current versions rather than copy old ones.

So if a migrated plugin is broken:

1. Disable or uninstall it in the Extension Manager.
2. Download the latest version from the developer, Extension Warehouse or a trusted community source. See [where to download SketchUp plugins](/blog/where-to-find-sketchup-plugins-extension-warehouse-vs-sketchucation-and-others/) if you're unsure which source to trust.
3. In the Extension Manager, click **Install Extension**, pick the `.rbz` file and click **Open**. Accept the trust warning for third-party extensions.
4. Restart SketchUp.

Dropping files straight into the Plugins folder is the fragile route. Installing through the Extension Manager lets SketchUp place the files correctly. For day-to-day housekeeping, our guide to [updating, disabling and uninstalling extensions](/blog/how-to-manage-update-and-uninstall-sketchup-extensions/) covers the rest, and the piece on [migrating extensions and preferences](/blog/sketchup-migrate-extensions-and-preferences-update-without-pain/) explains what the migration does and doesn't carry.

## Read the Ruby Console

If the dialog isn't specific enough, open the Ruby Console from the **Window** menu, restart SketchUp and read the output. A load error usually names the file and line where the extension crashed. Typical messages include a missing file, an undefined method, or a syntax or deprecation error from newer Ruby rules.

Two readings matter:

- **An error inside one extension's folder** means that extension is the problem. Disable it and the rest should load.
- **An error about core SketchUp files**, such as a missing `sketchup.rb`, points to a damaged SketchUp install rather than a plugin. Repair or reinstall SketchUp itself.

If the Ruby Console is missing from the Window menu entirely, treat that as a sign of a broken installation too.

## Why updates break plugins

Extensions are Ruby code running inside SketchUp, so anything that changes Ruby or the API can break them. SketchUp staff have announced in the forums that the embedded Ruby is moving to version 3.4 in an upcoming release, first through a SketchUp Labs build. They did not name the release in that post, so check the release notes for your version before assuming it applies.

What they said to expect:

- **Pure Ruby extensions** should mostly keep working, though a few may fail if they rely on features Ruby had already marked as deprecated.
- **Extensions that ship compiled binaries** (Ruby C extensions) must be rebuilt. Those will fail until the developer ships a new build, and no setting on your side changes that.

That split explains why one plugin survives an update untouched while another dies. Pure-Ruby tools are usually fine, and anything with compiled parts needs the developer to act.

## When the developer is the fix

Some failures can't be fixed locally. In the 2027 plugins thread, users reported that several commercial and free tools did not work at launch, and the replies were consistently the same: wait for the developer's update. Some were updated within the thread, others had only "the author is aware" as a status.

Before you wait, do these:

1. Check the extension's page for a supported-versions list.
2. Look for a newer release than the one you installed.
3. Report the problem where the developer actually reads it. The forum thread notes that developers may not see SketchUp Forums posts, so use the extension's own support page, its SketchUcation thread or its Extension Warehouse listing. SketchUp's help recommends the Extension Warehouse listing as the contact route.
4. Include your SketchUp version, operating system, the extension version and the copied error text from the dialog or Ruby Console.

A report with the exact error gets fixed faster than "it doesn't work."

### Worth it?

- **Time:** the dialog, policy check and reinstall take roughly the length of a coffee. Chasing a developer can take weeks.
- **Cost:** free. The only cost is waiting, or paying for an upgrade if the developer charges for new versions.
- **Skip it if:** the extension is abandoned. If the last update predates several SketchUp releases and the developer doesn't answer, stop debugging and look for a maintained alternative. An abandoned plugin you have to nurse through every update costs more than it saves.

Also, don't upgrade SketchUp mid-project if your deadline depends on a specific extension. Keep the previous version installed until you've confirmed every plugin you rely on runs in the new one. Note that older releases eventually lose support, as our post on [SketchUp 2024 end of support](/blog/sketchup-end-of-support-2024-ends-jan-31-2027-what-to-do/) explains, so this is a bridge, not a plan.

## FAQ

### Why did my SketchUp plugins stop working after I updated?

Usually because the extension hasn't been updated for the new version, the migration copied it incompletely, or the loading policy is blocking it. Check the error dialog first, then reinstall through the Extension Manager.

### Is it safe to set the loading policy to Unrestricted?

Unrestricted is the least strict mode, because every extension loads without any signature check. It's fine if you only install from sources you trust. If you're cautious, use Approve Unidentified Extensions so you decide at each startup.

### How do I see the actual error from a plugin?

Click the down arrow under the author's name in the load-error dialog, then use the clipboard icon or **Copy All Errors**. You can also open the Ruby Console from the **Window** menu and restart SketchUp to read the output.

### Can I make an old plugin work in a new SketchUp version myself?

Only if you can read and edit Ruby, and even then compiled extensions can't be fixed that way. For most people the practical choices are to wait for an update, contact the developer or replace the plugin.
