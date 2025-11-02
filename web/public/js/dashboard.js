// Placeholder for future interactive actions
document.getElementById("reset-preferences")?.addEventListener("click", ()=>{
  localStorage.removeItem("catbot_theme");
  localStorage.removeItem("catbot_lang");
  location.reload();
});
