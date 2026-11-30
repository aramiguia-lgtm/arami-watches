/* ARAMI · Promo "Sport Series" (Seiko VK63)
   Muestra el volante debajo del título de la vitrina, en español o en inglés
   según el botón ES / EN de la página, con un botón para pedir por WhatsApp.
   Se quita sola al terminar el 14 de febrero de 2027 (hora de Miami).
   Para cambiar la fecha, cambia FIN. Para quitarla antes, borra este archivo
   o la línea <script src="promo.js"> de index.html. */
(function(){
"use strict";
var FIN = new Date("2027-02-15T00:00:00-05:00"); // fin del 14 feb 2027, hora de Miami
if (!(Date.now() < FIN.getTime())) return;

var IMG = { es: "promo-es.jpg?v=1", en: "promo-en.jpg?v=1" };
var TXT = {
  es: { alt: "Sport Series ARAMI: cronógrafo mecacuarzo Seiko VK63. 1 reloj $150 USD, 2 relojes $269.99 USD. Crea tu propia combinación de colores.",
        btn: "Pedir por WhatsApp", hasta: "Promoción válida hasta el 14 de febrero",
        msg: "Hola ARAMI, me interesa la promo Sport Series (Seiko VK63). Quiero armar mi combinación de caja, esfera y correa." },
  en: { alt: "ARAMI Sport Series: Seiko VK63 mecaquartz chronograph. 1 watch $150 USD, 2 watches $269.99 USD. Create your own color combination.",
        btn: "Order on WhatsApp", hasta: "Offer valid through February 14",
        msg: "Hi ARAMI, I'm interested in the Sport Series promo (Seiko VK63). I'd like to build my own case, dial and strap combination." }
};

function wa(){ try{ return JSON.parse(document.getElementById("catalog").textContent).wa || "13054523548" }catch(e){ return "13054523548" } }

function build(){
  var view = document.getElementById("publicView");
  if (!view || document.getElementById("promoSport")) return;

  var css = document.createElement("style");
  css.textContent =
    "#promoSport{display:flex;flex-direction:column;gap:12px;align-items:center;background:var(--surface,#fff);border:1px solid var(--line,#D6DEE6);border-radius:16px;padding:12px}" +
    "#promoSport a.psimg{display:block;width:100%;max-width:600px;line-height:0}" +
    "#promoSport img{width:100%;height:auto;border-radius:10px;display:block}" +
    "#promoSport .pfoot{display:flex;flex-direction:column;align-items:center;gap:6px;text-align:center}" +
    "#promoSport .pnote{font-size:13px;color:var(--muted,#5B6C7D)}";
  document.head.appendChild(css);

  var box = document.createElement("section");
  box.id = "promoSport";
  box.innerHTML =
    '<a class="psimg" target="_blank" rel="noopener"><img alt="" width="1199" height="1312" decoding="async"></a>' +
    '<div class="pfoot"><a class="btn primary" id="promoSportWa" target="_blank" rel="noopener"></a><span class="pnote"></span></div>';

  var hero = view.querySelector(".hero");
  if (hero && hero.nextSibling) view.insertBefore(box, hero.nextSibling); else view.insertBefore(box, view.firstChild);

  var img = box.querySelector("img");
  img.onerror = function(){ box.hidden = true };

  function paint(){
    var l = (document.documentElement.lang || "es").slice(0,2) === "en" ? "en" : "es";
    var t = TXT[l];
    if (img.getAttribute("src") !== IMG[l]) img.src = IMG[l];
    img.alt = t.alt;
    box.querySelector("a.psimg").href = IMG[l];
    var b = box.querySelector("#promoSportWa");
    b.textContent = t.btn;
    b.href = "https://wa.me/" + wa() + "?text=" + encodeURIComponent(t.msg);
    box.querySelector(".pnote").textContent = t.hasta;
  }
  paint();
  new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });

  box.querySelector("#promoSportWa").addEventListener("click", function(){
    if (window.gtag) gtag("event", "generate_lead", { promo: "sport_series" });
  });

  // Por si alguien deja la página abierta hasta después del 14 de febrero
  var falta = FIN.getTime() - Date.now();
  if (falta < 2147483647) setTimeout(function(){ box.remove() }, falta);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
