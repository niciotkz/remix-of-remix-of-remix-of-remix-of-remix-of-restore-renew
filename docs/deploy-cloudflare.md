# Деплой пилота на Cloudflare

Сайт работает как Cloudflare Worker, база — Cloudflare D1. Таблицы создаются сами при первом запросе.
Это вариант для пилота: данные хранятся за пределами Казахстана. Для настоящих студентов вуза
нужен сервер в РК (сборка Nitro `node-server` и SQLite-файл, см. README).

Команды ниже запускаются из папки проекта. Если `npx wrangler` падает с ошибкой `ECOMPROMISED`,
поставьте Wrangler отдельно: `npm install -g wrangler@4` и пишите просто `wrangler`.

## 1. Google: получить Client ID

1. Откройте [Google Cloud Console](https://console.cloud.google.com/) и создайте проект, например `proto-ai`.
2. **APIs & Services → OAuth consent screen:** тип **External**, название приложения, почта поддержки.
   Пока приложение в режиме **Testing**, войти смогут только адреса из списка **Test users** —
   добавьте туда свои и пилотной группы, или нажмите **Publish app**.
3. **APIs & Services → Credentials → Create credentials → OAuth client ID:** тип **Web application**.
   В **Authorized JavaScript origins** добавьте:
   - адрес сайта, например `https://proto-ai.<ваш-поддомен>.workers.dev` или свой домен;
   - `http://localhost:8080` — для проверки на своём компьютере.

   Redirect URI не нужен: кнопка открывает окно Google и возвращает подписанный токен,
   а сервер проверяет его подпись. Секрет клиента (Client secret) сайту не нужен.
4. Скопируйте **Client ID** (вида `1234-abc.apps.googleusercontent.com`) в `wrangler.jsonc`,
   в поле `vars.GOOGLE_CLIENT_ID`. Это публичное значение, его можно хранить в репозитории.

## 2. Cloudflare: база и первый деплой

```bash
npx wrangler login
```

Откроется браузер: войдите в свой аккаунт Cloudflare.

```bash
npx wrangler d1 create proto-ai-remix-lms
```

Скопируйте `database_id` из ответа в `wrangler.jsonc` вместо нулей.

```bash
npm run build
```

```bash
npx wrangler deploy --config .output/server/wrangler.json
```

Wrangler напечатает адрес сайта. **Сразу зарегистрируйтесь первым:** первый аккаунт становится
администратором. Затем на `/admin` возьмите код ППС для преподавателей, а в группах — коды для студентов.

## Файлы проектов (R2)

Студенты загружают к РК2 ZIP с кодом, презентацию, видео и отчёт. Файлы хранятся в R2.
Один раз включите R2 в панели Cloudflare (R2 Object Storage → Purchase / Enable; бесплатно до 10 ГБ)
и создайте хранилище:

```bash
npx wrangler r2 bucket create proto-ai-remix-files
```

Без него сайт работает, но загрузка файлов отвечает «Загрузка файлов на сайте ещё не включена».
Один файл — до 100 МБ: больше бесплатный план Cloudflare в запросе не принимает.

## 3. ИИ-ассистент (по желанию)

```bash
npx wrangler secret put ANTHROPIC_API_KEY --config .output/server/wrangler.json
```

Ключ вводится в терминале и хранится у Cloudflare как секрет, в репозиторий он не попадает.

## 4. Обновления

После изменений в коде:

```bash
npm run build
```

```bash
npx wrangler deploy --config .output/server/wrangler.json
```

Новые миграции базы применяются сами при первом запросе.

## 5. Резервные копии

D1 хранит историю изменений (Time Travel), к ней можно откатиться:

```bash
npx wrangler d1 time-travel info proto-ai-remix-lms
```

Полная выгрузка в файл:

```bash
npx wrangler d1 export proto-ai-remix-lms --remote --output backup.sql
```

Файл `backup.sql` содержит личные данные студентов: не кладите его в репозиторий.

## Вход через Google на своём компьютере

В PowerShell перед `npm run dev`:

```powershell
$env:GOOGLE_CLIENT_ID = "1234-abc.apps.googleusercontent.com"
```

Без `GOOGLE_CLIENT_ID` кнопка Google не показывается, вход по почте и паролю работает как раньше.
