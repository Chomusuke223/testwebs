const html = `<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ようこそ</title>
    <style>
        :root {
            color-scheme: light;
            font-family: "Segoe UI", "Hiragino Kaku Gothic Pro", Meiryo, sans-serif;
            background: #f4f7fb;
            color: #25314d;
        }
        * {
            box-sizing: border-box;
        }
        body {
            margin: 0;
            padding: 0;
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: #f4f7fb;
        }
        .page {
            width: min(1200px, 100%);
            margin: 24px;
            padding: 32px;
            background: #ffffff;
            border-radius: 24px;
            box-shadow: 0 20px 50px rgba(37, 49, 77, 0.12);
            overflow: hidden;
        }
        header {
            display: grid;
            gap: 16px;
            grid-template-columns: 1fr auto;
            align-items: center;
            border-bottom: 1px solid #e7ebf3;
            padding-bottom: 24px;
            margin-bottom: 32px;
        }
        header h1 {
            margin: 0;
            font-size: clamp(2rem, 2.5vw, 3rem);
            line-height: 1.05;
        }
        header p {
            margin: 0;
            color: #5a6484;
            max-width: 720px;
        }
        .badge {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 12px 18px;
            border-radius: 999px;
            background: linear-gradient(135deg, #7a8fff, #5ec1ff);
            color: #ffffff;
            font-weight: 700;
            font-size: 0.95rem;
            box-shadow: 0 10px 25px rgba(90, 97, 132, 0.18);
        }
        .features {
            display: grid;
            gap: 24px;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
        }
        .card {
            padding: 28px;
            border-radius: 20px;
            background: #f7f9ff;
            border: 1px solid #e7ecf8;
        }
        .card h2 {
            margin-top: 0;
            margin-bottom: 14px;
            font-size: 1.25rem;
            color: #1f2a47;
        }
        .card p {
            margin: 0;
            line-height: 1.8;
            color: #515f7a;
        }
        .hero {
            display: grid;
            gap: 28px;
            grid-template-columns: 1.4fr 1fr;
            align-items: center;
        }
        .hero .content {
            display: grid;
            gap: 20px;
        }
        .hero .content h2 {
            margin: 0;
            font-size: clamp(1.75rem, 2.5vw, 2.5rem);
        }
        .hero .content p {
            margin: 0;
            color: #5c677d;
            line-height: 1.85;
        }
        .hero .content a {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 14px 24px;
            border-radius: 999px;
            background: #4d8cff;
            color: #ffffff;
            text-decoration: none;
            font-weight: 700;
            transition: transform 0.2s ease, background 0.2s ease;
        }
        .hero .content a:hover {
            transform: translateY(-2px);
            background: #3a70e2;
        }
        .hero .image {
            display: grid;
            place-items: center;
        }
        .hero .image div {
            width: 100%;
            max-width: 460px;
            padding: 48px;
            border-radius: 32px;
            background: linear-gradient(180deg, rgba(92, 135, 255, 0.12), rgba(255, 255, 255, 0.85));
            border: 1px solid rgba(90, 136, 255, 0.14);
            box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.8);
        }
        .hero .image div::before {
            content: "";
            display: block;
            width: 100%;
            height: 220px;
            border-radius: 24px;
            background: linear-gradient(135deg, #6b84ff 0%, #68ddff 100%);
            margin-bottom: 20px;
        }
        .hero .image div p {
            margin: 0;
            color: #34415e;
            font-weight: 600;
            text-align: center;
        }
        footer {
            margin-top: 40px;
            padding-top: 24px;
            border-top: 1px solid #e7ebf3;
            color: #7b84a2;
            text-align: center;
            font-size: 0.95rem;
        }
        @media (max-width: 840px) {
            .hero {
                grid-template-columns: 1fr;
            }
            header {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="page">
        <header>
            <div>
                <span class="badge">Welcome</span>
                <h1>はじめまして。こちらはサンプルページです。</h1>
                <p>このページは見やすさと使いやすさを重視したレイアウトになっています。紹介欄、機能の説明、行動喚起を含む構成です。</p>
            </div>
        </header>

        <section class="hero">
            <div class="content">
                <h2>情報を整理し、印象的なデザインで伝えます</h2>
                <p>シンプルかつ洗練された見た目で、訪問者にわかりやすく伝えるデザインを実装しています。複数のセクションに分けて内容を紹介できます。</p>
                <a href="#features">詳しく見る</a>
            </div>
            <div class="image">
                <div>
                    <p>明るく整ったデザインのイメージブロック</p>
                </div>
            </div>
        </section>

        <section id="features" class="features">
            <article class="card">
                <h2>クリアな構成</h2>
                <p>見出し、本文、ボタンをバランスよく配置し、読みやすく楽しいページ設計を実現します。</p>
            </article>
            <article class="card">
                <h2>レスポンシブ対応</h2>
                <p>画面幅に合わせて自動でレイアウトが調整されます。スマホでもタブレットでも快適な閲覧体験を提供します。</p>
            </article>
            <article class="card">
                <h2>視覚のアクセント</h2>
                <p>グラデーションや影、ボタンのアニメーションで柔らかい印象を与えつつ、信頼感のあるデザインに仕上げています。</p>
            </article>
        </section>

        <footer>
            <p>このページはサンプルとして作成されました。必要に応じて内容や色味を調整できます。</p>
        </footer>
    </div>
</body>
</html>`;

const securityHeaders = {
  'Content-Security-Policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none';",
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'geolocation=(), microphone=(), camera=(), payment=(), usb=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'Cache-Control': 'public, max-age=3600, stale-while-revalidate=86400'
};

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event));
});

async function handleRequest(event) {
  const request = event.request;
  const url = new URL(request.url);
  const method = request.method.toUpperCase();

  if (method !== 'GET' && method !== 'HEAD') {
    return createResponse('Method Not Allowed', 405);
  }

  if (url.protocol !== 'https:' && request.headers.get('x-forwarded-proto') !== 'https') {
    return Response.redirect(`https://${request.headers.get('host') || url.hostname}${url.pathname}${url.search}`, 301);
  }

  const userAgent = request.headers.get('user-agent');
  if (!userAgent || userAgent.trim().length === 0) {
    return createResponse('Forbidden', 403);
  }

  if (url.pathname.includes('..') || /(%0d|%0a|%00)/i.test(url.pathname)) {
    return createResponse('Bad Request', 400);
  }

  return createResponse(html, 200, 'text/html; charset=utf-8');
}

function createResponse(body, status = 200, contentType = 'text/plain; charset=utf-8') {
  const headers = new Headers({
    'Content-Type': contentType,
    ...securityHeaders
  });
  return new Response(body, { status, headers });
}
