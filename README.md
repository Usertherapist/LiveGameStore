# LiveGameStore — کتابخانه و ردیاب بازی‌ها

وب‌اپلیکیشن مدرن، مینیمال و **Mobile-First** برای مدیریت کتابخانه شخصی بازی‌های ویدیویی، ثبت امتیاز (۱ تا ۱۰۰)، نشانه‌گذاری علاقه‌مندی‌ها، یادداشت‌نویسی و پیگیری وضعیت تجربه بازی‌ها، با پشتیبانی کامل از **RTL (فارسی / انگلیسی)**، فونت **Vazirmatn** و انیمیشن‌های نرم **GSAP**.

## استک فنی
- **React 19 + Vite + TypeScript**
- **Tailwind CSS** (`darkMode: 'class'`)
- **GSAP + ScrollTrigger** (با مدیریت `gsap.context()` و احترام به `prefers-reduced-motion`)
- **Lucide React**
- **ذخیره‌سازی محلی (`localStorage`)** برای علاقه‌مندی‌ها، امتیازها، وضعیت «در حال انجام»، یادداشت‌ها، پروفایل و تنظیمات

## اجرای محلی

```bash
npm install
npm run dev
```

## بیلد و بررسی کیفیت

```bash
npm run lint
npm run build
```
