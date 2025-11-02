// Theme toggler with localStorage
(function(){
  const key = "catbot_theme";
  const lightCSS = document.getElementById("theme-light-css");
  const darkCSS  = document.getElementById("theme-dark-css");

  function apply(theme){
    if(theme === "light"){
      lightCSS.disabled = false;
      darkCSS.disabled  = true;
      document.documentElement.dataset.theme = "light";
    }else{
      lightCSS.disabled = true;
      darkCSS.disabled  = false;
      document.documentElement.dataset.theme = "dark";
    }
    localStorage.setItem(key, theme);
  }

  // init
  apply(localStorage.getItem(key) || "dark");

  const btnLight = document.getElementById("theme-light");
  const btnDark  = document.getElementById("theme-dark");
  if(btnLight) btnLight.addEventListener("click", ()=>apply("light"));
  if(btnDark)  btnDark.addEventListener("click", ()=>apply("dark"));
})();
