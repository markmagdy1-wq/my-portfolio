# إعداد GitHub OAuth لصفحة /admin

## أماكن الملفات (انسخهم لمشروعك بنفس الهيكل ده بالظبط)
```
my-portfolio/
├── api/
│   ├── auth.js
│   └── callback.js
├── public/
│   └── admin/
│       ├── index.html
│       └── config.yml
```

## الترتيب

1. تأكد إن `package.json` بتاعك فيه `"type": "module"` (Vite بيحطها تلقائي عادة).
2. انسخ `api/auth.js` و `api/callback.js` جوه مشروعك.
3. انسخ `public/admin/index.html` و `public/admin/config.yml`.
4. اعمل push للمشروع على GitHub، وDeploy على Vercel (من غير ما تحط الـ env vars لسه — هيدي Deploy ناجح، وصفحة `/admin` هتدي error مؤقت وده طبيعي).
5. من Vercel Dashboard خد الدومين الحقيقي (`https://xxxx.vercel.app`).
6. روح GitHub → Settings → Developer settings → OAuth Apps → New OAuth App:
   - Homepage URL: `https://xxxx.vercel.app`
   - Authorization callback URL: `https://xxxx.vercel.app/api/callback`
7. خد الـ Client ID و الـ Client Secret.
8. Vercel Dashboard → Settings → Environment Variables:
   - `GITHUB_OAUTH_CLIENT_ID`
   - `GITHUB_OAUTH_CLIENT_SECRET`
9. عدّل `public/admin/config.yml`:
   - `repo:` لاسم الـ repo بتاعك
   - `base_url:` للدومين الحقيقي من خطوة 5
10. اعمل commit + push تاني (أو Redeploy من الداشبورد) عشان الـ env vars والتعديلات تتفعّل.
11. افتح `https://xxxx.vercel.app/admin` وجرب Login with GitHub.
