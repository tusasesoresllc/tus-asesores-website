/* Consentimiento de cookies — Tus Asesores LLC
   - Google Analytics (inyectado por Netlify) arranca en modo "denegado" (Consent Mode)
   - El Pixel de Meta solo se carga si la persona acepta
   - Cualquier enlace con data-cookies vuelve a abrir el aviso */
(function () {
  var KEY = 'ta_consent';
  var PIXEL = '2065949323809830';
  var actual = null;
  try { actual = localStorage.getItem(KEY); } catch (e) {}

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') { window.gtag = function () { window.dataLayer.push(arguments); }; }
  var negado = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };
  var otorgado = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' };
  window.gtag('consent', 'default', negado);
  if (actual === 'si') window.gtag('consent', 'update', otorgado);

  function cargarPixel() {
    if (window.__taPixel) return; window.__taPixel = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', PIXEL);
    window.fbq('track', 'PageView');
  }
  if (actual === 'si') cargarPixel();

  function guardar(v) {
    actual = v;
    try { localStorage.setItem(KEY, v); } catch (e) {}
    if (v === 'si') { window.gtag('consent', 'update', otorgado); cargarPixel(); }
    else { window.gtag('consent', 'update', negado); }
    var b = document.getElementById('ck-aviso'); if (b) b.remove();
  }

  function estilos() {
    if (document.getElementById('ck-estilos')) return;
    var s = document.createElement('style'); s.id = 'ck-estilos';
    s.textContent =
      '#ck-aviso{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:620px;margin:0 auto;background:#000;color:#fff;border:1px solid #f3ce37;border-radius:14px;padding:18px 20px;font-family:Montserrat,sans-serif;font-size:14px;line-height:1.5;box-shadow:0 10px 30px rgba(0,0,0,.35)}' +
      '#ck-aviso p{margin:0 0 12px}#ck-aviso a{color:#f3ce37;text-decoration:underline}' +
      '#ck-aviso .ck-btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:flex-end}' +
      '#ck-aviso button{font-family:inherit;font-weight:700;font-size:14px;border-radius:30px;padding:10px 20px;cursor:pointer;border:2px solid #f3ce37}' +
      '#ck-aviso .ck-si{background:#f3ce37;color:#000}#ck-aviso .ck-no{background:transparent;color:#fff}' +
      '.f-consent{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.45;text-align:left;margin:4px 0 6px}' +
      '.f-consent input{width:auto;margin:3px 0 0;flex:0 0 auto}.f-consent a{text-decoration:underline}' +
      '.legal{max-width:820px;margin:0 auto}.legal h2{margin:32px 0 10px;font-size:1.3rem;text-align:left}.legal ul li{list-style:disc}.legal p,.legal li{line-height:1.7}.legal ul{padding-left:20px}.legal .legal-fecha{opacity:.75;font-size:.9rem}' +
      '.footer-legal{margin-top:6px;font-size:13px}.footer-legal a{color:inherit;text-decoration:underline;margin:0 6px}' +
      '.footer-privacidad{max-width:820px;margin:8px auto 0;padding:0 16px;text-align:left;font-size:13px}' +
      '.footer-privacidad summary{cursor:pointer;text-align:center;text-decoration:underline;list-style:none}.footer-privacidad summary::-webkit-details-marker{display:none}' +
      '.footer-privacidad[open] summary{margin-bottom:12px}.footer-privacidad .legal{font-size:13px;max-height:60vh;overflow:auto;padding:4px 12px 12px;border-top:1px solid rgba(255,255,255,.2)}' +
      '.footer-privacidad h3{font-size:14px;margin:16px 0 6px;text-align:left}.footer-privacidad a{color:inherit !important;text-decoration:underline}';
    document.head.appendChild(s);
  }

  function aviso() {
    estilos();
    if (document.getElementById('ck-aviso')) return;
    var d = document.createElement('div'); d.id = 'ck-aviso'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Aviso de cookies');
    d.innerHTML = '<p>Usamos cookies de medición y publicidad (Google Analytics y Meta) para saber qué te resulta útil y mostrarte información relevante. Solo se activan si aceptas. Más detalles en nuestra <a href="/privacidad/#cookies">Política de privacidad</a>.</p>' +
      '<div class="ck-btns"><button type="button" class="ck-no">Rechazar</button><button type="button" class="ck-si">Aceptar</button></div>';
    d.querySelector('.ck-si').addEventListener('click', function () { guardar('si'); });
    d.querySelector('.ck-no').addEventListener('click', function () { guardar('no'); });
    document.body.appendChild(d);
  }

  document.addEventListener('DOMContentLoaded', function () {
    estilos();
    if (actual !== 'si' && actual !== 'no') aviso();
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-cookies]');
      if (a) { e.preventDefault(); aviso(); }
    });
  });
})();
