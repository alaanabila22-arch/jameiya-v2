# جمعية السكن

## الرفع
1. مشروع Firebase جديد.
2. Authentication ثم Email/Password: Enable.
3. Firestore Database ثم Create. في Rules الصق firestore.rules واضغط Publish.
4. Project settings ثم تطبيق ويب، وانسخ القيم في firebase-config.js.
5. GitHub: repository جديد jameiya-v2 (Public) وارفع كل الملفات.
6. Settings ثم Pages: main و / (root).

## حساب المدير
1. Authentication ثم Users ثم Add user (إيميل وكلمة مرور قوية).
2. انسخ الـ User UID.
3. Firestore: collection باسم admins، والـ Document ID هو الـ UID، وأي حقل (مثلا on: true).
4. افتح الرابط وآخره admin.html.
