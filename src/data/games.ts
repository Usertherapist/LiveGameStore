import type { Game } from '../types';

export const GAMES_CATALOG: Game[] = [
  {
    id: 'ash-horizon',
    titleFa: 'سایه اِلدن: افق خاکستر',
    titleEn: 'Shadow of Elden: Ash Horizon',
    developerFa: 'استودیو فرام‌سافتور',
    developerEn: 'FromSoftware',
    genre: 'rpg',
    releaseYear: 2025,
    summaryFa:
      'سفری نفس‌گیر در سرزمین‌های سوخته و معابد باستانی زیر خورشیدگرفتگی ابدی. با سیستم مبارزه عمیق، جهان باز پررمزوراز و باس‌فایت‌هایی که هرکدام روایتی حماسی دارند.',
    summaryEn:
      'A breathtaking journey across scorched kingdoms and ancient temples beneath an eternal eclipse, featuring deep combat, intricate open-world exploration, and unforgettable boss encounters.',
    cover: '/covers/cover_ash_horizon.jpg',
    heroTaglineFa: 'حماسه‌ای تاریک در سرزمین درخت زرین',
    heroTaglineEn: 'A dark epic beneath the shattered golden tree',
    featured: true,
    platforms: ['PS5', 'PC', 'Xbox Series X'],
    criticScore: 96,
  },
  {
    id: 'silk-song',
    titleFa: 'شوالیه توخالی: نغمه ابریشم',
    titleEn: 'Hollow Knight: Silksong',
    developerFa: 'تیم چری',
    developerEn: 'Team Cherry',
    genre: 'indie',
    releaseYear: 2025,
    summaryFa:
      'در قلمرویی پر از ناقوس‌های معلق و غارهای درخشان، با سرعت و چابکی بی‌نظیر مسیر خود را به سوی قله باز کنید. موسیقی ارکسترال و طراحی دستی هر قاب، این اثر را بی‌بدیل کرده است.',
    summaryEn:
      'Ascend a haunted kingdom of hanging bells and luminous caverns with razor-sharp acrobatic combat, hand-drawn animation, and a hauntingly rich orchestral score.',
    cover: '/covers/cover_silk_song.jpg',
    heroTaglineFa: 'رقص تیغ و ابریشم در غارهای زنگوله‌ای',
    heroTaglineEn: 'Acrobatic mastery through haunted bell caverns',
    featured: true,
    platforms: ['PC', 'Switch 2', 'PS5'],
    criticScore: 95,
  },
  {
    id: 'neon-echo',
    titleFa: 'پژواک نئون ۲۰۹۹',
    titleEn: 'Neon Echo 2099',
    developerFa: 'استودیو ناکترن',
    developerEn: 'Nocturne Works',
    genre: 'action',
    releaseYear: 2024,
    summaryFa:
      'در کلان‌شهری باران‌زده و مه‌آلود، ردپای یک خاطره دزدیده‌شده را دنبال کنید. اکشن تاکتیکی سریع، نورپردازی سینمایی و تصمیم‌هایی که سرنوشت شهر را رقم می‌زنند.',
    summaryEn:
      'Track a stolen memory across a rain-drenched brutalist metropolis. Fast-paced tactical action, cinematic noir lighting, and branching choices that reshape the city.',
    cover: '/covers/cover_neon_echo.jpg',
    heroTaglineFa: 'اکشن نوآر در خیابان‌های باران‌خورده آینده',
    heroTaglineEn: 'Tactical noir action in a rain-soaked future',
    featured: true,
    platforms: ['PC', 'PS5'],
    criticScore: 91,
  },
  {
    id: 'red-sands',
    titleFa: 'کوچ‌نشین شن‌های سرخ',
    titleEn: 'Red Sands Nomad',
    developerFa: 'واحه اینتراکتیو',
    developerEn: 'Oasis Interactive',
    genre: 'adventure',
    releaseYear: 2024,
    summaryFa:
      'ماجراجویی شاعرانه و آرام در دل تپه‌های شنی سرخ و ویرانه‌های سنگی فراموش‌شده. بدون دیالوگ اضافه، تنها با موسیقی، باد و معماری شگفت‌انگیز روایت می‌شود.',
    summaryEn:
      'A poetic, wordless pilgrimage across terracotta dunes and colossal stone monoliths—told purely through wind, sand physics, architecture, and an evocative soundtrack.',
    cover: '/covers/cover_red_sands.svg',
    platforms: ['PS5', 'PC', 'iOS'],
    criticScore: 93,
  },
  {
    id: 'northern-blade',
    titleFa: 'تیغه شمال: راگناروک',
    titleEn: 'Northern Blade: Ragnarok',
    developerFa: 'استودیو والکیری',
    developerEn: 'Valkyrie Studio',
    genre: 'action',
    releaseYear: 2023,
    summaryFa:
      'نبردی سنگین و حماسی در کوهستان‌های یخ‌زده شمال. طراحی دوربین تک‌شات، ضربات پرقدرت و رابطه‌ای عمیق میان شخصیت‌ها تجربه‌ای سینمایی خلق کرده است.',
    summaryEn:
      'Heavy, visceral combat across frozen Nordic peaks. Seamless one-shot camera direction and deeply human storytelling elevate every clash.',
    cover: '/covers/cover_northern_blade.svg',
    platforms: ['PS5', 'PC'],
    criticScore: 94,
  },
  {
    id: 'starlight-chronicle',
    titleFa: 'وقایع‌نگاری اخترتاب',
    titleEn: 'Starlight Chronicle',
    developerFa: 'آسترال فورج',
    developerEn: 'Astral Forge',
    genre: 'rpg',
    releaseYear: 2026,
    summaryFa:
      'نقش‌آفرینی نوبتی در کهکشانی از ایستگاه‌های مداری و سیارات اقیانوسی. تیم خود را بسازید، روابط میان همراهان را شکل دهید و راز خاموشی ستارگان را کشف کنید.',
    summaryEn:
      'A turn-based sci-fi RPG spanning orbital citadels and oceanic worlds. Assemble your crew, forge deep bonds, and uncover why the constellations are fading.',
    cover: '/covers/cover_starlight.svg',
    platforms: ['PC', 'PS5', 'Xbox Series X'],
    criticScore: 90,
  },
  {
    id: 'paper-lantern',
    titleFa: 'فانوس کاغذی و باران',
    titleEn: 'Paper Lantern & Rain',
    developerFa: 'کوتو گیمز',
    developerEn: 'Koto Games',
    genre: 'indie',
    releaseYear: 2025,
    summaryFa:
      'معماهای محیطی ظریف در کوچه‌های شبانه یک روستای قدیمی زیر باران بهاری. هر فانوس روشن‌شده قطعه‌ای از خاطرات گذشته را زنده می‌کند.',
    summaryEn:
      'Gentle environmental puzzles set in rain-kissed lantern alleys of an old mountain village. Every lit lantern awakens a forgotten memory.',
    cover: '/covers/cover_paper_lantern.svg',
    platforms: ['PC', 'Switch 2', 'Mac'],
    criticScore: 89,
  },
  {
    id: 'silent-abyss',
    titleFa: 'غواص ژرفای خاموش',
    titleEn: 'Silent Abyss Diver',
    developerFa: 'دیپ‌بلو لب',
    developerEn: 'DeepBlue Lab',
    genre: 'adventure',
    releaseYear: 2024,
    summaryFa:
      'کاوش در اعماق اقیانوس ناشناخته با زیردریایی کوچک و نور پروژکتور. کشف موجودات زیست‌تاب و بقایای تمدن‌های غرق‌شده در سکوتی مرموز.',
    summaryEn:
      'Explore an uncharted oceanic trench armed only with a compact bathysphere and floodlights, uncovering bioluminescent life and sunken ruins.',
    cover: '/covers/cover_silent_abyss.svg',
    platforms: ['PC', 'PS5'],
    criticScore: 88,
  },
];

export const AVATAR_PRESETS = [
  { id: 'crimson', label: 'Crimson', bg: 'from-rose-600 to-rose-800', initials: 'آر' },
  { id: 'slate', label: 'Slate', bg: 'from-zinc-700 to-zinc-900', initials: 'آر' },
  { id: 'navy', label: 'Navy', bg: 'from-slate-700 to-indigo-950', initials: 'آر' },
  { id: 'emerald', label: 'Emerald', bg: 'from-emerald-700 to-teal-900', initials: 'آر' },
  { id: 'amber', label: 'Amber', bg: 'from-amber-600 to-orange-800', initials: 'آر' },
];
