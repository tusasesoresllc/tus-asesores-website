/* Cookies y políticas — Tus Asesores LLC
   - Sin ventana emergente.
   - Google Analytics (inyectado por Netlify) y el Pixel de Meta funcionan salvo que
     la persona elija "No acepto" (se guarda en este navegador).
   - En la portada, el desplegable "Políticas" del pie muestra el texto con los
     botones Aceptar y Cerrar. */
(function () {
  var KEY = 'ta_consent';
  var PIXEL = '2065949323809830';
  var actual = null;
  try { actual = localStorage.getItem(KEY); } catch (e) {}

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') { window.gtag = function () { window.dataLayer.push(arguments); }; }
  var negado = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };
  var otorgado = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' };
  window.gtag('consent', 'default', actual === 'no' ? negado : otorgado);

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
  if (actual !== 'no') cargarPixel();

  function guardar(v) {
    actual = v;
    try { localStorage.setItem(KEY, v); } catch (e) {}
    if (v === 'no') { window.gtag('consent', 'update', negado); if (window.fbq) window.fbq('consent', 'revoke'); }
    else { window.gtag('consent', 'update', otorgado); if (window.fbq) window.fbq('consent', 'grant'); cargarPixel(); }
  }

  function estilos() {
    if (document.getElementById('ck-estilos')) return;
    var s = document.createElement('style'); s.id = 'ck-estilos';
    s.textContent =
      '.f-consent{display:flex;gap:8px;align-items:flex-start;font-size:13px;line-height:1.45;text-align:left;margin:4px 0 6px}' +
      '.f-consent input{width:auto;margin:3px 0 0;flex:0 0 auto}.f-consent a{text-decoration:underline}' +
      '.legal{max-width:820px;margin:0 auto}.legal h2{margin:32px 0 10px;font-size:1.3rem;text-align:left}.legal ul li{list-style:disc}.legal p,.legal li{line-height:1.7}.legal ul{padding-left:20px}.legal .legal-fecha{opacity:.75;font-size:.9rem}' +
      '.footer-privacidad{max-width:820px;margin:8px auto 0;padding:0 16px;text-align:left;font-size:13px}' +
      '.footer-privacidad summary{cursor:pointer;text-align:center;text-decoration:underline;list-style:none;font-weight:600}.footer-privacidad summary::-webkit-details-marker{display:none}' +
      '.footer-privacidad[open] summary{margin-bottom:10px}' +
      '.footer-privacidad .fp-caja{background:#000;color:#fff;border:1px solid #f3ce37;border-radius:12px;overflow:hidden}' +
      '.footer-privacidad .legal{font-size:13px;max-height:55vh;overflow:auto;padding:12px 16px}' +
      '.footer-privacidad h3{font-size:14px;margin:16px 0 6px;text-align:left;color:#f3ce37}.footer-privacidad .legal a{color:#f3ce37 !important;text-decoration:underline}' +
      '.footer-privacidad .fp-btns{display:flex;gap:10px;justify-content:flex-end;padding:12px 16px;border-top:1px solid rgba(243,206,55,.4)}' +
      '.footer-privacidad .fp-btns button{font-family:inherit;font-weight:700;font-size:14px;border-radius:30px;padding:9px 20px;cursor:pointer;border:2px solid #f3ce37}' +
      '.footer-privacidad .fp-aceptar{background:#f3ce37;color:#000}.footer-privacidad .fp-cerrar{background:transparent;color:#fff}' +
      '.fp-estado{font-size:12px;opacity:.8;margin:6px 0 0}' +
      'body.fp-abierto .h-wa{display:none !important}';
    document.head.appendChild(s);
  }

  document.addEventListener('DOMContentLoaded', function () {
    estilos();
    var det = document.querySelector('.footer-privacidad');
    if (det) {
      var cerrar = function (e) { if (e) e.preventDefault(); det.open = false; det.querySelector('summary').focus({ preventScroll: true }); };
      var bA = det.querySelector('.fp-aceptar'), bC = det.querySelector('.fp-cerrar');
      if (bA) bA.addEventListener('click', function (e) { guardar('si'); cerrar(e); });
      if (bC) bC.addEventListener('click', cerrar);
      det.addEventListener('toggle', function () { document.body.classList.toggle('fp-abierto', det.open); if (det.open) det.scrollIntoView({ block: 'start', behavior: 'smooth' }); });
    }
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('[data-optout]');
      if (!a) return;
      e.preventDefault();
      guardar('no');
      a.textContent = 'Listo: no usaremos cookies de medición ni publicidad en este navegador.';
    });
  });
})();
