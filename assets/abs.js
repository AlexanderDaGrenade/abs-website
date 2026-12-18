/* ABS concept site: line-art firearm illustrations + exploded-view loader.
   Illustrations are stylised and decorative, not technical drawings. */
(function () {
  const GOLD = "#c8a24a";

  /* ---------- Pistol, muzzle right, viewBox 0 0 400 240 ---------- */
  function pistol(o) {
    o = o || {};
    const fill = o.fill || "#1b1f1c", stroke = o.stroke || GOLD, inner = o.inner || "#121513";
    const sw = 'stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
    const serr = Array.from({ length: 6 }, (_, i) => `<line x1="${74 + i * 6}" y1="68" x2="${74 + i * 6}" y2="94"/>`).join("");
    const slideShape = o.openTop
      ? "M64 60 H146 Q154 84 170 84 H284 Q300 84 306 60 H330 Q334 60 334 64 V100 H60 V64 Q60 60 64 60 Z"
      : (o.slim
        ? "M64 64 H330 Q334 64 334 68 V100 H60 V68 Q60 64 64 64 Z"
        : "M64 60 H330 Q334 60 334 64 V100 H60 V64 Q60 60 64 60 Z");
    const hammer = o.hammer ? `<path d="M62 96 L46 82 Q44 72 54 72 L64 84 Z"/>` : "";
    const rail = o.noRail ? "" : `<g stroke="${stroke}" stroke-width="1.5" opacity=".7">${[250, 264, 278, 292, 306].map(x => `<line x1="${x}" y1="104" x2="${x}" y2="114"/>`).join("")}</g>`;
    const top = o.slim ? 56 : 52;
    return `
<g class="p-mag" fill="${inner}" stroke="${stroke}" ${sw}>
  <path d="M98 132 H160 L146 230 Q145 236 138 236 H86 Q80 236 80 230 Z"/>
  <line x1="104" y1="150" x2="152" y2="150" opacity=".5"/>
</g>
<g class="p-spring" fill="none" stroke="${stroke}" ${sw}>
  <line x1="178" y1="108" x2="320" y2="108" opacity=".45"/>
  <polyline points="182,108 ${Array.from({ length: 16 }, (_, i) => `${188 + i * 8},${i % 2 ? 103 : 113}`).join(" ")} 316,108"/>
</g>
<g class="p-barrel" fill="${inner}" stroke="${stroke}" ${sw}>
  <rect x="150" y="70" width="190" height="20" rx="3"/>
  <rect x="150" y="66" width="52" height="24" rx="3"/>
  <circle cx="340" cy="80" r="3" fill="${stroke}" stroke="none"/>
</g>
<g class="p-frame" fill="${fill}" stroke="${stroke}" ${sw}>
  ${hammer}
  <path d="M68 100 H322 V114 Q322 118 318 118 H172 L150 222 Q148 228 140 228 H82 Q74 228 74 220 L88 132 Q90 118 70 112 Z"/>
  <path fill="none" d="M236 118 Q236 152 212 152 H186 Q174 152 168 140"/>
  <path fill="none" d="M206 118 Q212 134 200 146"/>
  <g stroke-width="1.2" opacity=".45">
    <line x1="98" y1="148" x2="150" y2="148"/><line x1="95" y1="166" x2="146" y2="166"/>
    <line x1="92" y1="184" x2="142" y2="184"/><line x1="89" y1="202" x2="138" y2="202"/>
  </g>
  ${rail}
</g>
<g class="p-slide" fill="${fill}" stroke="${stroke}" ${sw}>
  <path d="${slideShape}"/>
  <g stroke-width="1.5" opacity=".75">${serr}</g>
  ${o.openTop ? "" : `<rect x="200" y="${o.slim ? 68 : 66}" width="52" height="14" rx="2" fill="${inner}"/>`}
  <rect x="318" y="${top}" width="8" height="${o.slim ? 8 : 8}" rx="1"/>
  <rect x="68" y="${top}" width="16" height="8" rx="1"/>
</g>`;
  }

  /* ---------- Rifle (AR pattern), muzzle right, viewBox 0 0 400 240 ---------- */
  function rifle(o) {
    o = o || {};
    const fill = o.fill || "#1b1f1c", stroke = o.stroke || GOLD, inner = o.inner || "#121513";
    const sw = 'stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
    const hgEnd = o.short ? 290 : (o.long ? 340 : 320);
    const mag = o.pistolMag
      ? `<path d="M176 128 H198 L196 196 H174 Z"/>`
      : (o.long
        ? `<path d="M170 128 H204 L212 186 Q214 194 206 196 H184 Q176 196 175 188 Z"/>`
        : `<path d="M172 128 H202 Q206 160 220 186 L200 196 Q186 166 172 128 Z"/>`);
    const vents = Array.from({ length: Math.floor((hgEnd - 236) / 18) }, (_, i) => `<rect x="${240 + i * 18}" y="110" width="10" height="6" rx="2"/>`).join("");
    const ticks = Array.from({ length: Math.floor((hgEnd - 110) / 10) }, (_, i) => `<line x1="${114 + i * 10}" y1="86" x2="${114 + i * 10}" y2="92"/>`).join("");
    return `
<g fill="${fill}" stroke="${stroke}" ${sw}>
  <path d="M18 108 L96 100 V132 L36 150 Q22 152 20 140 Z"/>
  <rect x="94" y="104" width="22" height="16" rx="2"/>
  <g fill="${inner}">${mag}</g>
  <path d="M146 128 H170 L160 180 Q158 186 150 186 H140 Q134 186 136 178 Z"/>
  <path fill="none" d="M170 128 Q172 148 192 148 H214 V128"/>
  <path d="M114 94 H226 V128 H114 Z"/>
  <rect x="226" y="98" width="${hgEnd - 226}" height="28" rx="4"/>
  <g fill="${inner}" stroke-width="1.2">${vents}</g>
  <rect x="${hgEnd}" y="107" width="${380 - hgEnd}" height="8" rx="1"/>
  <rect x="372" y="103" width="18" height="16" rx="2"/>
  <rect x="112" y="84" width="${hgEnd - 110}" height="10" rx="1"/>
  <g stroke-width="1.2" opacity=".6">${ticks}</g>
  <rect x="130" y="102" width="40" height="10" rx="2" fill="${inner}"/>
</g>`;
  }

  window.ABSArt = { pistol, rifle };

  /* ---------- Exploded-view loader ---------- */
  const css = `
#abs-loader{position:fixed;inset:0;z-index:300;background:#0d0f0e;display:grid;place-items:center;transition:opacity .55s ease,visibility .55s ease}
#abs-loader.done{opacity:0;visibility:hidden}
#abs-loader .stage{width:min(460px,84vw);text-align:center}
#abs-loader svg{width:100%;height:auto;overflow:visible}
#abs-loader .p-slide,#abs-loader .p-barrel,#abs-loader .p-spring,#abs-loader .p-mag,#abs-loader .labels text{animation:2.6s cubic-bezier(.65,0,.35,1) infinite both}
#abs-loader .p-slide{animation-name:absSlide}
#abs-loader .p-barrel{animation-name:absBarrel;animation-delay:.06s}
#abs-loader .p-spring{animation-name:absSpring;animation-delay:.12s}
#abs-loader .p-mag{animation-name:absMag;animation-delay:.04s}
#abs-loader .labels text{animation-name:absLabel;font-family:Oswald,Impact,sans-serif;font-size:13px;letter-spacing:.14em;fill:#9aa39c}
@keyframes absSlide{0%,16%{transform:none}40%,62%{transform:translate(0,-96px)}84%,100%{transform:none}}
@keyframes absBarrel{0%,16%{transform:none}40%,62%{transform:translate(0,-58px)}84%,100%{transform:none}}
@keyframes absSpring{0%,16%{transform:none}40%,62%{transform:translate(0,-26px)}84%,100%{transform:none}}
@keyframes absMag{0%,16%{transform:none}40%,62%{transform:translate(-14px,74px)}84%,100%{transform:none}}
@keyframes absLabel{0%,34%{opacity:0}44%,58%{opacity:1}70%,100%{opacity:0}}
#abs-loader .cap{margin-top:18px;font-family:Oswald,Impact,sans-serif;letter-spacing:.3em;font-size:13px;color:#c8a24a}
#abs-loader .bar{margin:12px auto 0;width:140px;height:2px;background:#262b28;overflow:hidden;border-radius:2px}
#abs-loader .bar i{display:block;height:100%;width:40%;background:#c8a24a;animation:absBar 1.3s ease-in-out infinite}
@keyframes absBar{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}
@media (prefers-reduced-motion:reduce){#abs-loader *{animation:none!important}}`;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const el = document.createElement("div");
  el.id = "abs-loader";
  el.setAttribute("role", "status");
  el.setAttribute("aria-label", "Loading");
  el.innerHTML = `<div class="stage">
  <svg viewBox="0 -60 400 390" aria-hidden="true">
    ${pistol({})}
    <g class="labels" text-anchor="start">
      <text x="346" y="-14">SLIDE</text>
      <text x="350" y="26">BARREL</text>
      <text x="330" y="86">SPRING</text>
      <text x="252" y="142">FRAME</text>
      <text x="160" y="282">MAGAZINE</text>
    </g>
  </svg>
  <div class="cap">ARSENAL BY SAAD</div>
  <div class="bar"><i></i></div>
</div>`;
  document.body.insertBefore(el, document.body.firstChild);

  // Full cycle on the first visit of a session, quick after that.
  const first = !sessionStorage.getItem("absLoaded");
  const minMs = first ? 2600 : 400;
  const t0 = performance.now();
  let gone = false;
  function hide() {
    if (gone) return; gone = true;
    sessionStorage.setItem("absLoaded", "1");
    el.classList.add("done");
    setTimeout(() => el.remove(), 700);
  }
  window.addEventListener("load", () => setTimeout(hide, Math.max(0, minMs - (performance.now() - t0))));
  setTimeout(hide, 7000); // never block the page
})();
