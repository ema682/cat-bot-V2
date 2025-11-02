# Cat-BOT v2 (Cari-style UI) — Light/Dark + JA/EN

**EN / 日本語 は下にあります**

---

## 🇺🇸 English

### Overview
Cat-BOT v2 is a minimal Discord dashboard starter:
- Discord OAuth2 login (Express + EJS)
- Cari-bot style UI
- Light/Dark theme toggle (persisted in browser)
- JP/EN language toggle (in-page i18n)

> v2 focuses on UI. Action buttons are placeholders. v3 will wire actual Discord operations.

### Getting Started

1. **Clone & install**
```bash
git clone https://github.com/YOUR_GITHUB/cat-bot-v2.git
cd cat-bot-v2
npm install
```
2. **Configure environment**
- Copy `web/.env.example` to `.env` (for local), or set variables in Render
- Add your Discord Application values

```
TOKEN=YOUR_DISCORD_BOT_TOKEN
CLIENT_ID=YOUR_DISCORD_APP_ID
CLIENT_SECRET=YOUR_DISCORD_CLIENT_SECRET
REDIRECT_URI=https://YOUR_RENDER_HOST.onrender.com/callback
PORT=3000
```

3. **Discord Developer Portal**
- OAuth2 → Redirects: `https://YOUR_RENDER_HOST.onrender.com/callback`
- Bot → Privileged Gateway Intents: enable Presence, Server Members, Message Content

4. **Run**
```bash
npm start
# open http://localhost:3000 (will redirect to /login)
```

5. **Deploy to Render**
- New Web Service → Connect GitHub repo
- **Start Command**: `node web/app.js`
- **Environment**: Node 20.x (already set in `package.json`)
- Add Environment Variables as above

### Project Structure
```
web/
  app.js
  .env.example
  views/
    login.ejs
    dashboard.ejs
    partials/
      header.ejs
      footer.ejs
  public/
    css/ (style.css, theme-light.css, theme-dark.css)
    js/  (theme.js, lang.js, dashboard.js)
```

---

## 🇯🇵 日本語

### 概要
Cat-BOT v2 は最小構成の Discord 管理ダッシュボードです：
- Discord OAuth2 ログイン（Express + EJS）
- Cari-bot 風の UI
- Light/Dark テーマ切替（ブラウザ保存）
- 日本語/英語 切替（ページ内で即反映）

> v2 は UI 重視。各ボタンはダミーです。v3 で実際の Discord 操作に接続予定。

### 使い方

1. **取得 & インストール**
```bash
git clone https://github.com/YOUR_GITHUB/cat-bot-v2.git
cd cat-bot-v2
npm install
```

2. **環境変数設定**
- `web/.env.example` を参考に Render の **Environment Variables** に登録
- Discord アプリの値を入力

```
TOKEN=あなたのDiscord Botトークン
CLIENT_ID=アプリケーションID
CLIENT_SECRET=クライアントシークレット
REDIRECT_URI=https://YOUR_RENDER_HOST.onrender.com/callback
PORT=3000
```

3. **Developer Portal**
- OAuth2 → Redirects に `https://YOUR_RENDER_HOST.onrender.com/callback` を追加
- Bot → Privileged Gateway Intents を ON（Presence, Server Members, Message Content）

4. **ローカル起動**
```bash
npm start
# http://localhost:3000 を開く（/login にリダイレクト）
```

5. **Render へデプロイ**
- Web Service を作成 → GitHub を接続
- **Start Command**: `node web/app.js`
- Node 20.x（`package.json` に記載済み）
- 環境変数を追加

### 構成
```
web/
  app.js
  .env.example
  views/
    login.ejs
    dashboard.ejs
    partials/
      header.ejs
      footer.ejs
  public/
    css/ (style.css, theme-light.css, theme-dark.css)
    js/  (theme.js, lang.js, dashboard.js)
```

---

### Notes
- Replace `YOUR_RENDER_HOST` with your actual Render subdomain, e.g. `cat-bot-v2`.
- Keep your secrets out of Git. Use Render's Environment Variables.
