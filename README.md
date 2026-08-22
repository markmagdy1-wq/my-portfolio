# My Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion + Decap CMS (GitHub backend, self-hosted OAuth proxy).

## تشغيل محلي
```bash
npm install
npm run dev
```

## هيكل المشروع
```
my-portfolio/
├── api/                    # GitHub OAuth proxy (Vercel Serverless Functions)
│   ├── auth.js
│   └── callback.js
├── public/
│   └── admin/               # صفحة /admin (Decap CMS)
│       ├── index.html
│       └── config.yml       # عدّل repo: و base_url: هنا بعد أول Deploy
├── src/
│   ├── content/projects/    # ملفات JSON اللي بيولدها الـ CMS
│   ├── data/projects.js     # بيقرأ كل ملفات المشاريع تلقائي
│   ├── App.jsx               # الصفحة الرئيسية (نسخة مبدئية — التصميم النهائي جاي)
│   ├── main.jsx
│   └── index.css
├── package.json
└── vite.config.js
```

## خطوات النشر (Deploy)
راجع `README-OAUTH-SETUP.md` للترتيب الكامل خطوة بخطوة — رفع GitHub، Deploy على Vercel،
عمل GitHub OAuth App، وضبط الـ Environment Variables.

## ملاحظة عن Tailwind
المشروع مظبوط على **Tailwind CSS v4** عن طريق `@tailwindcss/vite` — مفيش `tailwind.config.js`
ولا `postcss.config.js` لأن الـ plugin بيتكفل بكل حاجة تلقائي. لو حبيت تعمل تخصيص للثيم
(ألوان/خطوط مخصصة) قولي وهضيفهولك في خطوة الـ Design Plan.
