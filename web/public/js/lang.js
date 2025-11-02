// Simple in-page i18n (JA/EN)
(function(){
  const key = "catbot_lang";
  const dict = {
    en: {
      title: "Cat-BOT Dashboard",
      login_desc: "Sign in with Discord to use the dashboard.",
      login_button: "Login with Discord",
      welcome: "Welcome, ",
      san: "",
      intro: "Use the cards below to manage your server. (UI only in v2)",
      category: "Category Management",
      clone_category: "Clone Category",
      save_template: "Save Template",
      roles: "Role Management",
      clone_role: "Clone Role",
      copy_perms: "Copy Permissions",
      settings: "Settings",
      settings_desc: "Theme & Language persist in your browser.",
      reset: "Reset",
      logout: "Logout"
    },
    jp: {
      title: "Cat-BOT ダッシュボード",
      login_desc: "ダッシュボードを使うには Discord でログインします。",
      login_button: "Discordでログイン",
      welcome: "ようこそ、",
      san: "さん！",
      intro: "下のカードからサーバーを管理できます。（v2はUIのみ）",
      category: "カテゴリ管理",
      clone_category: "カテゴリ複製",
      save_template: "テンプレ保存",
      roles: "ロール管理",
      clone_role: "ロール複製",
      copy_perms: "権限コピー",
      settings: "設定",
      settings_desc: "テーマと言語はブラウザに保存されます。",
      reset: "リセット",
      logout: "ログアウト"
    }
  };

  function apply(lang){
    const t = dict[lang] || dict.jp;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (key in t) el.textContent = t[key];
    });
    localStorage.setItem(key, lang);
  }

  const current = localStorage.getItem(key) || "jp";
  apply(current);

  const jpBtn = document.getElementById("lang-jp");
  const enBtn = document.getElementById("lang-en");
  if(jpBtn) jpBtn.addEventListener("click", ()=>apply("jp"));
  if(enBtn) enBtn.addEventListener("click", ()=>apply("en"));
})();
