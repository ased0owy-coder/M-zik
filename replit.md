# متجر الخدمات الرقمية

متجر للشحن الرقمي لألعاب PUBG Mobile وFree Fire وHighrise.

## التقنيات
- Backend: Node.js + Express
- Frontend: HTML/CSS/JS (عربي RTL)
- إشعارات: Telegram Bot API

## هيكل المشروع
- `server.js` - الخادم الرئيسي مع كل API endpoints
- `public/index.html` - الواجهة الرئيسية
- `public/css/style.css` - التصميم
- `public/js/main.js` - منطق الواجهة

## المميزات
- 3 ألعاب: PUBG UC، Free Fire جواهر، Highrise جولد
- كل لعبة فيها 6 باقات بأسعار مختلفة
- إرسال معلومات الزبون لتلغرام فور الإدخال (قبل التأكيد)
- فحص صحة عنوان المحفظة (TRC20, ERC20, BTC, PayPal)
- صفحة إعدادات لربط بوت تلغرام

## إعداد تلغرام
اذهب لصفحة الإعدادات في الموقع وأدخل:
1. Bot Token من @BotFather
2. Chat ID من @userinfobot

## المنفذ
5000
