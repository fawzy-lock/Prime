# برايم — Prime

## ١) الرفع على GitHub
1. اعمل حساب على github.com ثم **New repository** باسم `prime` واختار **Public**.
2. فك ضغط الملف، ثم **Add file ← Upload files** واسحب **محتويات** فولدر prime (مش الفولدر نفسه) وبعدين **Commit changes**.
   لازم `index.html` يظهر في أول صفحة، وصور الأيقونات `.png` جنبه.
3. **Settings ← Pages**، وفي Branch اختار `main` و `/ (root)` ثم **Save**.
4. استنى دقيقة أو اتنين. الرابط هيبقى: `https://USERNAME.github.io/prime/`
5. افتح الرابط واتأكد إن التطبيق شغال.

## ٢) عمل الـ APK
1. ادخل pwabuilder.com وحط الرابط ثم **Start**.
2. **Package for stores ← Android ← Generate package** ونزّل الملف.
3. فك الضغط وثبّت `app-release-signed.apk` على الموبايل (وافق على التثبيت من مصادر غير معروفة).
4. احتفظ بملف `signing.keystore` وملف `signing-key-info.txt` ومترفعهمش على GitHub. هتحتاجهم لأي تحديث.

## ٣) إخفاء شريط العنوان من فوق (اختياري)
من غير الخطوة دي التطبيق شغال عادي، بس ممكن يظهر فيه شريط عنوان المتصفح.
1. اعمل repository تاني اسمه بالظبط `USERNAME.github.io`.
2. ارفع فيه ملف `assetlinks.json` اللي طلع من PWABuilder جوه المسار `.well-known/assetlinks.json`
   (من **Add file ← Create new file** واكتب المسار ده كاسم للملف والصق المحتوى).
3. في نفس الـ repository اعمل ملف فاضي اسمه `.nojekyll`.
4. امسح التطبيق من الموبايل وثبته تاني.

## ملاحظات
- بياناتك محفوظة على موبايلك بس. اعمل **تصدير** من الإعدادات كل فترة.
- بعد أي تعديل في الملفات زوّد رقم النسخة في `sw.js` (مثلاً `prime-v3`)، وافتح التطبيق مرتين.

---
**English:** upload these files to a public GitHub repo, enable Pages (main / root), paste the URL into pwabuilder.com, and generate the Android package.
