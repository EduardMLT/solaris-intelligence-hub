# Solaris Intelligence Hub — дослідження API новин і перекладу

**Дата дослідження — 20 грудня 2026 року.**

Мета дослідження — знайти безплатні джерела новин сонячної енергетики для статичного сайту з українським інтерфейсом. Браузер має отримувати дані безпосередньо, без API-ключів і власного сервера. Для картки й детального перегляду потрібні заголовок, дата, джерело, анонс, посилання на оригінал і, за наявності, зображення.

**Для навчального MVP рекомендовано Solar Power World.** Один запит повернув дані для 10 карток разом з адресами фото. Edge відкрив усі 10 зображень. Другим джерелом варто додати **pv magazine** для ширшого міжнародного охоплення. **«Хмарочос»** доцільно відкласти через нерелевантні результати й проблеми із завантаженням фото.

## 1. Як проводили перевірку

- **HTTP.** Виконували GET-запити без ключів та авторизації. Перевіряли статус, формат відповіді, дати, текстові поля, медіадані й заголовки CORS. Для запитів передавали тестовий `Origin` — `http://localhost:5173` або `https://solaris.example`.
- **Браузер.** У Microsoft Edge 159.0.4402.72 у режимі Headless через Chrome DevTools Protocol (CDP) відкривали тимчасову сторінку на `http://localhost`. Зі сторінки викликали `fetch()`, читали JSON і перевіряли фотографії через `Image.decode()` та їхні фактичні розміри. Захист CORS залишався ввімкненим.
- **Межі перевірки.** У браузері перевірено три джерела новин і два способи перекладу. Для решти джерел є лише результати HTTP-запитів. Показники стосуються вибірок на дату дослідження. Доступ із майбутнього домену сайту ще не перевіряли.

## 2. HTTP-перевірка джерел новин

Посилання в таблицях ведуть на перевірені маршрути API або RSS. Видача змінюється з появою нових матеріалів. Дата в колонці «Найновіший запис» стосується конкретної пошукової вибірки.

| Джерело та запит | Мова | HTTP | Найновіший запис | Спостереження |
|---|---|---|---|---|
| [Solar Power World](https://www.solarpowerworldonline.com/wp-json/wp/v2/posts?search=solar&per_page=10&_embed=wp:featuredmedia&_fields=id,date_gmt,link,title,excerpt,featured_media,_links,_embedded) | Англійська | 200 | 20.12.2026 | 10 анонсів і 10 адрес фото у відповіді списку |
| [pv magazine](https://www.pv-magazine.com/wp-json/wp/v2/posts?search=solar&per_page=10&_fields=id,date_gmt,link,title,excerpt,featured_media) | Англійська | 200 | 19.12.2026 | 10 анонсів. У тесті з `_embed` адрес фото не було. [Окремий запит до медіатеки](https://www.pv-magazine.com/wp-json/wp/v2/media/153774?_fields=id,source_url) повернув URL |
| [Хмарочос](https://hmarochos.kiev.ua/wp-json/wp/v2/posts?search=%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD%20%D0%BF%D0%B0%D0%BD%D0%B5%D0%BB&per_page=10&_embed=wp:featuredmedia&_fields=id,date_gmt,link,title,excerpt,featured_media,_links,_embedded) | Українська | 200 | 17.12.2026 | 10 анонсів і 10 адрес фото. Частина матеріалів лише побіжно стосується сонячної енергетики |
| [ШоТам](https://shotam.info/wp-json/wp/v2/posts?search=%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD%20%D0%B5%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D1%81%D1%82%D0%B0%D0%BD%D1%86&per_page=10&_embed=wp:featuredmedia&_fields=id,date_gmt,link,title,excerpt,featured_media,_links,_embedded) | Українська | 200 | 25.11.2026 | 10 анонсів і 10 адрес фото. За запитом `сонячн електростанц` після 20.09.2026 знайдено лише два записи |
| [BizAgro](https://bizagro.com.ua/wp-json/wp/v2/posts?search=%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD%20%D0%B5%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D1%81%D1%82%D0%B0%D0%BD%D1%86&per_page=10&_embed=wp:featuredmedia&_fields=id,date_gmt,link,title,excerpt,featured_media,_links,_embedded) | Українська | 200 | 15.12.2026 | 10 анонсів і 10 адрес фото. Результати включали матеріали про аграрне обладнання |
| [PV Tech](https://www.pv-tech.org/wp-json/wp/v2/posts?per_page=5&_fields=id,date_gmt,link,title,excerpt,featured_media&search=solar) | Англійська | 200 | 18.12.2026 | Список і [окремий запис із фото](https://www.pv-tech.org/wp-json/wp/v2/posts/178752?_embed=wp:featuredmedia&_fields=id,title,date_gmt,excerpt,link,_links,_embedded) доступні. Є обмеження на повторне використання матеріалів |

У відповідях цих шести джерел сервери дозволяли тестовий `Origin`. Наявність URL у JSON сама собою не підтверджує, що браузер зможе показати зображення.

### Інші перевірені джерела

| Джерело та запит | Результат | Обмеження для каталогу |
|---|---|---|
| [GDELT DOC 2.0, англійська](https://api.gdeltproject.org/api/v2/doc/doc?query=%22solar%20energy%22%20sourcelang%3Aenglish&mode=artlist&format=json&timespan=7d&maxrecords=10&sort=datedesc) і [українська](https://api.gdeltproject.org/api/v2/doc/doc?query=%22solar%20energy%22%20sourcelang%3Aukrainian&mode=artlist&format=json&timespan=30d&maxrecords=10&sort=datedesc) | Два тайм-аути з’єднання | Отримання новин не підтверджено |
| [Hacker News через Algolia](https://hn.algolia.com/api/v1/search_by_date?query=solar%20energy&tags=story&hitsPerPage=5) | HTTP 200, 5 записів | Є заголовки й дати, бракує готових анонсів та фото для карток |
| [Google News RSS](https://news.google.com/rss/search?q=%22%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD%D1%96%20%D0%B5%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D1%81%D1%82%D0%B0%D0%BD%D1%86%D1%96%D1%97%22%20OR%20%22%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD%D1%83%20%D0%B5%D0%BB%D0%B5%D0%BA%D1%82%D1%80%D0%BE%D1%81%D1%82%D0%B0%D0%BD%D1%86%D1%96%D1%8E%22%20when%3A14d&hl=uk&gl=UA&ceid=UA:uk) | HTTP 200, 61 запис | У відповіді не було `Access-Control-Allow-Origin` для прямого читання стрічки з іншого домену |
| [ITC.ua](https://itc.ua/wp-json/wp/v2/posts?per_page=5&_fields=id,date_gmt,link,title,excerpt,featured_media&search=%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD) і [маршрут /ua/](https://itc.ua/ua/wp-json/wp/v2/posts?per_page=5&_fields=id,date_gmt,link,title,excerpt,featured_media&search=%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD) | HTTP 403 | Обидва запити повернули сторінку захисту |
| ЕкоПолітика — [posts](https://ecopolitic.com.ua/wp-json/wp/v2/posts?per_page=5&_fields=id,date_gmt,link,title,excerpt,featured_media&search=%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD) і [news](https://ecopolitic.com.ua/wp-json/wp/v2/news?per_page=5&_fields=id,date_gmt,link,title,excerpt,featured_media&search=%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD&lang=uk) | HTTP 200 і 404 | Порожній список у `posts`, маршрут `news` не знайдено |
| [CleanTechnica](https://cleantechnica.com/wp-json/wp/v2/posts?per_page=5&_fields=id,date_gmt,link,title,excerpt,featured_media&search=solar) | Тайм-аут | Відповідь не отримано |
| [Рубрика](https://rubryka.com/wp-json/wp/v2/posts?per_page=10&_fields=id,date_gmt,link,title,excerpt,featured_media&search=%D0%A1%D0%95%D0%A1&after=2026-09-20T00:00:00) | HTTP 200 для `СЕС`, тайм-аути інших запитів | У заголовках змішані мовні версії, багато нерелевантних збігів |
| [NewsAuto](https://newsauto.com.ua/wp-json/wp/v2/posts?per_page=10&_fields=id,date_gmt,link,title,excerpt,featured_media&search=%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD&after=2026-09-20T00:00:00) | HTTP 200 | У вибірці були новини про автомобілі й зарядні станції |
| [ExPro](https://expro.com.ua/wp-json/wp/v2/posts?per_page=5&_fields=id,date_gmt,link,title,excerpt,featured_media&search=%D0%A1%D0%95%D0%A1) і [Укрінформ](https://www.ukrinform.ua/wp-json/wp/v2/posts?per_page=10&_fields=id,date_gmt,link,title,excerpt,featured_media&search=%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD&after=2026-09-20T00:00:00) | HTTP 404 | Перевірені маршрути WordPress не знайдено |
| [AgroPortal](https://agroportal.ua/wp-json/wp/v2/posts?per_page=10&_fields=id,date_gmt,link,title,excerpt,featured_media&search=%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD&after=2026-09-20T00:00:00) | HTTP 500 | Сервер повернув помилку |
| [Kosatka.Media](https://kosatka.media/wp-json/wp/v2/posts?per_page=5&_fields=id,date_gmt,link,title,excerpt,featured_media&search=%D0%A1%D0%95%D0%A1) | Тайм-аут | Відповідь не отримано |
| [www.renewables.org.ua](https://www.renewables.org.ua/wp-json/wp/v2/posts?per_page=10&_fields=id,date_gmt,link,title,excerpt,featured_media&search=%D1%81%D0%BE%D0%BD%D1%8F%D1%87%D0%BD&after=2026-09-20T00:00:00) | `ENOTFOUND` | Не вдалося визначити адресу домену |

Помилки стосуються перевірених маршрутів і часу тестування. Вони не виключають існування в цих видань інших способів доступу до новин.

## 3. Браузерна перевірка в Microsoft Edge

| Перевірка | Solar Power World | pv magazine | Хмарочос |
|---|---|---|---|
| Пошуковий запит | `solar` | `solar` | `сонячн панел` |
| Список новин через `fetch()` | HTTP 200, JSON | HTTP 200, JSON після спрощення запиту | HTTP 200, JSON |
| Непорожні заголовки | 10/10 | 10/10 | 10/10 |
| Коректні дати | 10/10 | 10/10 | 10/10 |
| Непорожні анонси | 10/10 | 10/10 | 10/10 |
| Довжина очищених анонсів | 312–432 символи | 174–416 символів | 352–451 символ |
| Отримані адреси фото | 10/10 | 10/10 через медіатеку | 10/10 |
| **Фото, які Edge завантажив і декодував** | **10/10** | **10/10** | **0/10** |
| Окремий запис з анонсом і відповідним ID | [HTTP 200](https://www.solarpowerworldonline.com/wp-json/wp/v2/posts/115796?_fields=id,link,date_gmt,title,excerpt) | [HTTP 200](https://www.pv-magazine.com/wp-json/wp/v2/posts/76687?_fields=id,link,date_gmt,title,excerpt) | [HTTP 200](https://hmarochos.kiev.ua/wp-json/wp/v2/posts/321497?_fields=id,link,date_gmt,title,excerpt) |

### Solar Power World

Параметр `_embed=wp:featuredmedia` дозволив отримати адреси фото разом зі списком. Розміри декодованих зображень становили від 500 × 214 до 500 × 500 пікселів. Файли фотографій браузер завантажував окремо. Серед публікацій були матеріали про сонячні станції та накопичення енергії.

- 20.12.2026 — [Sunlink launches online solar marketplace](https://www.solarpowerworldonline.com/2026/12/sunlink-launches-online-solar-marketplace/)
- 11.12.2026 — [Arevon brings utility-scale solar facility online in Illinois](https://www.solarpowerworldonline.com/2026/12/arevon-brings-new-utility-scale-solar-facility-online-in-illinois/)
- 06.12.2026 — [The energy storage system surge](https://www.solarpowerworldonline.com/2026/12/the-energy-storage-system-surge/)

### pv magazine

Перший браузерний запит з `_embed` перевищив тайм-аут 25 секунд. Спрацювали два запити — список без `_embed` і груповий запит до `/wp-json/wp/v2/media` з параметром `include` за значеннями `featured_media`. Для 10 публікацій медіатека повернула 10 записів. Браузер відкрив JPEG і WebP. Усі новини у вибірці датовані 18–19 грудня 2026 року.

- 19.12.2026 — [New metric assesses pole-mounted solar performance based on footprint](https://www.pv-magazine.com/2026/12/19/new-metric-assesses-pole-mounted-solar-performance-based-on-footprint/)
- 19.12.2026 — [Storage takes center stage in Italy](https://www.pv-magazine.com/2026/12/19/storage-takes-center-stage-in-italy/)
- 18.12.2026 — [Poland’s solar capacity to overtake coal in 2027](https://www.pv-magazine.com/2026/12/18/polands-solar-capacity-to-overtake-coal-in-2027/)

### Хмарочос

У 3 із 10 заголовків прямо згадано сонячну енергетику або панелі. Edge повідомив про `net::ERR_BLOCKED_BY_ORB` і `EncodingError: The source image cannot be decoded.` Повторна перевірка чотирьох записів за запитом `сонячн електростанц` і спроба відкрити оригінальні фото також не дали результату. Точну причину блокування не встановлено.

- 11.12.2026 — [Як відключення електроенергії змінюють вимоги до девелопменту](https://hmarochos.kiev.ua/2026/12/11/yak-vidklyuchennya-elektroenergiyi-zminyuyut-vymogy-do-developmentu/)
- 26.11.2026 — [У київському UNIT.City збудували ще одну сонячну електростанцію над паркінгом](https://hmarochos.kiev.ua/2026/11/26/sonyachnyj-dah-dlya-317-avto-u-kyyivskomu-unit-city-zbuduvaly-shhe-odnu-elektrostancziyu-nad-parkingom/)
- 13.11.2026 — [Дивіться знімки переможців нової премії архітектурної фотографії](https://hmarochos.kiev.ua/2026/11/13/ogolosheno-peremozhcziv-pershoyi-premiyi-perspa-awards-na-najkrashhi-rakursy-u-fotografiyi-arhitektury-sered-peremozhcziv-znimok-italijskogo-teatru-ta-kadry-mecheti/)

## 4. Переклад з англійської українською

### Microsoft Edge Translator API

На `localhost` браузер підтвердив безпечний контекст і наявність `window.Translator`. Для пари `en → uk` метод `Translator.availability()` спочатку повернув `downloadable`. Під час тесту створення перекладача була активна взаємодія користувача.

Перша спроба з лімітом 105 секунд завершилася на 62% завантаження моделі. У повторному тесті завантаження досягло 100%, `Translator.create()` спрацював, обидва тексти було перекладено. Кінцевий статус — `available`. Успішний тест разом із завантаженням моделі тривав 191 секунду.

Модель завантажували в тимчасовий профіль, який після тесту видалено. Готовність моделі в основному профілі користувача й інших браузерах не перевіряли. [Документація Microsoft](https://learn.microsoft.com/en-us/microsoft-edge/web-ai/translator-api).

### MyMemory

[Тестовий запит без ключа](https://api.mymemory.translated.net/get?q=The%20new%20solar%20power%20plant%20will%20supply%20electricity%20to%20three%20schools.&langpair=en%7Cuk) спрацював і під час HTTP-перевірки, і через браузерний `fetch()` на `localhost`. Отримано HTTP 200, JSON і `responseStatus` 200.

За [умовами безплатного доступу](https://mymemory.translated.net/doc/usagelimits.php) анонімна квота становить 5 000 символів на добу. [Специфікація API](https://mymemory.translated.net/doc/spec.php) обмежує параметр `q` 500 байтами UTF-8 на запит. Це документовані обмеження. Під час тесту квоту не вичерпували. [Умови сервісу](https://mymemory.translated.net/terms-and-conditions) передбачають довгострокове збереження переданих текстів.

### Фактичні переклади

| Оригінал | Edge Translator API | MyMemory |
|---|---|---|
| The new solar power plant will supply electricity to three schools. | Нова сонячна електростанція забезпечуватиме електроенергією три школи. | Нова сонячна електростанція постачатиме електроенергію трьом школам. |
| Sunlink launches online solar marketplace | Sunlink запускає онлайн-ринок сонячних батарей | Цей заголовок не тестували |

У перекладі заголовка Edge звузив значення `solar` до «сонячних батарей». Для перевірки термінології варто залишити читачеві доступ до оригіналу.

## 5. Рекомендації для MVP і подальшого розширення

1. **Почати із Solar Power World.** Отримувати по 10 записів через [WordPress REST API](https://developer.wordpress.org/rest-api/reference/posts/). Для деталей використовувати анонс і пряме посилання на видання. Передбачити резервну ілюстрацію для недоступних фото.
2. **Показувати каталог одразу.** Англомовні заголовки перекладати автоматично після відображення, анонси — після відкриття деталей. Українські тексти залишати без змін. Зберігати успішні переклади локально й повторно використовувати їх, доки оригінал не змінився.
3. **Використовувати браузерний перекладач першим, MyMemory — як резерв.** Довгі анонси розділяти за реченнями з урахуванням ліміту в байтах. Передавати лише публічні тексти новин. Якщо переклад недоступний або квоту вичерпано, залишати оригінал.
4. **Додати pv magazine для міжнародних і технологічних новин.** Отримувати фото одним груповим запитом через [WordPress Media API](https://developer.wordpress.org/rest-api/reference/media/). Об’єднувати стрічки за датою, усувати дублікати й зберігати доступ до одного джерела при збої іншого.
5. **Розширити українську частину каталогу.** Перевірити «ШоТам» і BizAgro в браузері за тією самою методикою. Для «Хмарочоса» повторно перевірити фото й точність пошуку. Окремо оцінювати, скільки тематичних матеріалів кожне джерело дає за однаковий період.
6. **Перед публічним запуском** повторити перевірки з домену розміщення й уточнити дозволи на анонси, переклади та фото. Доступ до API сам по собі не підтверджує права на повторне розміщення. [pv magazine](https://www.pv-magazine.com/legal/legal-notice/) обмежує використання матеріалів. З огляду на [умови PV Tech](https://www.pv-tech.org/terms-of-use/) це джерело рекомендовано відкласти до отримання дозволу.
