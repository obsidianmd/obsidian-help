---
aliases:
description: Properties view is a core plugin that adds two sidebar views that you can use to manage Properties.
mobile: true
permalink: plugins/properties
publish: true
---

Properties view is a [[Core plugins|core plugin]] that adds two sidebar views that you can use to manage [[Properties]]:

- **File properties** shows a view of the properties for the active note.
- **All properties** shows a list of all the properties in your vault and their type.

## File properties view

With the "File properties" view you can:

- Select the type icon next to a property, and then select **Remove** to delete it from the active note. Other notes keep the property.

## All properties view

With the "All properties" view you can:

- Sort properties by name or by frequency (total number of uses in your vault).
- Click a property to open [[Search]] view with the [[Search#Search properties|property search]] syntax pre-filled.
- Right-click a property to rename it globally.
- Right-click a property, or long-press it on mobile, and select **Property type → Automatic** to remove the [[Properties#Property types|property type]] assigned to it. Obsidian then picks the type based on the property's values. If no note uses the property, it disappears from the list. When no type is assigned, the option also shows the current type, such as **Automatic (Text)**.
- Right-click a property, or long-press it on mobile, and select **Delete property** to delete the property and its values from every note in your vault, except [[Settings#Excluded files|excluded files]]. Obsidian doesn't ask you to confirm. You can't delete `tags`, `aliases`, or `cssclasses` this way.
