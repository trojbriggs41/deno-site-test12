const html = (path: string) => `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Deno работает</title>
  <style>
    body { font-family: system-ui, sans-serif; padding: 24px; }
    .card { max-width: 520px; padding: 16px; border: 1px solid #ddd; border-radius: 14px; }
    code { background: #f5f5f5; padding: 2px 6px; border-radius: 6px; }
  </style>
</head>
<body>
  <div class="card">
    <h1>✅ Сайт на Deno Deploy</h1>
    <p>Путь: <code>${path}</code></p>
    <p>ID из /card/: <code>${path.startsWith("/card/") ? path.split("/")[2] ?? "" : ""}</code></p>
  </div>
</body>
</html>`;

Deno.serve((req) => {
  const url = new URL(req.url);
  const path = url.pathname;

  if (path === "/health") {
    return new Response("ok");
  }

  return new Response(html(path), {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
});
