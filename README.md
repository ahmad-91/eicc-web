# شركة العماد المتكاملة (EICC)

موقع الشركة + لوحة تحكم + API في تطبيق **Next.js** واحد، جاهز للنشر على **Netlify**.

## المتطلبات

- Node.js 20+
- قاعدة Neon Postgres
- حساب Cloudinary (للرفع على الإنتاج)

## التشغيل بـ Docker (محلياً)

أولاً تأكد أن Docker Desktop يعمل (أيقونة الحوت خضراء). إذا ظهر `read-only file system` أو `Internal Server Error for API route`:
**Docker Desktop → Troubleshoot → Restart**، وإن استمر: **Clean / Purge data**.

### إنتاج محلي (صورة كاملة)

```bash
docker compose up --build
```

### تطوير (بدون بناء صورة ثقيلة)

```bash
docker compose -f docker-compose.dev.yml up
```

- الموقع: http://localhost:3000  
- الأدمن: http://localhost:3000/admin  
- الدخول: `admin@eicc.sa` / `admin123456`  
- Postgres على المنفذ `5432` (مستخدم/كلمة: `eicc` / `eicc`)

إيقاف:

```bash
docker compose down
```

حذف البيانات أيضاً:

```bash
docker compose down -v
```

## الإعداد المحلي بدون Docker

```bash
cp .env.example .env
# املأ DATABASE_URL و JWT_SECRET

npm install --legacy-peer-deps
npx prisma db push
# ADMIN_PASSWORD مطلوب في .env (≥ 10 أحرف)
npm run db:seed
npm run dev
```

- الموقع: http://localhost:3000  
- الأدمن: http://localhost:3000/admin  
- بيانات الدخول من `.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`)

## النشر على Netlify

1. اربط المستودع وأضف المتغيرات من `.env.example`
2. تأكد من وجود:
   - `DATABASE_URL` (Neon / Netlify DB)
   - `JWT_SECRET` (قوي، ≥ 16 حرف)
   - `ADMIN_EMAIL` / `ADMIN_PASSWORD`
   - `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET`
3. البناء عبر `netlify.toml` يشغّل تلقائياً: `prisma generate` → **`prisma db push`** → `next build`
4. أول مرة فقط أنشئ الأدمن:
   ```bash
   npm run db:seed
   ```
   (محلياً مع نفس `DATABASE_URL`)
5. غيّر كلمة مرور الأدمن فوراً من لوحة التحكم

> تغيير شكل الجداول في `prisma/schema.prisma` يُطبَّق مع كل نشر تلقائياً.  
> `db:seed` لا يُشغَّل مع النشر حتى لا تُستبدل كلمة مرور الأدمن.

## الهيكل

| المسار | الوظيفة |
|--------|---------|
| `app/` | الصفحات + `app/api/*` |
| `src/` | مكوّنات الواجهة، Redux، CSS |
| `lib/` | Prisma، JWT، Cloudinary، serializers |
| `prisma/` | المخطط + seed |

## ملاحظات إنتاج

- الرفع المحلي يعمل فقط في التطوير؛ على Netlify Cloudinary إلزامي
- `JWT_SECRET` إلزامي في الإنتاج وإلا يفشل المصادقة
- لا ترفع ملف `.env` إلى Git
- مسار الأدمن `/admin` مستبعد من `robots.txt`
