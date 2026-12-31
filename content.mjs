export const site = "https://cleanyourdrive.taotao.au";
/** The number in the App Store address, once the app is live. */
export const appStoreId = null;

export const home = {
  en: {
    title: "Clean Your Drive: eject USB drives from the Mac menu bar",
    description: "No more “Disk Not Ejected Properly”. A free Mac menu bar app that lists your USB sticks, external disks and disk images, and ejects any of them in one click.",
    h1: "Eject any drive in one click",
    lede: "Every USB stick, external disk and disk image, listed in your menu bar. Eject one, or open it in Finder.",
    soon: "Coming soon to the Mac App Store",
    get: "Download on the Mac App Store",
    fine: "Free, for macOS 14 or later",
    // The warning is macOS's own text, from DiskArbitration.framework.
    warnTitle: "Unplug a drive too soon and your Mac complains",
    warn: "You have to eject a drive before you pull it out, every single time. With Clean Your Drive, it takes one click in the menu bar.",
    warning: { title: "Disk Not Ejected Properly", body: "Eject “Travel SSD” before disconnecting or turning it off.", when: "now" },
    whyTitle: "It clears hidden files too",
    why: "Macs leave hidden files on USB drives, and other devices often show them. Turn this on and they are removed as you eject.",
    whyFine: "Off until you turn it on. Finder tags, comments and custom icons are kept.",
    demo: { title: "Camera Card", caption: "On a TV or Windows PC", dirty: "4 files left by a Mac", done: "Only your files" },
    // The app's own words, for the panel that works on the page.
    panel: {
      free: (free, total) => `${free} free of ${total}`, image: "Disk image", thisMac: "This Mac", imageName: "Photo Editor Installer",
      open: (name) => `Open ${name} in Finder`, openHint: "Open in Finder", close: "Close",
      // What the window that opens shows. The Mac's own folders have the names Finder gives them.
      files: { stick: ["Jazz", "Party", "Road Trip", "Running"], ssd: ["Backup", "Movies", "Photos", "Work"], dmg: ["Photo Editor", "Applications"], mac: ["Applications", "Library", "System", "Users"] },
      eject: (name) => `Eject ${name}`, all: "Eject All", clean: "Remove Mac hidden files when ejecting",
      unplug: "%@ can be unplugged now.", ejected: "%@ ejected.", removed: "Removed %@ hidden files.",
      none: "No external drives", noneHint: "USB drives, disks, memory cards and installer images show up here.",
      label: "Try the Clean Your Drive panel", back: "Plug them back in", invite: ["Your turn", "Eject one of these drives"],
    },
    listTitle: "Ejected. Now pull it out.",
    points: ["Eject one drive, or all of them at once", "Click a drive to open it in Finder, or right-click it for Terminal", "Tells you when it is safe to unplug", "Free, with no data collected"],
    navSupport: "Support", navPrivacy: "Privacy", navLabel: "Main", other: "中文", more: "More apps by Tao", homeLabel: "Clean Your Drive home", skip: "Skip to content",
    supportTitle: "Support", supportDescription: "Answers to common questions about Clean Your Drive, and how to get help.", supportShort: "Support | Clean Your Drive",
    privacyShort: "Privacy policy | Clean Your Drive", privacyDescription: "Clean Your Drive collects no data and makes no network connections.",
  },
  zh: {
    title: "Clean Your Drive：在 Mac 菜单栏一键弹出 U 盘",
    description: "拔盘前点一下，就不会再看到“磁盘没有正常推出”。免费的 Mac 菜单栏应用，U 盘、移动硬盘和 DMG 都能一键弹出。",
    h1: "一键弹出 U 盘",
    lede: "U 盘、移动硬盘和 DMG 都列在菜单栏里，可以直接弹出，也可以在访达中打开。",
    soon: "即将上架 Mac App Store",
    get: "从 Mac App Store 下载",
    fine: "免费，支持 macOS 14 及以上版本",
    warnTitle: "直接拔掉，Mac 就会警告你",
    warn: "拔盘之前要先弹出，每次都得来一遍。用 Clean Your Drive，在菜单栏里点一下就行。",
    warning: { title: "磁盘没有正常推出", body: "请先推出“Travel SSD”再断开连接或将其关闭。", when: "现在" },
    whyTitle: "隐藏文件，顺手清掉",
    why: "Mac 会在 U 盘里留下一些隐藏文件，插到电视或 Windows 电脑上，常常就能看到。勾上这一项，弹出时会一起清掉。",
    whyFine: "默认关闭。访达标签、备注和自定义图标都会保留。",
    demo: { title: "Camera Card", caption: "在电视或 Windows 电脑上看到的样子", dirty: "Mac 留下了 4 个文件", done: "只剩你自己的文件" },
    panel: {
      free: (free, total) => `剩余 ${free}，共 ${total}`, image: "DMG 磁盘映像", thisMac: "本机", imageName: "照片编辑器 安装",
      open: (name) => `在访达中打开“${name}”`, openHint: "在访达中打开", close: "关闭",
      files: { stick: ["爵士", "派对", "自驾", "跑步"], ssd: ["备份", "电影", "照片", "工作"], dmg: ["照片编辑器", "应用程序"], mac: ["应用程序", "资源库", "系统", "用户"] },
      eject: (name) => `弹出“${name}”`, all: "全部弹出", clean: "弹出 U 盘时清掉 Mac 隐藏文件",
      unplug: "%@已弹出，可以拔掉了。", ejected: "%@已弹出。", removed: "清掉了 %@ 个隐藏文件。",
      none: "没有外置盘", noneHint: "U 盘、移动硬盘、存储卡和安装盘会显示在这里。",
      label: "试用 Clean Your Drive 面板", back: "全部插回去", invite: ["换你试试", "随便弹出一个盘"],
    },
    listTitle: "已弹出，放心拔",
    points: ["单独弹出，或者一次全部弹出", "点一下盘就能在访达中打开，右键还可以打开终端", "可以拔时会提示你", "免费，不收集数据"],
    navSupport: "支持", navPrivacy: "隐私", navLabel: "主导航", other: "English", more: "Tao 的其他应用", homeLabel: "Clean Your Drive 首页", skip: "跳到内容",
    supportTitle: "支持", supportDescription: "Clean Your Drive 的常见问题和联系方式。", supportShort: "支持 | Clean Your Drive",
    privacyShort: "隐私政策 | Clean Your Drive", privacyDescription: "Clean Your Drive 不收集任何数据，也不联网。",
  },
};

export const docs = {
  en: {
    contact: "Questions or problems: CONTACT",
    faq: [
      { title: "What does it delete?", body: ["Nothing, unless you turn on removing hidden files. Then it deletes .DS_Store and ._ files as you eject. It never empties the Trash."] },
      { title: "Why are some ._ files still there?", body: ["They hold something worth keeping, such as Finder tags, a comment, a custom icon, or the security mark on a downloaded file."] },
      { title: "How do I open a drive?", body: ["Click its name or icon and it opens in Finder. Right-click it to open it in Terminal instead."] },
      { title: "Where is the menu bar icon?", body: ["A full menu bar can hide it. Open the app again and it appears as a window."] },
      { title: "Why are hidden files still there after I ejected?", body: ["Turn the option on first, then eject from Clean Your Drive, not from Finder. Only exFAT and FAT drives are cleaned."] },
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
    contact: "有问题请发邮件到 CONTACT",
    faq: [
      { title: "会删掉什么？", body: ["默认什么都不删。勾上“弹出 U 盘时清掉 Mac 隐藏文件”后，弹出时会删掉 .DS_Store 和 ._ 文件。废纸篓不会被清空。"] },
      { title: "为什么还有一些 ._ 文件？", body: ["这些文件里存着值得保留的内容，比如访达标签、备注、自定义图标，或者下载文件的安全标记。"] },
      { title: "怎么打开一个盘？", body: ["点它的名称或图标，就会在访达中打开。右键点它，还可以选择在终端中打开。"] },
      { title: "菜单栏里找不到图标？", body: ["菜单栏图标太多时，它可能会被挡住。再打开一次应用，就会显示成一个窗口。"] },
      { title: "弹出后，隐藏文件为什么还在？", body: ["要先勾上清理选项，再从 Clean Your Drive 弹出；从访达弹出不会清理。另外，只有 exFAT 和 FAT 格式的盘才会清理。"] },
    ],
    privacyTitle: "隐私政策",
    privacyUpdated: "最后更新：2026 年 12 月 30 日",
    privacy: [
      "Clean Your Drive 不收集数据，不联网，也没有广告和统计。",
      "如果勾上清理隐藏文件，应用会读取外置盘上的文件名、文件头和附加属性，用来找出这些文件。整个过程都在你的 Mac 上完成。",
      "你的设置只保存在你的 Mac 上。",
      "政策如有变动，会更新在本页。有疑问请发邮件到 CONTACT",
    ],
  },
};
