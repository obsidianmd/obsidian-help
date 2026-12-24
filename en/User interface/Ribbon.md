---
aliases:
  - User interface/Workspace/Ribbon
description: Learn how to use the ribbon, a space for common commands in Obsidian, and customize it on desktop and mobile.
mobile: true
permalink: ribbon
publish: true
---

The ribbon functions as a space for common commands within Obsidian.

On desktop, it's located in the [[Sidebar#Open hidden sidebars|left Sidebar]] and remains visible even when the left Sidebar is closed. New vaults hide the ribbon on desktop. To turn it on, see [[#Show the ribbon]].

On phones with the [[Mobile app#Native interface|native interface]], there's no ribbon. With it off, open the ribbon actions by selecting **Open menu** ![[lucide-menu.svg#icon]] in the [[Mobile app#Navigation bar|navigation bar]]. On tablets, the ribbon is on the left, like on desktop, when **Show ribbon** is on.

## Actions

Each action is represented by an icon in the ribbon. Hovering over these icons will display a tooltip, while selecting them will activate the associated action. On mobile, you can tap these icons to activate them.

When the ribbon is hidden, you can run most of its actions from the [[Command palette]]. The vault switcher, help, and [[Settings]] are in the [[Manage vaults|Vault profile]] at the bottom of the left sidebar.

On phones with the native interface off, you can configure a quick access action on the ribbon. For more information, see the [[#Mobile|mobile section]] and [[Mobile app]].

## Customize the ribbon

Your customized ribbon layout is remembered across sessions. It synchronizes with other devices and the mobile app when app settings (in the `workspace.json` and `workspace-mobile.json` files) are synchronized.

### Desktop

On the desktop version, you can customize the ribbon as follows:

- Rearrange the order of ribbon actions by dragging and dropping the icons.
- To hide specific actions, right-click on an empty space within the ribbon and uncheck the actions you want to hide.

#### Hide the ribbon

You can hide the ribbon in any of these ways:

- Right-click on the ribbon and select **Hide ribbon**.
- In the app menu, select **View** → **Ribbon**.
- Open **[[Settings]]** → **Interface**, and turn off **Show ribbon**.

#### Show the ribbon

To show the ribbon on the left side of the window, use any of these:

- In the app menu, select **View** → **Ribbon**.
- Right-click the left sidebar toggle ![[obsidian-icon-side-bar-left.svg#icon]] and select **Ribbon**.
- Open **[[Settings]]** → **Interface**, and turn on **Show ribbon**.

> [!tip] Custom CSS
> If you're using a community theme or custom CSS, make sure it does not hide the ribbon through custom style rules.

### Mobile

> [!note] Native interface
> These settings are hidden on phones with the native interface. Customize the [[Mobile app#Customize the navigation bar|navigation bar]] instead.

In the mobile version of Obsidian, you can perform quick access actions, rearrange items, and customize the ribbon menu. To access these customizations, follow these steps:

1. Open Obsidian's **[[Settings]]** ![[lucide-cog.svg#icon]].
2. Select **Interface**.
3. Select **Ribbon menu configuration**.

#### Quick access

By default, the quick access option is set to "Open ribbon menu" on a *short press*. If you choose another option as your quick access:

- The selected option will be triggered with a *short press*.
- The ribbon menu access will change to a *long press*.

> [!info] Quick access options depend on the Obsidian settings and core plugins you have enabled.

#### Rearrange and visibility

To change the order of items in the ribbon menu, press and hold the **drag-and-drop** ![[lucide-menu.svg#icon]] button and move the selected item up or down.

You can show or hide items in the ribbon menu using the red **remove** ![[lucide-minus-circle.svg#icon]] or green **add** ![[lucide-plus-circle.svg#icon]] buttons to toggle their visibility.
 
 ![[ribbon-rearrange-visibility.jpeg#interface]]
