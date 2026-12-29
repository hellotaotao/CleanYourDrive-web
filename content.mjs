export const site = "https://cleanyourdrive.taotao.au";
/** The number in the App Store address, once the app is live. */
export const appStoreId = null;

export const home = {
  en: {
    title: "Clean Your Drive: clean and eject external drives on a Mac",
    description: "A free Mac menu bar app that clears .DS_Store and other hidden files off USB sticks, external disks and memory cards, then ejects them.",
    h1: "Clean your drive, then eject it",
    lede: "A free menu bar app for USB sticks, external disks and memory cards.",
    soon: "Coming soon to the Mac App Store",
    get: "Download on the Mac App Store",
    fine: "macOS 14 or later",
    whyTitle: "Macs leave hidden files on your drives",
    why: "Other devices often show them.",
    demo: { title: "Camera Card", caption: "On a TV or Windows PC", clean: "Clean", undo: "Undo", dirty: "4 files left by a Mac", done: "Only your files" },
    listTitle: "See what goes before you delete",
    points: ["Untick anything you want to keep", "Clean automatically when you eject", "Nothing leaves your Mac"],
    navSupport: "Support", navPrivacy: "Privacy", navLabel: "Main", other: "中文", more: "More apps by Tao", homeLabel: "Clean Your Drive home", skip: "Skip to content",
    supportTitle: "Support", supportDescription: "Answers to common questions about Clean Your Drive, and how to get help.", supportShort: "Support | Clean Your Drive",
    privacyShort: "Privacy policy | Clean Your Drive", privacyDescription: "Clean Your Drive collects no data and makes no network connections.",
    panelAlt: "The Clean Your Drive panel listing what it found on a drive, with sizes and a Delete button",
    autoAlt: "The Clean Your Drive panel with two external drives, their free space, and buttons to clean and eject each one",
  },
  zh: {
    title: "Clean Your Drive：清理并弹出 Mac 外接硬盘",
    description: "免费的 Mac 菜单栏应用，清掉 U 盘、移动硬盘和存储卡里的 .DS_Store 等隐藏文件，再把硬盘弹出。",
    h1: "清理外接硬盘，然后弹出",
    lede: "免费的菜单栏应用，支持 U 盘、移动硬盘和存储卡。",
    soon: "即将上架 Mac App Store",
    get: "从 Mac App Store 下载",
    fine: "macOS 14 或更新版本",
    whyTitle: "Mac 会留下隐藏文件",
    why: "插到别的设备上，常常就会显示出来。",
    demo: { title: "Camera Card", caption: "在电视或 Windows 上", clean: "清理", undo: "还原", dirty: "4 个 Mac 留下的文件", done: "只剩你自己的文件" },
    listTitle: "删除前先看清单",
    points: ["想留下的，取消勾选", "可以在弹出时自动清理", "不联网，不收集数据"],
    navSupport: "支持", navPrivacy: "隐私", navLabel: "主导航", other: "English", more: "Tao 的其他应用", homeLabel: "Clean Your Drive 首页", skip: "跳到内容",
    supportTitle: "支持", supportDescription: "Clean Your Drive 的常见问题和联系方式。", supportShort: "支持 | Clean Your Drive",
    privacyShort: "隐私政策 | Clean Your Drive", privacyDescription: "Clean Your Drive 不收集任何数据，也不联网。",
    panelAlt: "Clean Your Drive 面板，列出在硬盘上找到的文件、大小和删除按钮",
    autoAlt: "Clean Your Drive 面板，显示两块外接硬盘的剩余空间，以及清理和弹出按钮",
  },
};

export const docs = {
  en: {
    contact: "Questions or problems: CONTACT",
    faq: [
      { title: "What does it delete?", body: ["Only what you tick. .DS_Store files and leftover ._ files are ticked for you. They are deleted right away and do not go to the Trash."] },
      { title: "Why are some ._ files not ticked?", body: ["They can hold Finder tags or a custom icon for a file that is still there."] },
      { title: "Where is the menu bar icon?", body: ["A full menu bar can hide it. Open the app again and it appears as a window."] },
      { title: "Why was my drive not cleaned when I ejected it?", body: ["Automatic cleaning only runs when you eject from Clean Your Drive, not from Finder. Time Machine drives are never cleaned."] },
    ],
    privacyTitle: "Privacy policy",
    privacyUpdated: "Last updated: 30 December 2026",
    privacy: [
      "Clean Your Drive collects no data, makes no network connections and has no ads or analytics.",
      "It reads file names, sizes and headers on the drives you choose, and deletes the kinds of files you pick. This happens on your Mac.",
      "Your settings and the list of drives you gave it access to stay on your Mac.",
      "Changes to this policy will be posted here. Questions: CONTACT",
    ],
  },
  zh: {
    contact: "有问题请写信到 CONTACT",
    faq: [
      { title: "会删掉什么？", body: ["只删你勾选的。默认勾选 .DS_Store 和残留的 ._ 文件。文件会直接删除，不进废纸篓。"] },
      { title: "为什么有些 ._ 文件没有勾选？", body: ["它们可能存着访达标签或自定义图标，而且对应的文件还在。"] },
      { title: "菜单栏里找不到图标？", body: ["菜单栏太满时图标会被挡住。再打开一次应用，它会以窗口显示。"] },
      { title: "弹出硬盘时为什么没有自动清理？", body: ["只有从 Clean Your Drive 弹出时才会自动清理，从访达弹出不会。时间机器硬盘不会清理。"] },
    ],
    privacyTitle: "隐私政策",
    privacyUpdated: "最后更新：2026 年 12 月 30 日",
    privacy: [
      "Clean Your Drive 不收集数据，不联网，没有广告和统计。",
      "它会读取你所选硬盘上文件的名称、大小和文件头，并删除你选定的几类文件，全部在你的 Mac 上完成。",
      "你的设置，以及允许它访问的硬盘列表，只保存在你的 Mac 上。",
      "政策如有变动，会更新在本页。有疑问请写信到 CONTACT",
    ],
  },
};
