/* ============================================================
   NomberProjects — данные сайта / site data.
   Текстовые поля — объекты { ru: "...", en: "..." } (можно и просто строку — тогда одинаково на обоих языках).
   Поля: id, title, tagline, description, status, image, url, accent, links[{label,url,icon}]
   icon: tg | web | gh | bot | mail
   ============================================================ */
window.NOMBER_DATA = {
  projects: [
    {
      id: "obsidian",
      title: "Obsidian Plugins",
      tagline: { ru: "Каталог плагинов для Obsidian", en: "Catalog of Obsidian plugins" },
      description: {
        ru: "Сайт-каталог со всеми моими плагинами для Obsidian: описания, установка, обновления — в одном месте. Сайт уже работает.",
        en: "A catalog site with all my Obsidian plugins: descriptions, installation and updates in one place. The site is live."
      },
      status: { ru: "Работает", en: "Live" },
      image: "assets/obsidian.svg",
      url: "https://nomberobsidian.github.io/",
      accent: "#a77bff",
      links: [ { label: { ru: "Сайт", en: "Website" }, url: "https://nomberobsidian.github.io/", icon: "web" }, { label: { ru: "Канал", en: "Channel" }, url: "https://t.me/NomberObsidian", icon: "tg" }, { label: "GitHub", url: "https://github.com/NOMBER", icon: "gh" } ]
    },
    {
      id: "nombersoftware",
      title: "NomberSoftware",
      tagline: { ru: "Каталог программ и инструментов", en: "Software and tools catalog" },
      description: {
        ru: "Пополняющаяся коллекция настольных приложений, браузерных расширений и инструментов для продуктивности, разработанных NOMBER.",
        en: "A growing collection of desktop applications, browser extensions, and productivity tools developed by NOMBER."
      },
      status: { ru: "Работает", en: "Live" },
      image: "assets/software.svg",
      url: "https://nombersoftware.github.io/",
      accent: "#65dbff",
      links: [
        { label: { ru: "Сайт", en: "Website" }, url: "https://nombersoftware.github.io/", icon: "web" },
        { label: { ru: "Канал", en: "Channel" }, url: "https://t.me/NomberSoftware", icon: "tg" }
      ]
    },
    {
      id: "downgrab",
      title: "DownGrab",
      tagline: { ru: "Ведущий проект · Telegram-бот", en: "Flagship project · Telegram bot" },
      description: {
        ru: "Telegram-бот для скачивания видео с YouTube, Twitter/X и других платформ. Кинул ссылку — забрал видео. Флагман экосистемы DownGrab.",
        en: "A Telegram bot that downloads videos from YouTube, Twitter/X and other platforms. Drop a link — grab the video. The flagship of the DownGrab ecosystem."
      },
      status: { ru: "Работает", en: "Live" },
      image: "assets/downgrab-256.jpg",
      url: "https://downgrab.github.io/",
      accent: "#ff8a2a",
      links: [
        { label: { ru: "Бот", en: "Bot" }, url: "https://t.me/DownGrabBot", icon: "bot" },
        { label: { ru: "Канал", en: "Channel" }, url: "https://t.me/DownGrab", icon: "tg" },
        { label: { ru: "Сайт", en: "Website" }, url: "https://downgrab.github.io/", icon: "web" }
      ]
    },
    {
      id: "injplayground",
      title: "INJ Playground",
      tagline: { ru: "Хаб открытий экосистемы Injective", en: "Injective ecosystem discovery hub" },
      description: {
        ru: "Созданный сообществом хаб открытий: игры, инструменты, творческие проекты и интерактивные форматы вокруг экосистемы Injective.",
        en: "A community-driven discovery hub showcasing games, tools, creative projects, and interactive experiences built around the Injective ecosystem."
      },
      status: { ru: "Выпущено", en: "Released" },
      image: "assets/inj-playground.png",
      url: "https://inj-playground.vercel.app/",
      accent: "#8f7bff",
      links: [
        { label: { ru: "Сайт", en: "Website" }, url: "https://inj-playground.vercel.app/", icon: "web" },
        { label: "X / Twitter", url: "https://x.com/INJPlayground", icon: "x" },
        { label: "Telegram", url: "https://t.me/INJPlayground", icon: "tg" }
      ]
    }
  ],

  /* В разработке. redacted:true — полностью засекреченная карточка */
  wip: [
    { id: "gamestudio", title: { ru: "Игровая студия", en: "Game studio" }, tagline: { ru: "Прототипы игр уже готовятся", en: "Game prototypes in the works" }, status: { ru: "В разработке", en: "In development" } },
    { id: "nfeducation", title: "NF Education", status: { ru: "В разработке", en: "In development" } },
    { id: "dreamvault", title: "DreamVault", status: { ru: "В разработке", en: "In development" } },
    { id: "musicvault", title: "MusicVault", status: { ru: "В разработке", en: "In development" } },
    { id: "nfmorningnews", title: "NF Morning News", status: { ru: "В разработке", en: "In development" } },
    { id: "x1", redacted: true },
    { id: "x2", redacted: true },
    { id: "x3", redacted: true }
  ],

  communities: [
    {
      id: "criticssteam",
      title: { ru: "Критики Steam", en: "Critics Steam" },
      tagline: { ru: "Пост-ироничное сообщество", en: "Post-ironic community" },
      description: {
        ru: "Передовое по контенту пост-ироничное сообщество с мемами и всем про экосистему Steam. Есть канал в Telegram и свой сайт.",
        en: "A content-first post-ironic community with memes and everything about the Steam ecosystem. Has a Telegram channel and its own website."
      },
      badge: { ru: "CIS · на русском языке", en: "CIS · Russian-language" },
      status: { ru: "Работает", en: "Live" },
      image: "assets/criticssteam.webp",
      url: "https://criticssteam.github.io/",
      links: [ { label: { ru: "Сайт", en: "Website" }, url: "https://criticssteam.github.io/", icon: "web" }, { label: { ru: "Канал", en: "Channel" }, url: "https://t.me/criticssteam", icon: "tg" } ]
    },
    {
      id: "surrealizmy",
      title: { ru: "Сюрреализмы", en: "Surrealizmy" },
      tagline: { ru: "Авторская сюрреалистическая вселенная", en: "An original surreal universe" },
      description: {
        ru: "Авторская сюрреалистическая вселенная, которую я создаю с 2020 года. Мир необычных явлений, загадочных локаций, вымышленных архивов и историй, стирающих границы между реальностью и воображением.",
        en: "An original surreal universe I've been building since 2020. A world of strange phenomena, mysterious locations, fictional archives, and stories that blur the boundaries between reality and imagination."
      },
      badge: { ru: "Авторская вселенная · Творческий проект", en: "Fictional universe · Creative project" },
      status: { ru: "Работает", en: "Live" },
      image: "assets/surrealizmy.svg",
      url: "https://surrealizmy.github.io/",
      accent: "#cf8b5d",
      links: [
        { label: { ru: "Сайт", en: "Website" }, url: "https://surrealizmy.github.io/", icon: "web" },
        { label: "Telegram", url: "https://t.me/Surrealizmy", icon: "tg" },
        { label: "YouTube", url: "https://youtube.com/@Surrealizmy", icon: "yt" }
      ]
    }
  ],

  /* Архив — проекты сохранения цифрового наследия. */
  archive: [
    {
      id: "teamjudy",
      title: { ru: "Клуб Джуди | Cyberpunk 2077", en: "TEAM JUDY | Cyberpunk 2077" },
      tagline: { ru: "Digital Heritage Project", en: "Digital Heritage Project" },
      status: { ru: "Засекречено", en: "Classified" },
      accent: "#d9b36c"
    },
    {
      id: "lecorsamafia",
      title: "Le Corsa Mafia",
      tagline: { ru: "Digital Heritage Project", en: "Digital Heritage Project" },
      status: { ru: "В разработке", en: "In development" },
      accent: "#d9b36c"
    }
  ]
};
