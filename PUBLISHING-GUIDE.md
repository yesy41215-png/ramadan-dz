# 📘 دليل النشر الكامل — موقع رمضان الجزائر
*آخر تحديث: يناير 2027 — **النشر التلقائي عبر Cloudflare Pages + Git Integration***

> **الفكرة الأساسية:** مع **Cloudflare Pages**، تربط مستودع Git (GitHub/GitLab) مرة واحدة، ثم **كل `git push` ينشر تلقائيًا** — لا أوامر يدوية، لا PowerShell، لا Wrangler. تجربة مساوية لـ Netlify ولكن بدون شارة مائية.

---

## ✅ الوضع الحالي: جاهز لـ Cloudflare Pages

### ما تم إعداده لك:
| ملف/مجلد | دوره |
|-----------|------|
| `functions/api/chat.js` | Proxy آمن للـ Gemini (مفتاح API على السيرفر) |
| `functions/api/comments.js` | تعليقات الزوار مع KV |
| `public/_routes.json` | SPA fallback (يخدم `index.html` للمسارات غير الموجودة) |
| `vite.config.ts` | بناء Vite → يخرج `dist/` |
| `package.json` | أمر `npm run build` |

> **ملاحظة:** تم حذف `worker.js` و `wrangler.toml` و مجلد `netlify/` — لم نعد نحتاجها مع Pages.

---

## 🔗 ربط المستودع بـ Cloudflare Pages (مرة واحدة فقط)

### المتطلبات المسبقة:
1. **حساب Cloudflare** — [dash.cloudflare.com](https://dash.cloudflare.com)
2. **مستودع Git** (GitHub أو GitLab) — ارفع كود المشروع إليه
3. **KV Namespace** للتعليقات — تم إنشاؤه بالفعل (ID: `8df72008410f43b7912ecc416123db89`)

### خطوات الربط (5 دقائق):

#### 1. ارفع الكود إلى GitHub/GitLab
```bash
cd "C:\Users\win10\Downloads\projet de français\ramadan-dz"
git init
git add .
git commit -m "Initial commit: Ramadan DZ ready for Cloudflare Pages"
git branch -M main
git remote add origin https://github.com/<YOUR_USERNAME>/ramadan-dz.git
git push -u origin main
```

#### 2. في لوحة تحكم Cloudflare:
1. اذهب إلى **Workers & Pages** → **Pages** → **Create a project**
2. اختر **Connect to Git** → اختر GitHub/GitLab →Authorize
3. اختر مستودع `ramadan-dz` → **Begin setup**
4. إعدادات البناء (تترك افتراضيًا 대부분):
   - **Project name**: `ramadan-dz` (أو ما تفضّل)
   - **Production branch**: `main`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: (فارغ — جذر المستودع)
5. **Environment variables (إضافات مهمة):**
   - `GEMINI_API_KEY` = مفتاحك من [Google AI Studio](https://aistudio.google.com/apikey)
   - (اختياري) `NODE_VERSION` = `20` (للتأكد من Node حديث)
6. **KV Namespace Binding:**
   - في قسم **Bindings** → **Add KV Namespace**
   - Variable name: `COMMENTS_KV`
   - KV Namespace: اختر `COMMENTS_KV` (ID: `8df72008410f43b7912ecc416123db89`)
7. اضغط **Save and Deploy**

#### 3. انتظر البناء الأول (2–3 دقائق)
- ستظهر حالة `Building...` ثم `Deployed`
- الرابط النهائي: `https://ramadan-dz.pages.dev` (أو اسم مشروعك)

---

## 🚀 سير العمل من الآن فصاعداً (صفر أوامر)

| أنت تفعل | يحدث تلقائيًا |
|-----------|---------------|
| تعدل الكود في `src/` | — |
| `git add . && git commit -m "..."` | — |
| `git push` | **Cloudflare يبني وينشر** خلال 1–2 دقيقة |
| تفتح الرابط | ترى التغييرات مباشرة |

> **معاينة PRs:** كل `Pull Request` يحصل على رابط معاينة فريد (`https://<pr-number>.ramadan-dz.pages.dev`) — مفيد للمراجعة قبل الدمج.

---

## 🔧 متغيرات البيئة المطلوبة في Cloudflare Dashboard

| الاسم | القيمة | ملاحظة |
|-------|--------|--------|
| `GEMINI_API_KEY` | `AIza...` (من Google AI Studio) | **مطلوب** للتشات بوت |
| `NODE_VERSION` | `20` | اختياري لكن مستحسن |

> اذهب إلى: **Pages → مشروعك → Settings → Environment variables** وأضفهما لـ **Production** و **Preview**.

---

## ✅ قائمة التحقق بعد أول نشر (دقيقتان)
- [ ] الرئيسية: العدّاد يمشي، الأيقونة الذهبية في التبويب
- [ ] `/chat.html`: مساعد رمضاني ذكي، يجيب بالعربية، مفاتيح الاقتراح تعمل
- [ ] `/games`: الألعاب تحمل، `pmndrs-racing` يعمل (مسار نسبي `/games/pmndrs-racing/`)
- [ ] `/invite`: صناعة الدعوة، نسخ الرابط، مشاركة واتساب
- [ ] التعليقات: اكتب تعليق → يظهر فورًا (يقرأ من KV)
- [ ] لا أخطاء في Console (F12)

---

## 🛠️ استكشاف الأخطاء الشائعة

| المشكلة | السبب | الحل |
|----------|-------|------|
| `GEMINI_API_KEY not set` | متغير البيئة ناقص | أضفه في Pages Settings → Environment Variables |
| `COMMENTS_KV binding not found` | لم تربط KV Namespace | في Settings → Functions → KV Namespace Bindings أضف `COMMENTS_KV` |
| البناء يفشل `vite: not found` | Node version قديمة | أضف `NODE_VERSION=20` في Environment Variables |
| التشات يعطي 429 | تجاوز حد المعدل (20 طلب/دقيقة/IP) | انتظر دقيقة — حماية مدمجة |
| الألعاب لا تحمل | مسارات الأصول مطلقة | تأكد أن `vite.config.ts` فيه `base: './'` (موجود) |

---

## 📝 ملاحظات مهمة لا تُنسى
- **لا تلمس مجلد `dist`** — يُولد تلقائيًا عند كل بناء.
- **تغيير الأغنية:** في `src/Invite.tsx` السطر `const AUDIO_SRC = '/ambience.mp3'` — بدّل الملف في `public/`.
- **النطاق المخصص:** في Pages → Custom domains → أضف نطاقك (مثلاً `ramadan-dz.com`) — Cloudflare يدير SSL تلقائيًا.
- **النسخة النظيفة:** لا شارة «Powered by Cloudflare» في الخطة المجانية — الموقع يبدو احترافيًا 100%.

---

## 📞 دعم سريع
إن علق البناء أو ظهر خطأ غير مألوف:
1. افتح **Pages → مشروعك → Deployments** → اضغط على آخر بناء فاشل → اقرأ **Build logs**
2. أرسل لي آخر 50 سطر من اللوج — أحلله وأقولك التعديل الدقيق.