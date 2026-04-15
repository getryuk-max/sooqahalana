# سوق أهلنا — دليل المحلات العراقية

## هيكل الملفات

```
souq-ahlna/
├── index.html          ← الصفحة الرئيسية (عرض المحلات والبحث)
├── shop.html           ← صفحة تفاصيل المحل
├── register.html       ← تسجيل محل جديد
├── dashboard.html      ← لوحة تحكم التاجر
├── supabase-config.js  ← إعدادات Supabase (مشترك)
├── database_setup.sql  ← SQL لإنشاء الجداول
└── README.md
```

## كيفية الرفع على GitHub Pages

1. أنشئ repository جديد على GitHub
2. ارفع جميع الملفات
3. اذهب إلى Settings → Pages
4. اختر `main` branch → Save
5. الموقع يعمل على: `https://username.github.io/repo-name`

## إعداد قاعدة البيانات (مرة واحدة)

1. افتح [Supabase Dashboard](https://supabase.com/dashboard)
2. اذهب إلى **SQL Editor**
3. الصق محتوى `database_setup.sql` واضغط **Run**

## الصفحات

| الصفحة | الرابط | الوصف |
|--------|--------|-------|
| الرئيسية | `/index.html` | عرض المحلات، البحث، التصفية |
| المحل | `/shop.html?id=UUID` | تفاصيل محل بعينه |
| التسجيل | `/register.html` | تسجيل محل جديد |
| لوحة التحكم | `/dashboard.html` | إدارة المحل والمنتجات |
