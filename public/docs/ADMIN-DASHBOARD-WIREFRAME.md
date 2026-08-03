# وايرفريم ودليل أسلوب — لوحة تحكم نون (MVP)

ملخص سريع
- هدف: لوحة تحكم احترافية تمكن المشرف من تعديل الأقسام، الأنواع، المقاسات، الألوان، الأقمشة، والأسعار بسهولة وسرعة.
- نطاق MVP (أسبوع عمل): CRUD للأقسام والمنتجات والتخصيصات، محرر أسعار دفعي، معاينة حية في الاستوديو.

هيكل الواجهة
- شريط جانبي ثابت (RTL)
  - شعار صغير
  - قوائم: لوحة (Dashboard) | الأقسام | المنتجات | التخصيصات | الأسعار | الطلبات | العملاء | الوسائط | الإعدادات
- شريط علوي
  - بحث سريع، زر معاينة، اسم المدير، زر خروج
- محتوى رئيسي
  - شريط تبويبات أو رؤوس صفحات لكل قسم
  - جدول رئيسي قابل للبحث والفلترة
  - أزرار إضافة/تصدير/استيراد
  - نماذج تعديل في modal

شاشة نموذجية: "الأقسام"
- جانب أعلى: أزرار "إضافة قسم" و"استيراد CSV" و"تصدير CSV"
- جدول بالأعمدة: اسم القسم | وصف | صورة | عدد الأنواع | إجراءات (تحرير/حذف)
- عند تحرير: modal يحتوي على الحقول القابلة للتعديل ومعاينة حية للصورة

شاشة النموذج: "التخصيصات"
- تبويبات صغيرة: الأنواع | الألوان | المقاسات | الأقمشة
- كل تبويب يعرض قائمة قابلة للتحرير inline مع زر حفظ سريع
- إمكانيّة إعادة ترتيب الأنواع (drag & drop)

شاشة "الأسعار"
- جدول منتجات مع حقول سعر ثابت (basePrice) وسعر VIP وخصومات
- محرر دفعات: تحديد عدة منتجات وتعيين تغيير نسبة/مبلغ
- إمكانية استيراد/تصدير CSV وعمليات undo بسيطة

المكونات UX
- جداول: `tanstack-table` مع pagination وsort وfilter
- نماذج: `react-hook-form` + `zod` للتحقق
- UI primitives: Headless UI أو Radix + Tailwind
- toasts و confirmations للوصول
- Media manager: رفع ملف، اقتصاص، معاينة وارتباط بالمنتج

سِمة بصرية مقترحة (Style guide مختصر)
- ألوان: 
  - Primary: #1B1B1B (أسود نصي قوي)
  - Accent: #D6A86A (لون رمل نون)
  - Success: #25D366 (واتساب)
  - Background: #FFFFFF و#F7F5F2
  - Surface cards: #FFF6EB
- خطوط: system UI + `Inter` أو `Cairo` للعربية إن رغبت
- مسافات: حدود مستديرة 12-20px، تباعد مريح

مكتبات مقترحة
- Data fetching: `react-query` (TanStack Query)
- Forms: `react-hook-form` + `zod`
- Tables: `@tanstack/react-table`
- UI primitives: `@headlessui/react` أو `radix-ui`
- File uploads: `uppy` أو بسيطة عبر multer في الخادم

خريطة التنفيذ السريع (MVP)
1. API endpoints CRUD + تخزين JSON في `server/data/*.json` (categories.json, customization.json, pricing.json)
2. `src/lib/api.ts` وظائف: `fetchAdminSettings`, `updateCategory`, `createCategory`, `deleteCategory`, `updateCustomization`, `bulkUpdatePrices`
3. `src/components/AdminDashboard.tsx` صفحة تبويبية مع جدول الأقسام وmodal إضافة/تعديل
4. ربط التغييرات بمعاينة `ProductStudio` (react-query cache invalidation)
5. Bulk price editor وCSV import/export

ملاحظات تنفيذية
- ابدأ بالـ API أولًا لأن الواجهة تعتمد عليه.
- حافظ على نسخ احتياطية من ملفات JSON قبل التحديثات.
- احجز واجهة مستخدم بسيطة وواضحة بدل التفاصيل الزخرفية في MVP.

الملف هذا بمثابة مصدر تنفيذ سريع — أخبرني "ابدأ الـ API" أو "ابدأ تصميم الواجهة (React)" لأبدأ التنفيذ العملي.