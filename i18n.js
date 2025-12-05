// simple i18n: auto-detect and toggle FR/AR
(function(){
  function setLang(l){
    document.documentElement.lang = l;
    document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-fr]').forEach(el=>{
      const fr = el.getAttribute('data-fr')||'';
      const ar = el.getAttribute('data-ar')||'';
      el.innerHTML = l === 'fr' ? fr : ar;
    });
  }

  // default: detect browser
  const nav = navigator.language || navigator.userLanguage || 'fr';
  const defaultLang = nav.startsWith('ar') ? 'ar' : 'fr';
  setLang(defaultLang);

  window.toggleLang = function(){
    const cur = document.documentElement.lang;
    setLang(cur === 'fr' ? 'ar' : 'fr');
  }

  document.addEventListener('click', function(e){
    if(e.target && e.target.id === 'lang-toggle') toggleLang();
  });
})();
