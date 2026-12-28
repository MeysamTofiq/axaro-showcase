# Axaro v2 | آکسارو ۲، فروشگاه اینترنتی و مدیریت سفارش

**Persian e-commerce platform with order tracking, inventory accounting and gross profit reports** · [English overview](#axaro-in-english)

**[دموی فارسی](https://meysamtofiq.github.io/MeysamTofiq/axaro-v2/) · [English demo](https://meysamtofiq.github.io/MeysamTofiq/axaro-v2/?lang=en)** · [کد ویترین | Sample code](preview/) · [فروشگاه اصلی | Visit axaro.ir](https://www.axaro.ir/)

[![ویترین نمونهٔ آکسارو ۲ | Axaro v2 storefront preview](screenshots/v2-desktop-fa.webp)](https://meysamtofiq.github.io/MeysamTofiq/axaro-v2/)

<div dir="rtl">

## در نسخهٔ ۲ چه چیزی را می‌توانید امتحان کنید؟

در [دموی ویترین](https://meysamtofiq.github.io/MeysamTofiq/axaro-v2/) حرکت کارت‌ها را متوقف کنید و یکی از شش کالای نمونه را انتخاب کنید. صفحه به مدل و دستهٔ همان محصول می‌رود. با تغییر زبان می‌توانید چیدمان فارسی و انگلیسی را مقایسه کنید. نسخهٔ موبایل هم با همان فایل‌ها اجرا می‌شود.

برای اجرای آفلاین، پس از دریافت مخزن، فایل [preview/index.html](preview/index.html) را در مرورگر باز کنید. حرکت و چیدمان کارت‌ها از ماژول ویترین نسخهٔ ۲ گرفته شده‌اند. به‌جای بارگذاری از فروشگاه، نمونه از شش تصویر محلی و داده‌های ثابت استفاده می‌کند. هیچ سفارشی ثبت نمی‌شود.

**محدودهٔ انتشار:** فقط کد نمایشی ویترین و دارایی‌های مورد نیاز آن عمومی هستند. کد مدیریت مالی، کنترل موجودی، بارگذاری کالا از اکسل، پنل مدیریت، اطلاعات فروشگاه و سرویس‌های سمت سرور در این مخزن قرار ندارند. توضیحات زیر مربوط به امکانات برنامهٔ کامل است.

## مسیر خرید و بررسی رسید

خریدار می‌تواند به‌صورت مهمان خرید کند یا با رمز یا کد یک‌بارمصرف وارد حساب شود. روی نقشه مقصد را مشخص می‌کند و پیش از پرداخت، روش‌های متناسب با آن نشانی را می‌بیند. در ارسال پس‌کرایه هزینه را به حامل می‌پردازد. در ارسال با هزینهٔ برآوردی مبلغ در جمع سفارش می‌آید. کمپین ارسال رایگان هم می‌تواند متناسب با شهر یا مبلغ خرید اعمال شود.

در روش کارت‌به‌کارت، مشتری تصویر رسید را می‌فرستد. رسید به‌صورت رمزگذاری‌شده نگهداری می‌شود و مسئول مجاز فروشگاه واریز را با حساب بانکی تطبیق می‌دهد. ثبت تصویر به‌تنهایی تأیید پرداخت محسوب نمی‌شود. فروشگاه می‌تواند مسیر جداگانهٔ زرین‌پال را با تأیید سمت سرور راه‌اندازی کند.

برای پیگیری، سه شماره جدا ثبت می‌شوند: کد سفارش، مرجع بانکی و کد رهگیری مرسوله. در مرجوعی بخشی از سفارش، سهم تخفیف و مالیات اقلام بازگشتی در مبلغ پیشنهادی لحاظ می‌شود. فروشگاه وجه را برمی‌گرداند و نتیجه را ثبت می‌کند.

**فروش امروز چقدر بود؟ از هر سفارش چقدر سود ماند؟ کدام کالا را باید دوباره بخریم؟**

آکسارو را برای فروشگاه‌هایی ساختم که می‌خواهند جواب هر سه سؤال را همان‌جایی پیدا کنند که سفارش می‌گیرند. مشتری از صفحهٔ برندها به فیلترهای تخصصی می‌رسد، مشخصات کالا را می‌سنجد و سفارش را تا تحویل دنبال می‌کند. پشت همین ویترین، تیم فروش، انباردار و مدیر فروشگاه هر کدام با همان سفارش کار می‌کنند.

فرض کنید مشتری دو هدفون می‌خرد. مشتری کد رهگیری می‌خواهد، انباردار باید بداند چند هدفون روی قفسه مانده و مدیر می‌خواهد بداند با وجود تغییر قیمت خرید، این فروش چقدر سود داشته است. **آکسارو هر سه پاسخ را به همان سفارش پیوند می‌دهد.**

## حسابداری فروش و انبار، از خرید اول تا سود هر سفارش

وقتی یک کالا در چند نوبت و با قیمت‌های مختلف خریداری می‌شود، قیمت آخرین خرید به‌تنهایی هزینهٔ کالای فروخته‌شده را نشان نمی‌دهد. آکسارو با هر خرید تازه، **میانگین موزون بهای موجودی** را به‌روز می‌کند. هنگام سفارش هم قیمت فروش و بهای تمام‌شدهٔ هر قلم را ثبت می‌کند. اگر فردا همان هدفون را گران‌تر بخرید، سود فروش امروز دست‌نخورده می‌ماند.

### داستان یک سفارش با حاشیهٔ سود ۲۵ درصدی

در این مثال آموزشی، همهٔ مبالغ ساختگی و به ریال‌اند.

| رویداد | محاسبه | نتیجه |
| --- | --- | --- |
| خرید اول | ۱۰ هدفون، هر کدام ۱٬۰۰۰٬۰۰۰ | ۱۰٬۰۰۰٬۰۰۰ ریال |
| خرید دوم | ۵ هدفون، هر کدام ۱٬۶۰۰٬۰۰۰ | ۸٬۰۰۰٬۰۰۰ ریال |
| بهای میانگین هر هدفون | ۱۸٬۰۰۰٬۰۰۰ تقسیم بر ۱۵ عدد | ۱٬۲۰۰٬۰۰۰ ریال |
| فروش دو هدفون | هر کدام ۱٬۶۰۰٬۰۰۰ | ۳٬۲۰۰٬۰۰۰ ریال فروش خالص کالا |
| بهای دو هدفون فروخته‌شده | دو برابر بهای میانگین | ۲٬۴۰۰٬۰۰۰ ریال |
| **نتیجهٔ سفارش** | **۱۳ هدفون در انبار** | **۸۰۰٬۰۰۰ ریال سود ناخالص با حاشیهٔ ۲۵٪** |

**اگر مشتری یکی از هدفون‌ها را پس بدهد چه می‌شود؟** پس از بازپرداخت کامل سهم آن هدفون، نتیجه به بازرسی انبار بستگی دارد. اگر سالم باشد، به موجودی قابل فروش برمی‌گردد. حالا ۱۴ هدفون در انبار داریم و سود ناخالص سفارش ۴۰۰٬۰۰۰ ریال است. اگر هدفون آسیب دیده باشد، موجودی قابل فروش همان ۱۳ عدد می‌ماند و بهای آن همچنان هزینه است. این بار گزارش برای همان سفارش **۸۰۰٬۰۰۰ ریال زیان ناخالص** نشان می‌دهد.

مدیر می‌تواند همین جزئیات را برای یک سفارش ببیند یا گزارش یک بازهٔ زمانی را بگیرد. گزارش سود، تخفیف و بازپرداخت اقلام را در فروش خالص کالا لحاظ می‌کند. کرایهٔ حمل و مالیات در محاسبهٔ سود ناخالص کالا وارد نمی‌شوند.

### چه زمانی دوباره سفارش خرید بدهیم؟

دفتر انبار برای هر ورود و خروج، تاریخ، علت، شمارهٔ مرجع و ماندهٔ قبل و بعد را نگه می‌دارد. مدیر برای هر محصول حداقل موجودی تعیین می‌کند و با هشدار کمبود، گردش همان کالا را بررسی می‌کند. گزارش‌های فروش، سود و گردش موجودی خروجی CSV دارند تا تیم مالی بتواند ارقام را در بازهٔ دلخواه تحلیل کند.

## یک فایل اکسل، هزاران ردیف کالا و یک پوشه عکس

فرض کنید محمولهٔ تازه‌ای از کابل، شارژر و هدفون رسیده است. بعضی مدل‌ها تازه‌اند و برای مدل‌های قبلی فقط قیمت و موجودی تغییر کرده است.

1. **ورود گروهی تا ۵٬۰۰۰ ردیف در هر فایل** با Excel یا CSV انجام می‌شود. برای اصلاح موجودی، کد کالا و ستون تعداد کافی است. ستون‌های خالی، اطلاعات قبلی را حفظ می‌کنند.
2. **پیش‌نمایش قبل از ثبت** کالاهای جدید، تغییرات قیمت، اختلاف موجودی و خطای هر ردیف را نشان می‌دهد تا مدیر پیش از تأیید فایل را اصلاح کند.
3. **تطبیق خودکار عکس‌ها از روی نام فایل** نیاز به باز کردن صفحهٔ تک‌تک محصولات را برطرف می‌کند. مدیر عکس‌های چندین کالا را با هم انتخاب می‌کند. آکسارو با کد کالا در نام فایل، عکس اصلی و ترتیب گالری هر محصول را مشخص می‌کند و نتیجهٔ هر فایل را جداگانه گزارش می‌دهد.

</div>

![نمونهٔ تطبیق سه عکس با یک کالا بر اساس نام فایل | Three sample filenames matched to one product by SKU](image-matching.png)

<div dir="rtl">

برای هدفون با کد `HP-240`، فایل `HP-240.jpg` روی کارت محصول می‌نشیند. عکس‌های `HP-240_1.jpg` و `HP-240_2.jpg` به‌ترتیب وارد گالری می‌شوند. مدیر می‌تواند فهرست کالاهای فعال را هم در قالب CSV یا XML برای عرضهٔ گروهی در بازارهایی مانند ترب، دیجی‌کالا و اسنپ‌مارکت آماده کند.

## ویترینی که خریدار را به مدل مناسب می‌رساند

در صفحهٔ اول، کارت‌های متحرک کالاها در بنری با نور آبی و بنفش دیده می‌شوند. هر کارت مستقیم به همان محصول می‌رسد. خریدار می‌تواند حرکت را متوقف کند یا از ردیف تصویری دسته‌ها وارد فروشگاه شود. مدیر هم از پنل، کالاهای ویژه را می‌چیند و نمایش جدیدترین‌ها را به‌صورت دستی یا خودکار تنظیم می‌کند.

**کسی که کابل می‌خرد دنبال طول و نوع سوکت است. کسی که فلش مموری می‌خرد ظرفیت و نوع رابط را می‌خواهد.** در آکسارو فیلترها با دستهٔ انتخابی تغییر می‌کنند. خریدار می‌تواند برند، محدودهٔ قیمت و موجودی را هم مشخص کند و در صفحهٔ محصول، مدل، مشخصات فنی، گالری و کالاهای مرتبط را کنار هم ببیند.

</div>

### Screenshots

<p align="center">
  <a href="screenshots/v2-mobile-fa.webp"><img width="26%" src="screenshots/v2-mobile-fa.webp" alt="دموی فارسی آکسارو ۲ روی موبایل"></a>
  <a href="screenshots/v2-mobile-en.webp"><img width="26%" src="screenshots/v2-mobile-en.webp" alt="Axaro v2 mobile demo in English"></a>
</p>

<p dir="rtl">دو تصویر بالا مربوط به ویترین نمونهٔ نسخهٔ ۲ هستند. تصاویر زیر بخش‌های مختلف فروشگاه اصلی را نشان می‌دهند.</p>

<p dir="rtl">تصاویر واقعی فروشگاه روی دسکتاپ و موبایل. برای مشاهدهٔ هر تصویر در اندازهٔ اصلی، روی آن بزنید. قیمت و تعداد موجودی در تصاویر پوشانده شده‌اند.</p>

<p align="center">
  <a href="screenshots/desktop-catalog.webp"><img width="49%" src="screenshots/desktop-catalog.webp" alt="فهرست فلش‌مموری‌ها و فیلتر برند | Desktop catalog and brand filters"></a>
  <a href="screenshots/desktop-product.webp"><img width="49%" src="screenshots/desktop-product.webp" alt="صفحهٔ محصول و مشخصات فنی | Desktop product details and specifications"></a>
</p>

<p align="center">
  <a href="screenshots/mobile-home.webp"><img width="32%" src="screenshots/mobile-home.webp" alt="ویترین موبایل | Mobile storefront"></a>
  <a href="screenshots/mobile-catalog.webp"><img width="32%" src="screenshots/mobile-catalog.webp" alt="جستجو و فیلتر در موبایل | Mobile product search and filters"></a>
  <a href="screenshots/mobile-product.webp"><img width="32%" src="screenshots/mobile-product.webp" alt="انتخاب تعداد و افزودن به سبد در موبایل | Mobile product page and quantity selector"></a>
</p>

Desktop and mobile views of the [live store](https://www.axaro.ir/). Select an image to enlarge it. Prices and stock counts are masked.

<div dir="rtl">

### از یک پیشنهاد محلی تا تحویل سفارش

- **کمپین فروش برای یک شهر** می‌تواند در آخر هفته، ارسال سفارش‌های بالاتر از مبلغ مشخصی را خودکار رایگان کند. مدیر برای کد تخفیف یا کمپین خودکار، بازهٔ اجرا، شهر و استان، حداقل خرید، سقف تخفیف و تعداد دفعات استفاده را تعیین می‌کند.
- **در مرحلهٔ تسویه** خریدار نشانی ذخیره‌شده را انتخاب می‌کند یا مقصد را روی نقشه مشخص می‌کند. از میان پست، تیپاکس و پیک محلی، روش‌های فعال برای همان مقصد نمایش داده می‌شوند. خریدار پیش از پرداخت، تخفیف، مالیات، کرایه و کارمزد را می‌بیند.
- **تیم فروش** وضعیت تراکنش و شمارهٔ مرجع را بررسی می‌کند، فاکتور را چاپ می‌کند و کد رهگیری را ثبت می‌کند. مشتری از حسابش وضعیت پرداخت و ارسال را می‌بیند و در مهلت تعیین‌شده می‌تواند برای اقلام منتخب درخواست مرجوعی بدهد.
- **با فعال‌سازی پیامک** مشتری کد ورود، تأیید پرداخت و خبر شروع پردازش را دریافت می‌کند. اگر سفارش بعد از سه ساعت همچنان پرداخت‌نشده باشد، سامانه در بازهٔ مجاز روزانه یک بار یادآوری می‌فرستد. پرداخت یا لغو سفارش، یادآوری را متوقف می‌کند.

## مدیریت تیم و اتصال به نرم‌افزارهای دیگر

برنامهٔ کامل چهار نقش برای کارکنان دارد. مدیرکل می‌تواند فعالیت‌های ثبت‌شده را مرور کند، گزارش اختیاری بازدید را ببیند و از پایگاه داده نسخهٔ پشتیبان رمزگذاری‌شده بگیرد. رابط برنامه‌نویسی با ۳۵ عملیات مستند، ابزارهای دیگر را به بخش‌هایی مانند کاتالوگ، سفارش‌ها و مرجوعی‌ها متصل می‌کند.

خروجی بازارها به شکل فایل CSV و XML است. همگام‌سازی خودکار سفارش‌های بازارها و دریافت نرخ لحظه‌ای از حامل در این نسخه پیاده‌سازی نشده‌اند. پرداخت آنلاین و ارسال پیامک به راه‌اندازی سرویس مربوط وابسته‌اند. آمار بازدید و ابزار تخفیف گروهی در نسخهٔ کامل موجودند؛ فعال بودن آن‌ها روی سایت اصلی تأیید نشده است.

برنامهٔ کامل با PHP 8.3 توسعه یافته و برای راه‌اندازی مستقل، نصب‌کننده و کاتالوگ اختیاری ۶۴ کالایی دارد. این امکانات با دموی شش‌کالاییِ قابل اجرا در مرورگر تفاوت دارند.

</div>

## Axaro in English

[![English Axaro v2 demo on desktop](screenshots/v2-desktop-en.webp)](https://meysamtofiq.github.io/MeysamTofiq/axaro-v2/?lang=en)

### Try the public storefront

Open the [English demo](https://meysamtofiq.github.io/MeysamTofiq/axaro-v2/?lang=en), pause the rotating cards and select a product to jump to its model and category. Switch languages to compare Persian and English layouts. For an offline preview, open [preview/index.html](preview/index.html) after downloading the repository. No build or server is required.

The public sample adapts the v2 carousel and responsive styling to six local products. It accepts no orders. **Financial management, inventory control, spreadsheet import, the admin panel, backend services and operational data remain private.** The following sections describe the complete application.

I built Axaro so a retailer can answer three questions in the same place it takes orders. How much did we sell today? How much gross profit did each order earn? What should we reorder next?

Shoppers use a Persian, right-to-left storefront with brand pages, category-specific filters and order tracking. Behind the storefront, sales staff, warehouse staff and managers can follow the same order from payment through delivery, returns and profit reporting.

### What did this order actually earn?

Axaro recalculates weighted-average unit cost with each new purchase. It records the sale price and cost of each item when an order is placed, so tomorrow’s supplier price change leaves today’s margin intact.

Consider a fictional batch of headphones. Ten units at IRR 1,000,000 each and five at IRR 1,600,000 bring the average cost to IRR 1,200,000. Sell two at IRR 1,600,000 each and the order earns **IRR 800,000 in gross profit at a 25% margin**. Thirteen units remain in stock.

Now the customer returns one unit for a full refund. The warehouse inspection changes the financial outcome.

| Outcome | Sellable stock | Gross profit on the order |
| --- | --- | --- |
| The unit goes back on the shelf | 14 | IRR 400,000 profit |
| The unit is damaged and its cost stays on the order | 13 | IRR 800,000 loss |

Managers can review individual orders or export sales, gross profit and stock movements for a date range. Net merchandise sales reflect discounts and refunded items. Shipping and tax are excluded from merchandise profit. Each stock movement records its reason, reference and before-and-after quantities. Product-specific low-stock alerts help buyers decide when to replenish.

### From a spreadsheet to a searchable storefront

- **Bulk catalog management.** Preview up to 5,000 Excel or CSV rows per file. Review new products, price changes, stock differences and row-level errors before committing. An SKU and quantity are enough for a stock update.
- **Automatic photo matching.** Upload photos for many products together. Axaro uses `HP-240.jpg` as the cover for SKU `HP-240`, places the numbered files in gallery order and reports the result for each image.
- **Product discovery.** Managers arrange featured products and choose automatic or manual placement for new arrivals. Shoppers can pause the animated showcase, open a brand page, filter cables by length and connector or narrow down flash drives by capacity and interface.
- **Local campaigns.** Offer automatic free delivery in one city for a weekend, set a minimum basket value or issue a discount code with a spending cap and usage limit.

### Checkout, fulfillment and operations

Guests can check out without an account. Returning customers can sign in with a password or a one-time code, use a saved address or pin their destination on a map. At checkout, the store distinguishes shipping collected with the order, freight paid directly to the carrier on delivery and free shipping.

For a bank transfer, the customer submits a receipt image. Axaro stores it encrypted. Authorized staff confirm the deposit against the bank account before marking the order paid. The store can also configure a separate Zarinpal checkout with server-side payment verification.

Staff print invoices and track the order code, bank reference and shipment number separately. Customers can request returns for selected items. The refund estimate accounts for item quantities, discounts and taxes. The retailer sends the refund and records it in Axaro. Configured SMS notifications cover payment, processing and reminders for unpaid orders.

### Operations and integrations

The full PHP 8.3 application includes an installer and an optional 64-product sample catalog. It supports four staff roles, activity logs, encrypted backups and 35 documented API operations for catalog, customer and management workflows. Visitor reports and group discount tools are in the v2 package; their availability on the live store has not been verified.

CSV and XML feeds support file-based marketplace listings. Automated marketplace order synchronization and live carrier quotes are outside this release. Live gateway payments and SMS delivery depend on provider configuration.

The [screenshots](#screenshots) distinguish the bilingual v2 preview from the Persian store. The accounting example and photo-matching illustration use fictional data. [Vazirmatn](preview/assets/OFL.txt) is distributed under the SIL Open Font License. Product names and trademarks belong to their respective owners.
