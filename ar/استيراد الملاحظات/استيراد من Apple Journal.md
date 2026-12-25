---
permalink: import/apple-journal
aliases:
  - Import from Apple Journal
  - استيراد من Apple Journal
cssclasses:
  - soft-embed
---
يتيح لك Obsidian ترحيل إدخالات يومياتك من Apple Journal بسهولة باستخدام [[المستورد|إضافة المستورد]]. سيقوم هذا بتحويل يومياتك إلى ملفات Markdown متينة، يمكنك استخدامها مع Obsidian والعديد من التطبيقات الأخرى.

## تصدير بياناتك من Apple Journal

### على iPhone
اتبع التعليمات الخاصة بـ [طباعة وتصدير الإدخالات في Journal على iPhone](https://support.apple.com/guide/iphone/print-and-export-entries-iph4cad323fe/ios#iph1edf66806):

1. انتقل إلى تطبيق Journal على جهاز iPhone الخاص بك.
2. اختر يومية أو اضغط على جميع الإدخالات.
3. اضغط على زر المزيد في أعلى الشاشة.
4. اضغط على تصدير، ثم اختر تصدير.
5. اختر موقعًا، ثم اضغط على زر محدد.

### على Mac (Tahoe)
اتبع التعليمات الخاصة بـ [طباعة وتصدير الإدخالات في Journal على Mac](https://support.apple.com/guide/journal/print-and-export-entries-dev883fc2329/mac#devc24a8f09a):

1. انتقل إلى تطبيق Journal على جهاز Mac الخاص بك.
2. انتقل إلى ملف > تصدير، ثم اختر تصدير.

## استيراد بيانات Apple Journal إلى Obsidian

ستحتاج إلى إضافة [[المستورد]] الرسمية من Obsidian، والتي يمكنك [تثبيتها من هنا](obsidian://show-plugin?id=obsidian-importer).

1. افتح **[[الإعدادات]]**.
2. انتقل إلى **إضافات المجتمع** و[ثبّت المستورد](obsidian://show-plugin?id=obsidian-importer).
3. قم بتمكين إضافة المستورد.
4. افتح المستورد من الإعدادات أو باستخدام [[لوحة الأوامر]].
5. ضمن **تنسيق الملف**، اختر **Apple Journal (HTML Export)**.
6. في **الملفات المراد استيرادها**، حدد المجلد الذي يحتوي على البيانات المصدّرة، عادةً _AppleJournalEntries_، أو ملفات فردية من _Entries_.
7. راجع وعدّل خيارات الاستيراد الأخرى.
8. حدد **استيراد** لمراجعة القالب المُنشأ ومعاينة أمثلة من إدخالاتك.
9. حدد **استيراد** مرة أخرى وانتظر حتى يكتمل الاستيراد.

## القوالب

استخدم [[قوالب المستورد]] لتهيئة طريقة استيراد بيانات Apple Journal بالكامل.

![[قوالب المستورد#المتغيرات]]

عند تمكين خيار **إضافة البيانات الوصفية في الترويسة (frontmatter)**، تُحوَّل بيانات Apple Journal الوصفية إلى [[الخصائص|خصائص]]. وقد تشمل، حسب الإدخال، `state-of-mind` و`contact` و`location` و`motion-activity` و`third-party-media` و`workout-route`.

استخدم المتغير `properties` للوصول إلى هذه البيانات الوصفية. على سبيل المثال، استخدم `{{properties.location}}` للموقع أو `{{properties["state-of-mind"]}}` للحالة المزاجية.
