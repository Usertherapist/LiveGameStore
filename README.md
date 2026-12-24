# LiveGameStore — کتابخانه شخصی و ردیاب بازی‌ها (Game Library & Tracker)

وب‌اپلیکیشن مدرن، مینیمال و **Mobile-First** برای مدیریت کتابخانه شخصی بازی‌های ویدیویی، امتیازدهی (۱ تا ۱۰۰)، نشانه‌گذاری علاقه‌مندی‌ها، پیگیری وضعیت تجربه و یادداشت‌نویسی — با پشتیبانی کامل از **RTL (فارسی پیش‌فرض + انگلیسی)**، فونت **Vazirmatn** و انیمیشن‌های نرم **GSAP**.

- **لینک لایو (Vercel):** https://livegamestore.vercel.app
- **ریپازیتوری GitHub:** https://github.com/Usertherapist/LiveGameStore
- **شاخه اصلی و دیپلوی خودکار:** `main` (پروژه Vercel به این ریپازیتوری متصل است و هر `push` روی `main` به‌صورت خودکار بیلد و منتشر می‌شود)

---

## ۱. داستان پروژه تا اینجا (Context & Status برای ایجنت / توسعه‌دهنده جدید)

این پروژه از صفر بر اساس سند مشخصات فنی **Game Library & Tracker** ساخته و به نسخه Production-ready رسیده است:

1. **اسکفولد و زیرساخت:** ایجاد پروژه با Vite + React + TypeScript، پیکربندی Tailwind CSS v3 با `darkMode: 'class'`، فونت فارسی `Vazirmatn` و اسکریپت جلوگیری از فلش تم (FOUC-prevention) در `index.html`.
2. **طراحی بصری و دارایی‌ها:** ساخت ۸ کاور اختصاصی محلی در `public/covers/` (۳ کاور هنری تولیدشده با فرمت `.jpg` و ۵ پوستر وکتور اتمسفریک دست‌ساز با فرمت `.svg`) به همراه `public/favicon.svg` — بدون هیچ لینک تصویر خارجی یا Placeholder.
3. **لایه داده و دوزبانه (FA/EN + تقویم شمسی):** پیاده‌سازی `useGameStore` با ذخیره‌سازی کامل در `localStorage`، همگام‌سازی بین تب‌های مرورگر (`storage` event)، تغییر زنده جهت صفحه (`rtl`/`ltr`) و فرمت تاریخ هجری شمسی (`fa-IR-u-ca-persian`).
4. **پیاده‌سازی کامل ۴ نما + ناوبری پایین:**
   - صفحه اصلی (`HomeView`) + اسلایدر اسنپ (`HeroCarousel`)
   - صفحه اختصاصی بازی (`GameDetailView`)
   - صفحه تنظیمات (`SettingsView`)
   - صفحه پروفایل (`ProfileView`)
   - نوار ناوبری پایین ۳ تب (`BottomNav`)
5. **انیمیشن‌های GSAP و دسترسی‌پذیری:** تمام انیمیشن‌های ورود صفحه، `ScrollTrigger`، جابجایی تب‌ها و میکرو-اینتراکشن قلب (`HeartButton`) داخل `gsap.context()` مدیریت شده و به `prefers-reduced-motion` احترام می‌گذارند.
6. **تست، لینت و دیپلوی:**
   - بررسی شده با `npm run lint` (`oxlint`: **0 warnings, 0 errors**) و `npm run build` (`tsc -b && vite build`).
   - تست عملی رابط کاربری در مرورگر (جستجو، کاروسل، جزئیات بازی، ثبت امتیاز و یادداشت، Dark Mode، آمار زنده پروفایل).
   - پوش روی `Usertherapist/LiveGameStore` (`main`) و دیپلوی روی `https://livegamestore.vercel.app`.

---

## ۲. استک فنی (Tech Stack)

| بخش | فناوری / نسخه |
| --- | --- |
| فریم‌ورک | React 19 + TypeScript + Vite 8 |
| استایل‌دهی | Tailwind CSS v3.4 (`darkMode: 'class'`) + PostCSS |
| انیمیشن | `gsap` + `gsap/ScrollTrigger` |
| آیکون‌ها | `lucide-react` |
| فونت | `Vazirmatn` (Google Fonts) |
| لینتر | `oxlint` (`npm run lint`) |
| ذخیره‌سازی | `localStorage` (کلید: `livegamestore_v1`) |
| میزبانی | Vercel (`vercel.json` با Rewrite استاندارد SPA) |

---

## ۳. ساختار فایل‌ها و مسئولیت هر فایل

```text
LiveGameStore/
├── index.html                        # تنظیمات پیش‌فرض dir="rtl" lang="fa"، فونت Vazirmatn، متای SEO و اسکریپت FOUC تم
├── tailwind.config.js                # darkMode: 'class'، فونت Vazirmatn، توکن‌های رنگ و سایه
├── postcss.config.js                 # پلاگین‌های Tailwind و Autoprefixer
├── vercel.json                       # تنظیمات Vite + SPA rewrite برای Vercel
├── public/
│   ├── favicon.svg                   # آیکون اختصاصی سایت
│   └── covers/                       # ۸ کاور محلی بازی‌ها (۳ فایل .jpg + ۵ فایل .svg)
└── src/
    ├── main.tsx                      # نقطه ورود React
    ├── index.css                     # لایه‌های Tailwind، متغیر اندازه فونت، استایل carousel-track و reduced-motion
    ├── types.ts                      # تایپ‌های TypeScript (Game, GameUserData, AppSettings, UserProfile, ActivityItem, ...)
    ├── App.tsx                       # شِل مرکزی موبایل‌فرست (max-w-[430px])، سوییچ صفحات و انیمیشن انتقال GSAP
    ├── data/
    │   └── games.ts                  # کاتالوگ ۸ بازی (فارسی/انگلیسی) + پالت‌های آواتار پروفایل (AVATAR_PRESETS)
    ├── utils/
    │   └── i18n.ts                   # دیکشنری کامل UI_TEXT (fa/en)، برچسب ژانرها، فرمت اعداد و تاریخ شمسی/میلادی
    ├── hooks/
    │   └── useGameStore.ts           # هوک اصلی state + localStorage، اعمال تم/زبان/اندازه فونت روی <html>، بکاپ JSON و ریست
    └── components/
        ├── BottomNav.tsx             # ناوبری ثابت پایین با ۳ تب (خانه، تنظیمات، پروفایل) و نشانگر متحرک GSAP
        ├── HeartButton.tsx           # دکمه قلب علاقه‌مندی با انیمیشن Pop کشسانی GSAP (scale: 1 -> 1.32 -> 1)
        ├── HeroCarousel.tsx          # اسلایدر افقی با scroll-snap-x، دکمه‌های قبلی/بعدی و نقاط صفحه‌بندی دسترس‌پذیر
        ├── HomeView.tsx              # صفحه خانه (جستجوی زنده، کاروسل، ریل پوستر، مقاله ویژه، ژانر، Bento Grid، علاقه‌مندی‌ها)
        ├── GameDetailView.tsx        # صفحه جزئیات بازی (امتیاز ۱–۱۰۰، قلب، کاور 4:5، اطلاعات، وضعیت تجربه، یادداشت‌ها)
        ├── SettingsView.tsx          # صفحه تنظیمات (Dark Mode، اندازه فونت، زبان، تاریخ شمسی، اعلان‌ها، بکاپ/ریست، درباره)
        └── ProfileView.tsx           # صفحه پروفایل (ویرایش آواتار، ۳ کارت آمار زنده، فرم مشخصات، فعالیت‌های اخیر)
```

---

## ۴. جزئیات معماری و قراردادهای مهم (برای ایجنت بعدی)

### ۴.۱. ساختار ذخیره‌سازی (`localStorage`)
تمام وضعیت کاربر زیر یک کلید واحد ذخیره می‌شود:
- **کلید:** `livegamestore_v1`
- **ساختار (`PersistedState` در `src/types.ts`):**
  - `userGames: Record<string, GameUserData>` — برای هر بازی: `favorite`، `score` (`1..100 | null`)، `status` (`'playing' | 'finished'`)، `notes[]`، `updatedAt`.
  - `profile: UserProfile` — `displayName`، `handle`، `email`، `bio`، `avatarId`.
  - `settings: AppSettings` — `theme` (`'light' | 'dark'`)، `fontSize` (`'small' | 'medium' | 'large'`)، `language` (`'fa' | 'en'`)، `jalaliDates` (`boolean`)، `notifications`، `publicProfile`.
  - `activities: ActivityItem[]` — تا ۲۰ فعالیت اخیر برای نمایش در صفحه پروفایل.
- **نکته مهم:** اگر ساختار `PersistedState` را در آینده تغییر دادید، مقادیر پیش‌فرض در تابع `loadState()` داخل `src/hooks/useGameStore.ts` به‌صورت ایمن با `DEFAULT_STATE` ادغام (merge) می‌شوند تا کاربران قدیمی دچار کرش نشوند.

### ۴.۲. قوانین طراحی و UI/UX
- **قاب موبایل‌فرست:** اپلیکیشن در `src/App.tsx` داخل کانتینر مرکزی `max-w-[430px]` نمایش داده می‌شود تا در دسکتاپ نیز ظاهر شیک اپلیکیشن موبایل حفظ شود.
- **پالت رنگی:** رنگ‌های خنثی با کنتراست بالا (روشن: `#F7F7F8` / `#FFFFFF`، تیره: `#0B0F17` / `#131926`) و رنگ قرمز (`rose-600` / `#E11D48`) **صرفاً** برای آیکون قلب و نشانگرهای تأکید.
- **چیدمان کارت پوستر (`HomeView.tsx`):**
  - نسبت تصویر: `aspect-[3/4]`
  - پایین سمت **راست**: دکمه قلب علاقه‌مندی
  - پایین سمت **چپ**: امتیاز کاربر (در صورت ثبت، مثل `96/100`)
- **چیدمان صفحه جزئیات (`GameDetailView.tsx`):**
  - ردیف بالای کاور: سمت **راست** باکس امتیاز ۱ تا ۱۰۰، سمت **چپ** دکمه قلب.
  - کاور مرکزی بزرگ با نسبت `aspect-[4/5]`.

### ۴.۳. نکات GSAP و لینتر (`oxlint`)
- هر انیمیشن GSAP باید داخل `gsap.context(() => { ... }, containerRef)` اجرا شده و در cleanup (`return () => ctx.revert()`) پاک‌سازی شود.
- پیش از اجرای انیمیشن‌ها، `window.matchMedia('(prefers-reduced-motion: reduce)').matches` بررسی می‌شود.
- **نکته لینتر:** `oxlint` قانون `react(set-state-in-effect)` را فعال دارد. برای ریست شدن استیت داخلی `GameDetailView` هنگام تغییر بازی، از `key={selectedGame.id}` در `App.tsx` استفاده شده تا نیازی به `setState` داخل `useEffect` نباشد.

---

## ۵. دستورات اجرا و توسعه

```bash
# نصب وابستگی‌ها
npm install

# اجرای سرور توسعه محلی
npm run dev

# بررسی لینت (باید 0 warning و 0 error باشد)
npm run lint

# تایپ‌چک TypeScript و بیلد نهایی Production
npm run build

# پیش‌نمایش بیلد نهایی
npm run preview
```

---

## ۶. نحوه افزودن بازی جدید به کاتالوگ

1. تصویر کاور را در `public/covers/` قرار دهید (پیشنهاد: نسبت `3:4`).
2. یک آبجکت جدید با تایپ `Game` به آرایه `GAMES_CATALOG` در `src/data/games.ts` اضافه کنید (`titleFa`, `titleEn`, `developerFa`, `developerEn`, `genre`, `releaseYear`, `summaryFa`, `summaryEn`, `cover`, `platforms`, `criticScore`).
3. اگر می‌خواهید در اسلایدر بالای صفحه نمایش داده شود، `featured: true` و `heroTaglineFa` / `heroTaglineEn` را تنظیم کنید.

---

## ۷. ایده‌های آماده برای مراحل بعدی توسعه (Roadmap)

در صورت ادامه پروژه در سشن‌های بعدی، گزینه‌های پیشنهادی زیر کاملاً با معماری فعلی سازگارند:
- اتصال به API واقعی بازی‌ها (مثل RAWG یا IGDB) برای جستجوی آنلاین و افزودن بازی دلخواه به کتابخانه.
- افزودن احراز هویت و همگام‌سازی ابری (مثلاً Firebase Auth + Firestore یا Supabase) جایگزین یا مکمل `localStorage`.
- پشتیبانی از Import فایل JSON بکاپ (در حال حاضر Export JSON در صفحه تنظیمات فعال است).
- افزودن URL Routing (مثلاً `/game/:id`, `/settings`, `/profile`) برای امکان اشتراک‌گذاری لینک مستقیم هر بازی.
- افزودن PWA (`manifest.webmanifest` + Service Worker) برای نصب روی موبایل.
