# garch

وب‌سایت استاتیک برای نمایش و جست‌وجوی سرنخ‌های خریدار قارچ.

## اجرای محلی

```bash
python3 -m http.server 8000 --bind 0.0.0.0
```

سپس `http://localhost:8000` را باز کنید.

## فایل‌ها

- `index.html` — صفحه اصلی سایت
- `styles.css` — استایل واکنش‌گرا
- `app.js` — جست‌وجو و فیلتر سرنخ‌ها
- `leads.js` — داده‌های سایت تولیدشده از CSV
- `mushroom_buyers.csv` — داده‌های ساختاریافته
- `mushroom_buyers_report.md` — گزارش کامل پژوهش

سایت به منابع خارجی وابسته نیست. انتشار نهایی از طریق GitHub Pages روی branch `main` انجام می‌شود.
