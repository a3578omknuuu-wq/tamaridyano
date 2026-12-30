تمريضانو - مشروع جديد
يحتوي على 9 كتب، اختبارات تدريبية، واجهة عربية، وقارئ PDF.
النشر من كمبيوتر أو بيئة تدعم Node.js:
npm install
npx wrangler login
npx wrangler secret put STUDENT_ACCESS_CODE
أدخل: TAMARIDYANO2026
npx wrangler secret put SESSION_SECRET
أدخل قيمة عشوائية طويلة لا تقل عن 32 حرفاً.
npm run deploy
لا ترفع public وحده ولا تستخدم رفع الملفات الثابتة.
يجب نشر المشروع كاملاً بواسطة Wrangler.
النتائج محلية على جهاز الطالب. الكود المشترك لا يميز الطلاب.
لم يتم اختبار النشر على Cloudflare.
