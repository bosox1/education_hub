# IFNMU Education Hub

Освітній хаб Івано-Франківського національного медичного університету на React 18 + Vite 5 + Tailwind CSS 3.
Замінює старий HTML-сайт (репозиторій `obulbuk07/eduhub`): увесь контент перенесено, старі адреси `*.html` перенаправляються на нові.

## Запуск

```bash
npm install
npm run dev       # локально: http://localhost:5173
npm run build     # збірка в dist/
```

Версії Vite і Tailwind закріплені без `^`. Rollup підмінений на WASM-версію (`overrides` у package.json),
бо Windows Smart App Control блокує його нативний бінарник. Tailwind 3 обрано свідомо: він не має нативних бінарників.

## Подкасти (один раз перед першим деплоєм)

MP3 (~230 МБ) не входять в архів. Скопіюйте їх зі старого репозиторію:

```bash
node scripts/copy-podcasts.mjs ../eduhub
```

Файли ляжуть у `public/media/podcasts/` (назви без дужок: `pod9 (2).mp3` → `pod9.mp3`).

## Сторінки

| Адреса | Що там |
|---|---|
| `/` | Головна: IFNMU Education Hub, пошук, розділи |
| `/hub` | Про освітній хаб, пошук по всіх матеріалах |
| `/hub/<розділ>` | Розділи з пошуком і фільтрами: `nursing`, `dentistry`, `pharmacy`, `medicine`, `pediatrics`, `cosmetology`, `rehabilitation` |
| `/hub/dentistry/podcasts` | Подкасти з плеєром |
| `/material/<id>` | Окремий навчальний блок |
| `/about`, `/authors`, `/nmt`, `/tccc` | Про коледж, автори, НМТ, курс TCCC |

## Де що лежить

```
src/
  data/catalog.json    розділи хабу й список матеріалів (назви, теги, обкладинки)
  data/pages.json      автори, НМТ, подкасти, фото головної
  data/about.js        текст сторінки «Про коледж»
  lib/catalog.js       розділи (назви, кольори, описи), контакти університету, пошук
  pages/               сторінки
  components/          шапка/футер, рядок матеріалу, пошук, слайдер
public/
  content/<id>.json    очищений HTML кожного матеріалу (вантажиться при відкритті)
  media/               картинки й файли зі старого сайту (стиснуті до 1800 px)
  _redirects           старі адреси → нові (Netlify)
scripts/
  convert_legacy.py    конвертер старого сайту (Python 3 + beautifulsoup4 + Pillow)
  copy-podcasts.mjs    копіювання подкастів
```

### Як додати новий матеріал

1. Створіть `public/content/<id>.json`: `{ "id": "...", "title": "...", "html": "<p>...</p>" }`.
   Відео YouTube вставляйте як `<div class="embed"><iframe src="https://www.youtube-nocookie.com/embed/ID" allowfullscreen></iframe></div>`,
   таблиці — у `<div class="table-wrap"><table>…</table></div>`.
2. Додайте запис у `src/data/catalog.json` → `materials` і блок у потрібний розділ `sections.<розділ>.items`
   (`href: "/material/<id>"`, `material: "<id>"`, `title`, `subtitle`, `image`).

Новий розділ: додайте ключ у `SECTION_ORDER` і `SECTION_META` (`src/lib/catalog.js`) та порожній розділ у `catalog.json` → `sections`.
Поки в розділі немає блоків, він показується як «Матеріали готуються». Фото для картки розділу — `pages.json` → `home.banners.<розділ>`
(розділи з фото показуються великими картками, без фото — компактним рядком).

Конвертер перезаписує `catalog.json`, `pages.json` і `public/content`, тому після ручних правок його вже не запускайте.

## Деплой на Netlify

Налаштування в `netlify.toml`: команда `npm run build`, папка `dist`. `public/_redirects` містить 301-перенаправлення
зі старих адрес і SPA-фолбек `/* /index.html 200`.
