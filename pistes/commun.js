/* L'Atelier 07 · pistes de refonte · petit outillage partagé */
(function(){
  "use strict";
  var A = window.A07 = {};

  A.slug = function(n){
    return String(n).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()
      .replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");
  };
  /* lien vers la vraie fiche du site (les pistes vivent dans /pistes/) */
  A.lien = function(r){
    var c = r.c === "entrees" ? "manger" : "boire";
    return "../#" + c + "/recette/" + A.slug(r.n);
  };
  A.par = function(nom){
    for (var i = 0; i < CARNET.length; i++) if (CARNET[i].n === nom) return CARNET[i];
    return null;
  };
  A.compte = function(c){
    return CARNET.filter(function(r){ return r.c === c; }).length;
  };
  A.esc = function(s){
    return String(s).replace(/[&<>"]/g, function(ch){
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch];
    });
  };
  /* heure de Montréal, quel que soit le fuseau du visiteur */
  A.heureMtl = function(){
    try {
      var f = new Intl.DateTimeFormat("fr-CA", {timeZone:"America/Toronto", hour:"numeric", minute:"2-digit", hour12:false});
      var p = f.formatToParts(new Date()), h = 0, m = 0;
      p.forEach(function(x){ if (x.type === "hour") h = +x.value % 24; if (x.type === "minute") m = +x.value; });
      return {h:h, m:m};
    } catch(e){ var d = new Date(); return {h:d.getHours(), m:d.getMinutes()}; }
  };
  A.calme = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* apparitions : une seule fois, en décalé, et jamais de contenu laissé caché */
  A.reveler = function(){
    var els = [].slice.call(document.querySelectorAll("[data-reveal]"));
    if (!("IntersectionObserver" in window) || A.calme) { els.forEach(function(e){ e.classList.add("is-in"); }); return; }
    var vu = false;
    var io = new IntersectionObserver(function(ents){
      vu = true;
      ents.forEach(function(en){
        if (!en.isIntersecting) return;
        en.target.classList.add("is-in");
        io.unobserve(en.target);
      });
    }, {rootMargin:"0px 0px -8% 0px", threshold:0.12});
    els.forEach(function(e){ io.observe(e); });
    /* filet de sécurité : si l'observateur ne s'est jamais déclenché, on montre tout */
    setTimeout(function(){ if (!vu) els.forEach(function(e){ e.classList.add("is-in"); }); }, 2500);
  };
})();
