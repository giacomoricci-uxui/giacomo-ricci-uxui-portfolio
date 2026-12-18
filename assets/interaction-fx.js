/*!
 * interaction-fx.js — giacomoricciuxui.com
 * Due effetti di interaction design. Va caricato DOPO project-extras.js.
 *
 *  1) HOME: la card sotto il cursore si ingrandisce leggermente (solo dove esiste l'hover).
 *     Non cambia il contenuto delle card, aggiunge solo il movimento.
 *  2) CLICK SU UN PROGETTO: schermata di caricamento con sfere che orbitano su un'ellisse,
 *     con il nome del progetto nella tipografia del sito; poi si entra nel progetto.
 */
(function () {
  'use strict';

  /* ================= OPZIONI ================= */
  var CARD_SCALE   = 1.03;   // 1 = nessun ingrandimento; 1.05 = più marcato
  var LOADER_ON    = true;   // schermata di caricamento con le sfere
  var LOADER_MS    = 1500;   // durata totale della schermata di caricamento
  var DOTS         = 11;     // numero di sfere
  /* =========================================== */

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EASE = 'cubic-bezier(.22,1,.36,1)';
  var $ = function (id) { return document.getElementById(id); };
  function isIt() { return document.documentElement.lang === 'it'; }

  /* ---------------- CSS ---------------- */
  var css = '';

  // 1) Hover card home
  if (!reduce && CARD_SCALE !== 1) {
    css +=
      '@media(hover:hover) and (pointer:fine){' +
        '#grid .card{transform-origin:center}' +
        '#grid .card.ur{transition:opacity .7s ease,translate .8s ease,filter .7s ease,transform .55s ' + EASE + ',box-shadow .55s ' + EASE + '}' +
        '#grid .card.ur.ur-in{transition:opacity 1.4s ' + EASE + ',translate 1.4s ' + EASE + ',filter 1.2s ' + EASE + ',transform .55s ' + EASE + ',box-shadow .55s ' + EASE + '}' +
        '#grid .card:hover,#grid .card:focus-visible{transform:translateY(-6px) scale(' + CARD_SCALE + ');z-index:5}' +
      '}' +
      '@media(hover:none){#grid .card:active{transform:scale(.985)}}';
  }

  // 2) Loader
  if (LOADER_ON) {
    css +=
      '.fx-load{position:fixed;inset:0;z-index:300;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;' +
        'background-color:var(--bg);background-image:radial-gradient(60% 50% at 50% 42%,rgba(63,180,255,.22),transparent 70%);' +
        'opacity:0;visibility:hidden;pointer-events:none;transition:opacity .35s ease,visibility 0s linear .35s}' +
      '.fx-load.on{opacity:1;visibility:visible;pointer-events:auto;transition:opacity .35s ease}' +
      '.fx-load.out{transition:opacity .45s ease,visibility 0s linear .45s}' +
      '.fx-load canvas{width:260px;height:170px;display:block}' +
      '.fx-load .fx-t{font-size:clamp(40px,8vw,72px);font-weight:700;letter-spacing:-.03em;line-height:1.1;text-align:center;padding:0 24px;' +
        'background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;width:fit-content;max-width:100%;' +
        'opacity:0;transform:translateY(10px);filter:blur(6px);transition:opacity .6s ' + EASE + ' .15s,transform .6s ' + EASE + ' .15s,filter .6s ' + EASE + ' .15s}' +
      '.fx-load.on .fx-t{opacity:1;transform:none;filter:none}' +
      '.fx-load .fx-s{font-size:16px;margin-top:10px;text-align:center;padding:0 24px;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;' +
        'opacity:0;transition:opacity .6s ease .35s}' +
      '.fx-load.on .fx-s{opacity:1}' +
      '@media(max-width:560px){.fx-load canvas{width:220px;height:144px}}';
  }

  css += '@media(prefers-reduced-motion:reduce){.fx-load,.fx-load .fx-t{transition:none}}';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  /* ============================================================
   * 2) LOADER A SFERE SU ELLISSE
   * ============================================================ */
  if (LOADER_ON && !reduce) {
    var overlay = null, canvas = null, ctx = null, titleEl = null, subEl = null, W = 260, H = 170, loopId = 0, busy = false;

    function build() {
      overlay = document.createElement('div');
      overlay.className = 'fx-load';
      overlay.setAttribute('role', 'status');
      overlay.setAttribute('aria-live', 'polite');
      canvas = document.createElement('canvas');
      titleEl = document.createElement('div'); titleEl.className = 'fx-t';
      subEl = document.createElement('div'); subEl.className = 'fx-s';
      overlay.appendChild(canvas); overlay.appendChild(titleEl); overlay.appendChild(subEl);
      document.body.appendChild(overlay);
      ctx = canvas.getContext('2d');
    }

    function size() {
      var r = canvas.getBoundingClientRect();
      W = r.width || 260; H = r.height || 170;
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function mix(a, b, t) { return Math.round(a + (b - a) * t); }

    function draw(now) {
      loopId = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, W, H);
      var cx = W / 2, cy = H / 2, A = W * 0.38, B = H * 0.2, tilt = -0.32, ct = Math.cos(tilt), stl = Math.sin(tilt);
      // traccia ellittica appena visibile
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(tilt);
      ctx.beginPath(); ctx.ellipse(0, 0, A, B, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(63,140,255,.14)'; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
      var dots = [], t = now * 0.0021;
      for (var i = 0; i < DOTS; i++) {
        var th = t - i * 0.3, x = A * Math.cos(th), y = B * Math.sin(th);
        var z = (Math.sin(th) + 1) / 2;               // 1 = davanti, 0 = dietro (profondità)
        dots.push({ i: i, z: z, X: cx + x * ct - y * stl, Y: cy + x * stl + y * ct });
      }
      dots.sort(function (a, b) { return a.z - b.z; });
      dots.forEach(function (d) {
        var f = d.i / (DOTS - 1);
        var r = (8 - f * 5) * (0.7 + 0.5 * d.z);
        var a = (1 - f * 0.8) * (0.4 + 0.6 * d.z);
        ctx.beginPath(); ctx.arc(d.X, d.Y, r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + mix(63, 29, f) + ',' + mix(180, 91, f) + ',' + mix(255, 224, f) + ',' + a.toFixed(3) + ')';
        if (d.i < 3) { ctx.shadowColor = 'rgba(63,180,255,.55)'; ctx.shadowBlur = 14; } else { ctx.shadowBlur = 0; }
        ctx.fill();
      });
      ctx.shadowBlur = 0;
    }

    function go(card) {
      if (busy) return;
      busy = true;
      if (!overlay) build();
      var key = card.getAttribute('data-p');
      var h3 = card.querySelector('h3');
      titleEl.textContent = h3 ? h3.textContent : '';
      var mm = card.querySelector('.m');
      subEl.textContent = mm ? mm.textContent : '';
      overlay.classList.remove('out');
      size();
      cancelAnimationFrame(loopId); loopId = requestAnimationFrame(draw);
      void overlay.offsetWidth;
      overlay.classList.add('on');
      // 1) il progetto si apre dietro la schermata, quando questa è già opaca
      setTimeout(function () { if (typeof window.openP === 'function') window.openP(key); }, Math.max(450, LOADER_MS - 400));
      // 2) la schermata sfuma e rivela il progetto
      setTimeout(function () { overlay.classList.add('out'); overlay.classList.remove('on'); }, LOADER_MS - 250);
      // 3) pulizia
      setTimeout(function () { cancelAnimationFrame(loopId); busy = false; }, LOADER_MS + 300);
    }

    var grid = $('grid');
    if (grid) {
      // In fase di "capture": intercettiamo prima del gestore originale di main.js.
      grid.addEventListener('click', function (e) {
        if (e.target.closest('a')) return;               // il pulsante Behance resta com'è
        var c = e.target.closest('[data-p]');
        if (!c) return;
        e.stopPropagation(); e.preventDefault();
        go(c);
      }, true);
      grid.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && e.target.dataset && e.target.dataset.p) { e.stopPropagation(); e.preventDefault(); go(e.target); }
      }, true);
    }
  }
})();
