export const site = "https://cleanyourdrive.taotao.au";
/** The number in the App Store address, once the app is live. */
export const appStoreId = null;

export const home = {
  en: {
    title: "Clean Your Drive: eject USB drives from the Mac menu bar",
    description: "A free Mac menu bar app that lists USB sticks, external disks and disk images, ejects them in one click and removes hidden Mac files on the way.",
    h1: "Eject any drive in one click",
    lede: "A free menu bar app for USB sticks, external disks and disk images.",
    soon: "Coming soon to the Mac App Store",
    get: "Download on the Mac App Store",
    fine: "macOS 14 or later",
    whyTitle: "Macs leave hidden files on your drives",
    why: "Other devices often show them.",
    demo: { title: "Camera Card", caption: "On a TV or Windows PC", clean: "Eject", undo: "Undo", dirty: "4 files left by a Mac", done: "Only your files" },
    listTitle: "Hidden files gone as you eject",
    points: ["Off until you turn it on", "Keeps Finder tags, comments and icons", "No data collected"],
    navSupport: "Support", navPrivacy: "Privacy", navLabel: "Main", other: "中文", more: "More apps by Tao", homeLabel: "Clean Your Drive home", skip: "Skip to content",
    supportTitle: "Support", supportDescription: "Answers to common questions about Clean Your Drive, and how to get help.", supportShort: "Support | Clean Your Drive",
    privacyShort: "Privacy policy | Clean Your Drive", privacyDescription: "Clean Your Drive collects no data and makes no network connections.",
    panelAlt: "The Clean Your Drive panel after ejecting a drive, saying it can be unplugged and that 36 hidden files were removed",
    autoAlt: "The Clean Your Drive panel with a memory card, a USB stick, an external disk and a disk image, each with an eject button",
  },
  zh: {
    title: "Clean Your Drive：在 Mac 菜单栏一键弹出 U 盘",
    description: "免费的 Mac 菜单栏应用，列出 U 盘、移动硬盘和 DMG，一键弹出，还能顺手清掉 Mac 留下的隐藏文件。",
    h1: "一键弹出 U 盘",
    lede: "免费的菜单栏应用，支持 U 盘、移动硬盘和 DMG。",
    soon: "即将上架 Mac App Store",
    get: "从 Mac App Store 下载",
    fine: "macOS 14 或更新版本",
    whyTitle: "Mac 会留下隐藏文件",
    why: "插到别的设备上，常常就会显示出来。",
    demo: { title: "Camera Card", caption: "在电视或 Windows 上", clean: "弹出", undo: "还原", dirty: "4 个 Mac 留下的文件", done: "只剩你自己的文件" },
    listTitle: "弹出时顺手清掉隐藏文件",
    points: ["默认关闭，想用再打开", "保留访达标签、备注和图标", "不收集数据"],
    navSupport: "支持", navPrivacy: "隐私", navLabel: "主导航", other: "English", more: "Tao 的其他应用", homeLabel: "Clean Your Drive 首页", skip: "跳到内容",
    supportTitle: "支持", supportDescription: "Clean Your Drive 的常见问题和联系方式。", supportShort: "支持 | Clean Your Drive",
    privacyShort: "隐私政策 | Clean Your Drive", privacyDescription: "Clean Your Drive 不收集任何数据，也不联网。",
    panelAlt: "Clean Your Drive 面板，提示硬盘已弹出、可以拔掉，并清掉了 36 个隐藏文件",
    autoAlt: "Clean Your Drive 面板，列出存储卡、U 盘、移动硬盘和 DMG，各有一个弹出按钮",
  },
};

export const docs = {
  en: {
    contact: "Questions or problems: CONTACT",
    faq: [
      { title: "What does it delete?", body: ["Nothing, unless you turn on removing hidden files. Then it deletes .DS_Store and ._ files as you eject. It never empties the Trash."] },
      { title: "Why are some ._ files still there?", body: ["They hold something worth keeping, such as Finder tags, a comment, a custom icon, or the security mark on a downloaded app or archive."] },
      { title: "Where is the menu bar icon?", body: ["A full menu bar can hide it. Open the app again and it appears as a window."] },
      { title: "Why was my drive not cleaned when I ejected it?", body: ["Only exFAT and FAT drives are cleaned, and only when you eject them from Clean Your Drive, not from Finder."] },
    ],
    privacyTitle: "Privacy policy",
    privacyUpdated: "Last updated: 30 December 2026",
    privacy: [
      "Clean Your Drive collects no data, makes no network connections and has no ads or analytics.",
      "If you turn on removing hidden files, it reads file names, headers and attributes on your external drives to find them. This happens on your Mac.",
      "Your settings stay on your Mac.",
      "Changes to this policy will be posted here. Questions: CONTACT",
    ],
  },
  zh: {
    contact: "有问题请写信到 CONTACT",
    faq: [
      { title: "会删掉什么？", body: ["默认什么都不删。打开清理隐藏文件后，会在弹出时删掉 .DS_Store 和 ._ 文件。它从不清空废纸篓。"] },
      { title: "为什么还有一些 ._ 文件？", body: ["里面有值得保留的内容，比如访达标签、备注、自定义图标，或者下载来的应用和压缩包上的安全标记。"] },
      { title: "菜单栏里找不到图标？", body: ["菜单栏太满时图标会被挡住。再打开一次应用，它会以窗口显示。"] },
      { title: "弹出硬盘时为什么没有自动清理？", body: ["只清理 exFAT 和 FAT 格式的盘，而且要从 Clean Your Drive 弹出，从访达弹出不会清理。"] },
    ],
    privacyTitle: "隐私政策",
    privacyUpdated: "最后更新：2026 年 12 月 30 日",
    privacy: [
      "Clean Your Drive 不收集数据，不联网，没有广告和统计。",
      "打开清理隐藏文件后，它会读取外接硬盘上文件的名称、文件头和附加属性来找出它们，全部在你的 Mac 上完成。",
      "你的设置只保存在你的 Mac 上。",
      "政策如有变动，会更新在本页。有疑问请写信到 CONTACT",
    ],
  },
};
