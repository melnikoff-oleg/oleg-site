import { prompt, version } from "./kit";

export const dynamic = "force-static";
const safe = prompt.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const pdf = "/ai-native-engineer/The-five-levels-of-an-AI-native-engineer.pdf";

export function GET() {
  return new Response(`<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Как опубликовать гайд на quala.dev</title>
<meta name="robots" content="noindex,nofollow">
<meta name="description" content="Готовая страница, PDF и промпт для Claude Code. Как подключить отправку гайда через Resend.">
<meta property="og:title" content="Quala · Как опубликовать гайд на quala.dev">
<meta property="og:image" content="https://www.oleg.ae/ai-native-engineer/share.jpg">
<link rel="icon" href="/ai-native-engineer/leaf.svg">
<link rel="stylesheet" href="/quala-setup/setup.css">
<script src="/quala-setup/copy.js" defer></script>
</head>
<body>
<header><a class="logo" href="https://quala.dev/"><img src="/ai-native-engineer/leaf.svg" alt="" width="33" height="33">quala</a>
<a class="view" href="/ai-native-engineer" target="_blank" rel="noopener">Посмотреть лендинг <span aria-hidden="true">↗</span></a></header>
<main>
<section class="hero">
 <div>
 <p class="kicker">The five levels of an AI-native engineer</p>
 <h1>Как запустить гайд<br>на <em>quala.dev</em></h1>
 <p class="intro">Вставьте промпт в Claude Code, открыв проект quala.dev. Claude скачает файлы и настроит отправку PDF через Resend.</p>
 <div class="actions"><button type="button" id="copy">
 <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M15 5V4a2 2 0 0 0-2-2H5a3 3 0 0 0-3 3v8a2 2 0 0 0 2 2h1"/></svg><span>Скопировать промпт</span></button>
 <a href="#prompt" id="show">Прочитать промпт</a></div>
 <div id="status" role="status"></div>
 </div>
 <a class="cover" href="${pdf}" target="_blank" rel="noopener" aria-label="Открыть PDF"><img src="/ai-native-engineer/sample-1.webp" width="1080" height="1350" alt="Обложка гайда Quala"></a>
</section>
<details id="prompt">
 <summary>Промпт для Claude Code</summary>
 <pre lang="en" tabindex="0">${safe}</pre>
 <a href="/quala-setup/claude-code.txt" download>Скачать промпт в TXT</a>
</details>
<div class="below">
<section class="how">
 <h2>Что понадобится от вас</h2>
 <p>Если у Claude уже есть доступ к нужным сервисам, можно сразу перейти к проверке.</p>
 <ol>
  <li><h3>Подтвердить домен в Resend</h3>
  В разделе <a href="https://resend.com/domains" target="_blank" rel="noopener">Domains ↗</a> выберите подтверждённый домен Quala. Для нового домена добавьте записи DNS, которые покажет Resend, и дождитесь статуса Verified.</li>
  <li><h3>Настроить отправку и сбор заявок</h3>
  В настройках хостинга задайте <code>RESEND_API_KEY</code> с <a href="https://resend.com/api-keys" target="_blank" rel="noopener">правом отправки ↗</a> и <code>QUALA_GUIDE_FROM</code> с адресом на подтверждённом домене. Claude подключит базу сайта или подскажет, как настроить приватное хранилище Supabase. Ключи вводите только в настройках сервера.</li>
  <li><h3>Проверить готовую страницу</h3>
  Откройте <code>quala.dev/ai-native-engineer</code> после публикации. Введите свой email. Проверьте, что пришло одно письмо от Quala с PDF и рабочей ссылкой, а заявка появилась в базе.</li>
 </ol>
</section>
<aside>
 <h2>Материалы</h2>
 <p>Промпт уже содержит ссылку на архив. Если Claude попросит файл, скачайте ZIP и передайте ему.</p>
 <a class="file" href="/quala-setup/quala-guide.zip?v=${version}" download="quala-guide.zip"><span>Код и материалы<small>ZIP · 1,5 МБ</small></span>↓</a>
 <a class="file" href="${pdf}" target="_blank" rel="noopener"><span>Готовый гайд<small>PDF · 8 страниц</small></span>↗</a>
 <a class="file" href="/quala-setup/email.html" target="_blank" rel="noopener"><span>Пример письма<small>HTML · Resend</small></span>↗</a>
</aside>
</div>
</main>
</body>
</html>`, {headers:{"Content-Type":"text/html; charset=utf-8","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"no-referrer"}});
}
