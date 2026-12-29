export const site = "https://cleanyourdrive.taotao.au";
/** The number in the App Store address, once the app is live. */
export const appStoreId = null;

export const home = {
  en: {
    title: "Clean Your Drive: remove .DS_Store and ._ files, then eject",
    description: "A free macOS menu bar app that removes the hidden files a Mac leaves on USB sticks, external disks and memory cards, then ejects the drive.",
    h1: "Eject your drive without the Mac leftovers",
    lede: "Use a USB stick or memory card on a Mac and it picks up hidden files like .DS_Store and ._IMG_4100.JPG. TVs, cameras and Windows PCs often show them. Clean Your Drive clears them out from your menu bar, then ejects the drive.",
    soon: "Coming soon to the Mac App Store",
    get: "Download on the Mac App Store",
    fine: "Free. Needs macOS 14 or later, on Apple silicon or Intel.",
    demo: { title: "Camera Card", caption: "What another device shows", clean: "Clean 4 files, 18 KB", undo: "Put them back", dirty: "7 files, 4 of them left by a Mac", done: "Only your files are left" },
    reviewTitle: "You see the list first",
    review: ["Nothing is deleted until you have seen what was found, how much space it takes and which files it is. Untick anything you want to keep."],
    kindsTitle: "What it looks for",
    kindsHead: ["Found on the drive", "What it is", "Ticked for you"],
    kinds: [
      [".DS_Store", "Window size and icon positions of a folder. Finder makes a new one when it needs it.", "Yes"],
      ["._ files with no original", "Extra details macOS kept for a file that is gone.", "Yes"],
      ["._ files with an original", "Can hold Finder tags or a custom icon for a file that is still there.", "No"],
      ["The drive’s Trash", "Files you deleted from the drive that still take up space.", "No"],
    ],
    autoTitle: "Clean a drive each time you eject it",
    auto: ["Turn it on for the drives you carry around. Each time you eject one from the menu bar, it is cleaned first. You choose in Settings which kinds of files go.", "If cleaning runs into a problem, the drive is ejected anyway."],
    privateTitle: "It stays on your Mac",
    private: ["Clean Your Drive makes no network connections and collects nothing. macOS asks you to allow access the first time you clean a drive, once per drive. Time Machine backups are left alone."],
    navSupport: "Support", navPrivacy: "Privacy", navLabel: "Main", other: "中文", more: "More apps by Tao", homeLabel: "Clean Your Drive home", skip: "Skip to content",
    supportTitle: "Clean Your Drive support", supportDescription: "How to use Clean Your Drive, answers to common questions, and how to get help.", supportShort: "Support | Clean Your Drive",
    privacyShort: "Privacy policy | Clean Your Drive", privacyDescription: "Clean Your Drive collects no data and makes no network connections.",
    panelAlt: "The Clean Your Drive panel listing what it found on a drive, with sizes and a Delete button",
    autoAlt: "Two external drives in the Clean Your Drive panel, both set to be cleaned before ejecting",
  },
  zh: {
    title: "Clean Your Drive：清掉 .DS_Store 和 ._ 文件，再弹出硬盘",
    description: "免费的 macOS 菜单栏应用，清掉 Mac 留在 U 盘、移动硬盘和存储卡上的隐藏文件，再把硬盘弹出。",
    h1: "弹出硬盘前，清掉 Mac 留下的文件",
    lede: "U 盘或存储卡在 Mac 上用过，就会多出 .DS_Store、._IMG_4100.JPG 这类隐藏文件，插到电视、相机或 Windows 电脑上常常会显示出来。Clean Your Drive 在菜单栏里帮你清掉它们，再把硬盘弹出。",
    soon: "即将上架 Mac App Store",
    get: "从 Mac App Store 下载",
    fine: "免费。需要 macOS 14 或更新版本，Apple 芯片和 Intel 芯片都能用。",
    demo: { title: "Camera Card", caption: "插到别的设备上看到的", clean: "清理 4 个文件，18 KB", undo: "放回去", dirty: "其中 4 个是 Mac 留下的", done: "只剩你自己的文件" },
    reviewTitle: "先看清单，再删除",
    review: ["找到了什么、占多大空间、具体是哪些文件，都会先列给你看，你点了删除才会动手。想留下的，取消勾选就行。"],
    kindsTitle: "会找哪些文件",
    kindsHead: ["硬盘上的文件", "是什么", "默认勾选"],
    kinds: [
      [".DS_Store", "文件夹的窗口大小和图标位置，访达需要时会重新生成。", "是"],
      ["原文件已不在的 ._ 文件", "macOS 为某个文件另存的附加信息，而那个文件已经没了。", "是"],
      ["原文件还在的 ._ 文件", "可能存着那个文件的访达标签或自定义图标。", "否"],
      ["硬盘上的废纸篓", "你从这块硬盘删除、但仍占着空间的文件。", "否"],
    ],
    autoTitle: "每次弹出前自动清理",
    auto: ["给经常带着走的硬盘打开这个选项，以后每次从菜单栏弹出，都会先清理一遍。要清哪几类文件，在设置里选。", "清理时万一出了问题，硬盘照样会弹出。"],
    privateTitle: "只在你的 Mac 上运行",
    private: ["Clean Your Drive 不联网，也不收集任何数据。第一次清理某块硬盘时，macOS 会请你允许访问，每块硬盘只需一次。时间机器的备份不会动。"],
    navSupport: "支持", navPrivacy: "隐私", navLabel: "主导航", other: "English", more: "Tao 的其他应用", homeLabel: "Clean Your Drive 首页", skip: "跳到内容",
    supportTitle: "Clean Your Drive 支持", supportDescription: "Clean Your Drive 的使用方法、常见问题和联系方式。", supportShort: "支持 | Clean Your Drive",
    privacyShort: "隐私政策 | Clean Your Drive", privacyDescription: "Clean Your Drive 不收集任何数据，也不联网。",
    panelAlt: "Clean Your Drive 面板，列出在硬盘上找到的文件、大小和删除按钮",
    autoAlt: "Clean Your Drive 面板里的两块外接硬盘，都打开了弹出前自动清理",
  },
};

export const docs = {
  en: {
    requirement: "Needs macOS 14 or later. Works on Apple silicon and Intel Macs.",
    howTitle: "How to use it",
    how: [
      "Click the drive icon in the menu bar to see your external drives and their free space.",
      "Click “Clean…” next to a drive. The first time, macOS asks you to allow access to it.",
      "Check the list, tick what you want removed, and click “Delete”.",
      "Click the eject button when you are done.",
    ],
    faqTitle: "Common questions",
    faq: [
      {
        title: "What are .DS_Store and ._ files?",
        body: [
          "Finder keeps the window size and icon positions of a folder in a file called .DS_Store. On drives formatted as ExFAT or FAT32, macOS also stores extra details about a file, such as Finder tags, in a second file whose name starts with ._",
          "Finder hides both on a Mac. Windows PCs, TVs, car stereos and cameras often show them.",
        ],
      },
      {
        title: "Can cleaning remove something I need?",
        body: [
          "By default only .DS_Store files and ._ files whose original is gone are ticked. A ._ file that still has its original can hold tags or a custom icon, so it is listed separately and stays unless you tick it. The drive’s Trash is also left alone unless you tick it.",
          "Files are deleted right away and do not go to the Trash.",
        ],
      },
      {
        title: "Why do .DS_Store files come back?",
        body: ["Finder makes a new one when you open or change a folder on the drive. Turn on “Clean before ejecting from this app” for that drive to remove them each time you eject it here."],
      },
      {
        title: "I ejected the drive in Finder and it was not cleaned",
        body: ["Cleaning before ejecting only happens when you eject the drive from Clean Your Drive."],
      },
      {
        title: "I cannot find the menu bar icon",
        body: ["A crowded menu bar or the notch can hide it. Open Clean Your Drive again from Applications and it appears as a window."],
      },
      {
        title: "My Time Machine drive is not cleaned",
        body: ["That is on purpose. The app leaves Time Machine backups untouched."],
      },
      {
        title: "It says the drive is still in use",
        body: ["Another app has a file open on the drive. Close it and eject again. When macOS says which app it is, the message names it."],
      },
    ],
    contactTitle: "Get help",
    contact: "Write to CONTACT with your macOS version and what happened. I read every message.",
    privacyTitle: "Clean Your Drive privacy policy",
    privacyUpdated: "Last updated: 30 December 2026",
    privacy: [
      { title: "No data collected", body: ["Clean Your Drive does not collect, store or send any personal data. It makes no network connections and contains no analytics, ads or third-party code."] },
      { title: "What it reads and deletes", body: ["The app reads the names, sizes and headers of files on the external drives you choose, and deletes the files you select. If you turn on cleaning before ejecting, it deletes the kinds of files you picked in Settings. All of this happens on your Mac."] },
      { title: "What it keeps on your Mac", body: ["The app remembers which drives you allowed it to access, which of them to clean before ejecting, and which kinds of files to remove. This stays on your Mac."] },
      { title: "Changes", body: ["If this policy changes, the new version will be posted on this page with a new date."] },
      { title: "Questions", body: ["Write to CONTACT."] },
    ],
  },
  zh: {
    requirement: "需要 macOS 14 或更新版本，Apple 芯片和 Intel 芯片的 Mac 都能用。",
    howTitle: "怎么用",
    how: [
      "点菜单栏里的硬盘图标，查看外接硬盘和剩余空间。",
      "点硬盘旁边的“清理…”。第一次清理某个硬盘时，macOS 会请你允许访问。",
      "看一遍列表，勾选要删的，再点“删除”。",
      "用完点弹出按钮。",
    ],
    faqTitle: "常见问题",
    faq: [
      {
        title: ".DS_Store 和 ._ 文件是什么？",
        body: [
          "访达把文件夹的窗口大小和图标位置记在一个叫 .DS_Store 的文件里。在 ExFAT 或 FAT32 格式的硬盘上，macOS 还会把文件的附加信息（比如访达标签）另存成一个以 ._ 开头的文件。",
          "在 Mac 上访达会把它们藏起来，Windows 电脑、电视、车机和相机则常常会显示出来。",
        ],
      },
      {
        title: "会不会删掉有用的东西？",
        body: [
          "默认只勾选 .DS_Store，以及原文件已经不在了的 ._ 文件。原文件还在的 ._ 文件可能存着标签或自定义图标，会单独列出，你不勾选就不会删。硬盘上的废纸篓也一样。",
          "文件会直接删除，不进废纸篓。",
        ],
      },
      {
        title: ".DS_Store 为什么又出现了？",
        body: ["在访达里打开或改动硬盘上的文件夹时，访达会重新生成它。给这个硬盘打开“从本应用弹出前自动清理”，每次从这里弹出时都会清掉。"],
      },
      {
        title: "在访达里弹出硬盘，为什么没有清理？",
        body: ["只有从 Clean Your Drive 里弹出时，才会先自动清理。"],
      },
      {
        title: "找不到菜单栏图标",
        body: ["菜单栏太挤，或者被刘海挡住时，图标会看不见。从“应用程序”里再打开一次 Clean Your Drive，它会以窗口形式出现。"],
      },
      {
        title: "时间机器备份盘为什么不能清理？",
        body: ["这是有意的，应用不会碰时间机器的备份。"],
      },
      {
        title: "提示硬盘正在使用",
        body: ["有别的应用打开了硬盘上的文件。关掉文件再弹出即可。如果 macOS 说明了是哪个应用，提示里会写出来。"],
      },
    ],
    contactTitle: "需要帮助",
    contact: "写信到 CONTACT，告诉我你的 macOS 版本和遇到的情况，每封我都会看。",
    privacyTitle: "Clean Your Drive 隐私政策",
    privacyUpdated: "最后更新：2026 年 12 月 30 日",
    privacy: [
      { title: "不收集数据", body: ["Clean Your Drive 不收集、不保存、也不发送任何个人数据。它不联网，不含统计、广告或第三方代码。"] },
      { title: "读取和删除什么", body: ["应用会读取你所选外接硬盘上文件的名称、大小和文件头，并删除你勾选的文件。如果打开了弹出前自动清理，它会删除你在设置里选定的几类文件。这些都在你的 Mac 上完成。"] },
      { title: "在你的 Mac 上保存什么", body: ["应用会记住你允许它访问哪些硬盘、哪些硬盘要在弹出前清理，以及要删除哪几类文件。这些信息只留在你的 Mac 上。"] },
      { title: "政策变更", body: ["如果政策有变，新版本会发布在本页，并更新日期。"] },
      { title: "有疑问", body: ["请写信到 CONTACT。"] },
    ],
  },
};
