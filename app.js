// Inglés Nivel 1 — PWA de estudio. Sin dependencias.
// Lo público (temario/temas.js) viene con la app. Lo privado (exámenes, audios, imágenes)
// se lee de ./privado/ cuando la app corre en la PC, o del servidor SSAA con usuario y clave.
"use strict";

const $ = (s, el = document) => el.querySelector(s);
const vista = $("#vista");
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) || location.protocol === "file:";
const SERVIDOR_DEF = "https://ingles.ssaa.men";
const store = {
  get(k, d) { try { const v = localStorage.getItem("n1." + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { localStorage.setItem("n1." + k, JSON.stringify(v)); },
  del(k) { localStorage.removeItem("n1." + k); }
};

// ---------- utilidades ----------
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>");
const norm = s => String(s).toLowerCase().replace(/[áàä]/g, "a").replace(/[éè]/g, "e").replace(/[íì]/g, "i").replace(/[óò]/g, "o").replace(/[úùü]/g, "u").replace(/[^a-z0-9@.£]/g, "").replace(/^£/, "");
const mezclar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const palabras = t => (t.trim().match(/[A-Za-zÀ-ÿ0-9'’£$-]+/g) || []).length;
const redondeo = x => Math.round(x * 2) / 2;
function h(html) { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; }

function cabecera(titulo, atras) {
  $("#titulo").textContent = titulo;
  const b = $("#back");
  b.hidden = !atras;
  b.onclick = () => { if (typeof atras === "function") atras(); else location.hash = atras; };
}
function tab(nombre) { document.querySelectorAll("nav.tabs a").forEach(a => a.classList.toggle("on", a.dataset.tab === nombre)); }

// ---------- datos privados ----------
let PRIV = null;
const servidor = () => store.get("servidor", SERVIDOR_DEF);
const token = () => store.get("token", null);

async function cargarPrivado() {
  if (PRIV) return PRIV;
  if (LOCAL && !store.get("forzarServidor", false)) {
    try { const r = await fetch("privado/simulacros.json", { cache: "no-cache" }); if (r.ok) { PRIV = await r.json(); PRIV._local = true; marcarEstado(); return PRIV; } } catch {}
  }
  if (token()) {
    try {
      const r = await fetch(servidor() + "/api/datos", { headers: { Authorization: "Bearer " + token() } });
      if (r.status === 401) { store.del("token"); }
      else if (r.ok) { PRIV = await r.json(); store.set("cacheDatos", PRIV); marcarEstado(); return PRIV; }
    } catch {
      const c = store.get("cacheDatos", null); // sin internet: lo último descargado
      if (c) { PRIV = c; marcarEstado(); return PRIV; }
    }
  }
  marcarEstado();
  return null;
}
function marcarEstado() {
  const e = $("#estado");
  if (PRIV) { e.textContent = PRIV._local ? "PC" : "✓"; e.className = "chip ok"; e.title = PRIV._local ? "Contenido privado desde la carpeta" : "Sesión iniciada"; }
  else { e.textContent = "🔒"; e.className = "chip"; e.title = "Sin acceso al contenido privado"; }
  e.onclick = () => { location.hash = "#cuenta"; };
}

const mediaCache = new Map();
async function media(tipo, f) {
  if (PRIV && PRIV._local) return `privado/${tipo}/${encodeURIComponent(f)}`;
  const key = tipo + "/" + f;
  if (mediaCache.has(key)) return mediaCache.get(key);
  const url = `${servidor()}/api/media/${tipo}/${encodeURIComponent(f)}`;
  let resp;
  const cache = "caches" in window ? await caches.open("n1-privado") : null;
  if (cache) resp = await cache.match(url);
  if (!resp) {
    resp = await fetch(url, { headers: { Authorization: "Bearer " + token() } });
    if (!resp.ok) throw new Error("No se pudo bajar " + f);
    if (cache) await cache.put(url, resp.clone());
  }
  const u = URL.createObjectURL(await resp.blob());
  mediaCache.set(key, u);
  return u;
}

function pedirAcceso(volver) {
  cabecera("Contenido privado", "#temas");
  vista.innerHTML = "";
  const c = h(`<div class="card">
    <h3>Exámenes, audios y modelos</h3>
    <p class="sub">Este material es de la escuela y de los libros, así que no está en la página pública. Entrá con tu usuario del servidor.</p>
    <form id="f">
      <p><input type="text" name="u" placeholder="Usuario" autocomplete="username" required></p>
      <p><input type="password" name="c" placeholder="Clave" autocomplete="current-password" required style="width:100%;padding:10px 12px;border:1.5px solid var(--line);border-radius:10px;background:var(--page)"></p>
      <button class="btn acc wide">Entrar</button>
      <p class="sub" id="msg"></p>
    </form>
    <details><summary class="sub">Servidor</summary><input type="text" id="srv" value="${esc(servidor())}"></details>
  </div>`);
  vista.append(c);
  $("#f", c).onsubmit = async ev => {
    ev.preventDefault();
    const msg = $("#msg", c);
    store.set("servidor", $("#srv", c).value.replace(/\/+$/, "") || SERVIDOR_DEF);
    msg.textContent = "Entrando…";
    try {
      const r = await fetch(servidor() + "/api/login", {
        method: "POST", headers: { "Content-Type": "application/json", "X-Nivel1": "1" },
        body: JSON.stringify({ usuario: ev.target.u.value.trim(), clave: ev.target.c.value })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { msg.textContent = j.error || "No se pudo entrar."; return; }
      store.set("token", j.token);
      PRIV = null;
      if (await cargarPrivado()) location.hash = volver || "#examenes"; else msg.textContent = "Entró, pero no llegaron los datos.";
    } catch { msg.textContent = "No hay conexión con el servidor."; }
  };
}

async function conPrivado(volver, fn) {
  vista.innerHTML = `<p class="sub">Cargando…</p>`;
  const d = await cargarPrivado();
  if (!d) return pedirAcceso(volver);
  fn(d);
}

// ---------- voz ----------
let vozEn = null;
function elegirVoz() {
  const v = speechSynthesis.getVoices();
  vozEn = v.find(x => /en-GB/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)) || null;
}
if ("speechSynthesis" in window) { elegirVoz(); speechSynthesis.onvoiceschanged = elegirVoz; }
function decir(t) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.lang = vozEn ? vozEn.lang : "en-GB"; if (vozEn) u.voice = vozEn; u.rate = 0.9;
  speechSynthesis.speak(u);
}

// ---------- cronómetro ----------
let reloj = null;
function iniciarReloj(min, alTerminar) {
  pararReloj();
  const t = $("#timer");
  if (!min) return;
  const fin = Date.now() + min * 60000;
  t.hidden = false;
  const tick = () => {
    const s = Math.max(0, Math.round((fin - Date.now()) / 1000));
    t.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    t.classList.toggle("low", s < 120);
    if (s === 0) { pararReloj(); alTerminar && alTerminar(); }
  };
  tick(); reloj = setInterval(tick, 1000);
}
function pararReloj() { clearInterval(reloj); reloj = null; $("#timer").hidden = true; }

// ---------- reproductor con límite de escuchas ----------
function reproductor(cfg) {
  // cfg: {f, a?, b?, veces}
  const el = h(`<div class="player"><button class="btn small acc">▶ Escuchar</button><div class="bar"><i></i></div><span class="left"></span></div>`);
  const btn = el.querySelector("button"), bar = el.querySelector(".bar i"), left = el.querySelector(".left");
  const a = cfg.a || 0;
  let audio = null, quedan = cfg.veces || 2, libre = false, sonando = false;
  const pintar = () => { left.textContent = libre ? "repaso libre" : `quedan ${quedan}`; btn.disabled = !libre && quedan <= 0 && !sonando; };
  pintar();
  btn.onclick = async () => {
    if (!audio) {
      btn.textContent = "Cargando…";
      try { audio = new Audio(await media("audio", cfg.f)); }
      catch (e) { btn.textContent = "Error"; left.textContent = e.message; return; }
      audio.preload = "auto";
      audio.ontimeupdate = () => {
        const fin = cfg.b || audio.duration || 1;
        bar.style.width = Math.min(100, (audio.currentTime - a) / (fin - a) * 100) + "%";
        if (cfg.b && audio.currentTime >= cfg.b) terminar();
      };
      audio.onended = terminar;
    }
    if (sonando) { audio.pause(); sonando = false; btn.textContent = "▶ Seguir"; return; }
    if (audio.currentTime < a || (cfg.b && audio.currentTime >= cfg.b) || audio.ended || audio.currentTime === 0) {
      if (!libre) { if (quedan <= 0) return; quedan--; }
      audio.currentTime = a;
    }
    await audio.play().catch(() => {});
    sonando = true; btn.textContent = "⏸ Pausa"; pintar();
  };
  function terminar() { if (!audio) return; audio.pause(); sonando = false; audio.currentTime = cfg.b || 0; btn.textContent = "▶ Escuchar"; pintar(); }
  el.liberar = () => { libre = true; pintar(); };
  el.parar = () => { if (audio) audio.pause(); };
  return el;
}
let reproductores = [];
function pararAudios() { reproductores.forEach(r => r.parar()); reproductores = []; if ("speechSynthesis" in window) speechSynthesis.cancel(); }

// ---------- ítems de examen ----------
// Tipos: o+k (opción), k boolean (T/F), r (texto), banco+k string (elegir del banco), auto (autocorrección).
function valorBanco(b) { const m = /^([A-Z])\.\s/.exec(b); return m ? m[1] : b; }

function crearItem(it, ej, id) {
  const pts = it.pts || 1;
  const el = h(`<div class="item"><div class="q">${esc(it.q)}</div><div class="resp"></div></div>`);
  const resp = el.querySelector(".resp");
  let leer, corregir;
  if (it.auto) {
    resp.innerHTML = `<textarea style="min-height:80px" placeholder="Escribí tu respuesta (opcional)"></textarea>
      <div class="btns"><button class="btn small sec" data-v>Ver solución</button></div><div class="sol" hidden></div>`;
    let pick = null;
    resp.querySelector("[data-v]").onclick = () => mostrarSol();
    function mostrarSol() {
      const s = resp.querySelector(".sol"); s.hidden = false;
      s.innerHTML = `<div class="res ok">${esc(it.auto)}</div><p class="sub">¿Te salió bien? Puntuate (${pts} pts):</p>
        <div class="btns"><button class="btn small" data-p="${pts}">Bien</button><button class="btn small sec" data-p="${pts / 2}">Más o menos</button><button class="btn small sec" data-p="0">Mal</button></div>`;
      s.querySelectorAll("[data-p]").forEach(b => b.onclick = () => { pick = +b.dataset.p; s.querySelectorAll("[data-p]").forEach(x => x.className = "btn small " + (x === b ? "" : "sec")); });
    }
    leer = () => pick;
    corregir = () => { if (resp.querySelector(".sol").hidden) mostrarSol(); return pick == null ? 0 : pick; };
  } else if (Array.isArray(it.o)) {
    resp.innerHTML = `<div class="opts">${it.o.map((o, i) => `<label class="opt"><input type="radio" name="${id}" value="${i}"><span>${esc(o)}</span></label>`).join("")}</div>`;
    leer = () => { const c = resp.querySelector("input:checked"); return c ? +c.value : null; };
    corregir = v => {
      resp.querySelectorAll(".opt").forEach((l, i) => { if (i === it.k) l.classList.add("right"); else if (i === v) l.classList.add("wrong"); });
      return v === it.k ? pts : 0;
    };
  } else if (typeof it.k === "boolean") {
    resp.innerHTML = `<div class="tf"><label class="opt"><input type="radio" name="${id}" value="1">True</label><label class="opt"><input type="radio" name="${id}" value="0">False</label></div>`;
    leer = () => { const c = resp.querySelector("input:checked"); return c ? c.value === "1" : null; };
    corregir = v => {
      resp.querySelectorAll(".opt").forEach((l, i) => { const val = i === 0; if (val === it.k) l.classList.add("right"); else if (val === v) l.classList.add("wrong"); });
      return v === it.k ? pts : 0;
    };
  } else if (it.r) {
    resp.innerHTML = `<input type="text" autocomplete="off" autocapitalize="off" spellcheck="false">`;
    leer = () => resp.querySelector("input").value;
    corregir = v => {
      const ok = it.r.some(r => norm(r) === norm(v || ""));
      if (!ok) resp.append(h(`<div class="res bad">Respuesta: ${esc(it.r[0])}</div>`));
      else resp.append(h(`<div class="res ok">✓</div>`));
      return ok ? pts : 0;
    };
  } else if (ej.banco) {
    resp.innerHTML = `<select><option value="">— elegí —</option>${ej.banco.map(b => `<option value="${esc(valorBanco(b))}">${esc(b)}</option>`).join("")}</select>`;
    leer = () => resp.querySelector("select").value || null;
    corregir = v => {
      const ok = v === it.k;
      const txt = ej.banco.find(b => valorBanco(b) === it.k) || it.k;
      resp.append(h(`<div class="res ${ok ? "ok" : "bad"}">${ok ? "✓ " : "Respuesta: "}${esc(txt)}</div>`));
      return ok ? pts : 0;
    };
  }
  resp.addEventListener("change", () => resp.querySelectorAll(".opt").forEach(l => l.classList.toggle("sel", l.querySelector("input").checked)));
  return {
    el, pts,
    corregir() {
      resp.querySelectorAll("input,select,textarea").forEach(x => x.disabled = true);
      const v = leer();
      const g = corregir(v);
      if (it.nota) el.append(h(`<div class="nota">ℹ️ ${esc(it.nota)}</div>`));
      return g;
    }
  };
}

async function bloqueEjercicio(ej, pref, items) {
  const card = h(`<div class="card"><div class="ej-t">${esc(ej.t || "")}</div><p class="consigna">${esc(ej.c)}</p></div>`);
  if (ej.audio) { const r = reproductor(ej.audio); reproductores.push(r); card.append(r); card._player = r; }
  if (ej.sinAudio) card.append(h(`<div class="aviso">🎧 Falta el audio de este ejercicio en el material. Podés practicar la lectura de las consignas; no cuenta para el puntaje.</div>`));
  if (ej.texto) card.append(h(`<div class="texto-box"><pre class="texto">${esc(ej.texto)}</pre></div>`));
  if (ej.img) {
    const box = h(`<div class="imgs"><p class="zoom-hint">Tocá la imagen para verla grande.</p></div>`);
    for (const f of ej.img) {
      const im = document.createElement("img"); im.alt = f; im.loading = "lazy";
      media("img", f).then(u => { im.src = u; im.onclick = () => window.open(u, "_blank"); }).catch(() => { im.alt = "No se pudo cargar " + f; });
      box.append(im);
    }
    card.append(box);
  }
  if (ej.banco && !/^[A-Z]$/.test(ej.banco[0])) card.append(h(`<div class="texto-box"><pre class="texto">${esc(ej.banco.join("\n"))}</pre></div>`));
  (ej.items || []).forEach((it, i) => { const x = crearItem(it, ej, `${pref}-${i}`); x.cuenta = !ej.sinAudio; items.push(x); card.append(x.el); });
  return card;
}

// ---------- WRITING (editor) ----------
function editorWriting(tarea, clave, modeloTxt) {
  const guardado = store.get("w." + clave, "");
  const [mn, mx] = tarea.palabras || [45, 60];
  const card = h(`<div class="card"><div class="ej-t">${esc(tarea.t)}</div><p class="consigna">${esc(tarea.c)}</p></div>`);
  if (tarea.texto) card.append(h(`<div class="texto-box"><pre class="texto">${esc(tarea.texto)}</pre></div>`));
  const checks = (tarea.guia || []).map((g, i) => `<label class="check"><input type="checkbox" data-g="${i}"><span>${esc(g)}</span></label>`).join("");
  card.append(h(`<div><h3>Tiene que incluir</h3>${checks}</div>`));
  const ta = h(`<textarea placeholder="Escribí acá en inglés…" spellcheck="true" lang="en"></textarea>`);
  ta.value = guardado;
  const wc = h(`<div class="wc"></div>`);
  const pinta = () => { const n = palabras(ta.value); wc.textContent = `${n} palabras (pedido: ${mn}–${mx})`; wc.className = "wc " + (n >= mn && n <= mx + 5 ? "ok" : n ? "bad" : ""); };
  ta.oninput = () => { store.set("w." + clave, ta.value); pinta(); };
  pinta();
  card.append(ta, wc);
  const rub = h(`<details><summary class="btn small sec">Autoevaluar</summary><div style="margin-top:8px">
    <label class="check"><input type="checkbox" data-r>Respondí todos los puntos de la consigna</label>
    <label class="check"><input type="checkbox" data-r>Verbos bien: be, -s en 3ª persona, going to, can</label>
    <label class="check"><input type="checkbox" data-r>Usé conectores: and, but, because, so</label>
    <label class="check"><input type="checkbox" data-r>Saludo, despedida, mayúsculas y puntos</label>
    <label class="check"><input type="checkbox" data-r data-wc>Cantidad de palabras correcta</label>
    <p class="score">Puntaje estimado: <b class="big" style="font-size:28px" data-sc>0</b> / ${tarea.pts || 10}</p></div></details>`);
  const recalc = () => {
    const n = palabras(ta.value);
    rub.querySelector("[data-wc]").checked = n >= mn && n <= mx + 5;
    const ok = [...rub.querySelectorAll("[data-r]")].filter(x => x.checked).length;
    const sc = redondeo((tarea.pts || 10) * ok / 5);
    rub.querySelector("[data-sc]").textContent = sc;
    card.puntaje = sc;
  };
  rub.addEventListener("change", recalc); ta.addEventListener("input", recalc); recalc();
  card.append(rub);
  if (modeloTxt) card.append(h(`<details style="margin-top:10px"><summary class="btn small sec">Ver texto modelo</summary><div class="texto-box"><pre class="texto">${esc(modeloTxt)}</pre></div></details>`));
  card.puntaje = card.puntaje || 0;
  return card;
}

// ---------- VISTAS ----------
const rutas = {};

rutas.temas = () => {
  tab("temas"); cabecera("Temas");
  const prog = store.get("temasPct", {});
  let html = `<h2>Temario Nivel 1</h2><p class="sub">Reglas cortas y ejercicios propios por tema. Las páginas indican dónde está en el Booklet y en el Student's Book.</p>`;
  let bloque = "";
  for (const t of TEMAS) {
    if (t.bloque !== bloque) { if (bloque) html += `</div>`; bloque = t.bloque; html += `<div class="tag">${esc(bloque)}</div><div class="list">`; }
    const p = prog[t.id];
    html += `<a class="row" href="#tema/${t.id}"><div class="t"><b>${esc(t.titulo)}</b><small>${esc(t.ref)}</small></div>${p != null ? `<span class="n ${p >= 70 ? "ok" : "bad"}">${p}%</span>` : ""}</a>`;
  }
  html += `</div><div class="tag">Vocabulario</div><div class="list">${VOCAB.map((v, i) => `<a class="row" href="#vocab/${i}"><div class="t"><b>${esc(v.tema)}</b><small>${v.w.length} palabras · tarjetas</small></div></a>`).join("")}</div>`;
  vista.innerHTML = html;
};

rutas.tema = id => {
  tab("temas");
  const t = TEMAS.find(x => x.id === id); if (!t) return (location.hash = "#temas");
  cabecera(t.titulo, "#temas");
  vista.innerHTML = `<h2>${esc(t.titulo)}</h2><p class="sub">${esc(t.ref)}</p>
    <div class="card"><ul class="rule">${t.regla.map(r => `<li>${md(r)}</li>`).join("")}</ul></div>
    <a class="btn acc wide" href="#quiz/${t.id}">Practicar (${t.q.length} preguntas)</a>`;
};

rutas.vocab = i => {
  tab("temas");
  const v = VOCAB[+i]; if (!v) return (location.hash = "#temas");
  cabecera(v.tema, "#temas");
  let orden = mezclar(v.w), n = 0, vuelta = false, alReves = false;
  const pinta = () => {
    const [en, es] = orden[n];
    const frente = alReves ? es : en, dorso = alReves ? en : es;
    vista.innerHTML = `<h2>${esc(v.tema)}</h2><p class="sub">Tocá la tarjeta para darla vuelta. ${n + 1} de ${orden.length}</p>
      <div class="card flash" id="fl"><div>${esc(vuelta ? dorso : frente)}<small>${vuelta ? "" : "¿qué significa?"}</small></div></div>
      <div class="btns"><button class="btn sec" id="ant">←</button><button class="btn sec" id="voz">🔊</button><button class="btn sec" id="inv">${alReves ? "ES → EN" : "EN → ES"}</button><button class="btn" id="sig" style="flex:1">Siguiente →</button></div>`;
    $("#fl").onclick = () => { vuelta = !vuelta; pinta(); };
    $("#voz").onclick = () => decir(en);
    $("#inv").onclick = () => { alReves = !alReves; vuelta = false; pinta(); };
    $("#ant").onclick = () => { n = (n - 1 + orden.length) % orden.length; vuelta = false; pinta(); };
    $("#sig").onclick = () => { n = (n + 1) % orden.length; if (n === 0) orden = mezclar(v.w); vuelta = false; pinta(); };
  };
  pinta();
};

// Quiz de práctica (una pregunta por pantalla, corrige al instante)
function quiz(preguntas, titulo, volver, alTerminar) {
  cabecera(titulo, volver);
  let n = 0, bien = 0;
  const errores = new Set(store.get("errores", []));
  const pinta = () => {
    if (n >= preguntas.length) {
      const pct = Math.round(bien / preguntas.length * 100);
      store.set("errores", [...errores]);
      alTerminar && alTerminar(pct);
      vista.innerHTML = `<div class="card" style="text-align:center"><p class="sub">Resultado</p><div class="big">${bien}/${preguntas.length}</div>
        <p>${pct >= 90 ? "¡Excelente!" : pct >= 70 ? "Muy bien." : pct >= 50 ? "Vas bien, repasá la regla." : "Volvé a leer la regla y probá de nuevo."}</p>
        <div class="btns" style="justify-content:center"><button class="btn acc" id="otra">Otra vez</button><a class="btn sec" href="${volver}">Volver</a></div></div>`;
      $("#otra").onclick = () => quiz(mezclar(preguntas), titulo, volver, alTerminar);
      return;
    }
    const p = preguntas[n];
    const opciones = mezclar(p.o.map((o, i) => ({ o, i })));
    vista.innerHTML = `<div class="quiz"><div class="prog"><i style="width:${n / preguntas.length * 100}%"></i></div>
      <p class="sub">${n + 1} de ${preguntas.length}${p._tema ? " · " + esc(p._tema) : ""}</p>
      <div class="q">${md(p.q)}</div><div class="opts">${opciones.map(x => `<button class="opt" data-i="${x.i}">${esc(x.o)}</button>`).join("")}</div><div id="fb"></div></div>`;
    vista.querySelectorAll(".opt").forEach(b => b.onclick = () => {
      const i = +b.dataset.i, ok = i === p.k;
      vista.querySelectorAll(".opt").forEach(x => { x.disabled = true; if (+x.dataset.i === p.k) x.classList.add("right"); });
      if (!ok) b.classList.add("wrong");
      if (ok) { bien++; errores.delete(p._id); } else errores.add(p._id);
      $("#fb").innerHTML = `<div class="res ${ok ? "ok" : "bad"}">${ok ? "¡Bien!" : "Era: " + esc(p.o[p.k])}${p.e ? " — " + esc(p.e) : ""}</div>
        <button class="btn wide" id="sig" style="margin-top:12px">${n + 1 < preguntas.length ? "Siguiente →" : "Ver resultado"}</button>`;
      $("#sig").onclick = () => { n++; pinta(); };
    });
  };
  pinta();
}
const conId = t => t.q.map((p, i) => Object.assign({}, p, { _id: t.id + ":" + i, _tema: t.titulo }));

rutas.quiz = id => {
  tab("practica");
  const t = TEMAS.find(x => x.id === id); if (!t) return (location.hash = "#practica");
  quiz(mezclar(conId(t)), t.titulo, "#tema/" + id, pct => { const p = store.get("temasPct", {}); p[id] = pct; store.set("temasPct", p); });
};

rutas.practica = () => {
  tab("practica"); cabecera("Práctica");
  const err = store.get("errores", []);
  vista.innerHTML = `<h2>Práctica</h2><p class="sub">Preguntas cortas con corrección al instante.</p>
    <div class="list">
      <a class="row" href="#mix/10"><div class="t"><b>Mezcla rápida</b><small>10 preguntas de todos los temas</small></div><span class="n">10</span></a>
      <a class="row" href="#mix/30"><div class="t"><b>Mezcla larga</b><small>30 preguntas de todos los temas</small></div><span class="n">30</span></a>
      <a class="row" href="#errores"><div class="t"><b>Mis errores</b><small>Lo que te salió mal; sale de la lista cuando lo acertás</small></div><span class="n ${err.length ? "bad" : ""}">${err.length}</span></a>
      <a class="row" href="#extra/0"><div class="t"><b>Listening extra</b><small>When, what, where (con audio) 🔒</small></div></a>
    </div>
    <div class="tag">Por tema</div>
    <div class="list">${TEMAS.map(t => `<a class="row" href="#quiz/${t.id}"><div class="t"><b>${esc(t.titulo)}</b></div><span class="n">${t.q.length}</span></a>`).join("")}</div>`;
};
rutas.mix = n => { tab("practica"); quiz(mezclar(TEMAS.flatMap(conId)).slice(0, +n || 10), "Mezcla", "#practica"); };
rutas.errores = () => {
  tab("practica");
  const ids = new Set(store.get("errores", []));
  const ps = TEMAS.flatMap(conId).filter(p => ids.has(p._id));
  if (!ps.length) { cabecera("Mis errores", "#practica"); vista.innerHTML = `<div class="card"><p>No tenés errores guardados. 🎉</p><a class="btn" href="#practica">Volver</a></div>`; return; }
  quiz(mezclar(ps), "Mis errores", "#practica");
};
rutas.extra = i => {
  tab("practica");
  conPrivado("#extra/" + i, async d => {
    const ex = d.extras[+i]; cabecera(ex.titulo, "#practica");
    vista.innerHTML = "";
    const items = [];
    const card = await bloqueEjercicio(ex, "x", items);
    vista.append(card, botonCorregir(items, null, () => card._player && card._player.liberar()));
  });
};

function botonCorregir(items, alFinal, despues) {
  const box = h(`<div><button class="btn acc wide">Corregir</button><div class="res-final"></div></div>`);
  const btn = box.querySelector("button");
  box.corregir = () => {
    if (btn.disabled) return;
    btn.disabled = true; btn.textContent = "Corregido";
    let g = 0, t = 0;
    items.forEach(x => { const p = x.corregir(); if (x.cuenta !== false) { g += p; t += x.pts; } });
    const sobre20 = t ? redondeo(g / t * 20) : 0;
    box.querySelector(".res-final").innerHTML = `<div class="card" style="text-align:center"><p class="sub">Puntaje</p><div class="big">${sobre20}<span style="font-size:24px">/20</span></div><p class="sub">${Math.round(g * 100) / 100} de ${t} puntos${items.some(x => x.cuenta === false) ? " (sin contar ejercicios sin audio)" : ""}</p></div>`;
    pararReloj();
    despues && despues();
    alFinal && alFinal(sobre20);
    box.scrollIntoView({ behavior: "smooth" });
  };
  btn.onclick = () => { if (confirm("¿Corregir ahora? Después no se puede cambiar.")) box.corregir(); };
  return box;
}

// Exámenes
rutas.examenes = () => {
  tab("examenes"); cabecera("Exámenes");
  conPrivado("#examenes", d => {
    const notas = store.get("notas", {});
    vista.innerHTML = `<h2>Simulacros</h2><p class="sub">Cinco partes, cada una sobre 20, con el tiempo del examen. El audio se escucha las veces que permite el examen; después de corregir queda libre.</p>
      <div class="list">${d.simulacros.map(s => {
        const ns = s.partes.map(p => notas[s.id + "-" + p.n]).filter(x => x != null);
        return `<a class="row" href="#sim/${s.id}"><div class="t"><b>${esc(s.titulo)}</b><small>${esc(s.origen)}</small></div><span class="n">${ns.length}/${s.partes.length - 1}</span></a>`;
      }).join("")}</div>
      <div class="card"><h3>Cómo es el examen</h3><ul class="rule">
        <li><b>1 Listening</b> 15–20 min · cada audio se escucha dos veces · no se descuenta ortografía.</li>
        <li><b>2 Reading</b> 20–30 min · opción múltiple, V/F, carteles y mapas.</li>
        <li><b>3 Use of English</b> 20 min · 20 ítems.</li>
        <li><b>4 Writing</b> 30 min · dos textos de 50–60 palabras.</li>
        <li><b>5 Speaking</b> entrevista, monólogo y role-play.</li></ul></div>`;
  });
};

rutas.sim = (id, n) => {
  tab("examenes");
  conPrivado(location.hash, async d => {
    const s = d.simulacros.find(x => x.id === id); if (!s) return (location.hash = "#examenes");
    if (n == null) {
      cabecera(s.titulo, "#examenes");
      const notas = store.get("notas", {});
      vista.innerHTML = `<h2>${esc(s.titulo)}</h2><p class="sub">${esc(s.origen)}</p><div class="list">${s.partes.map(p => {
        const nota = notas[s.id + "-" + p.n];
        return `<a class="row" href="#sim/${s.id}/${p.n}"><div class="t"><b>Parte ${p.n} · ${esc(p.titulo)}</b><small>${p.minutos ? p.minutos + " min" : "sin tiempo"}${p.ejercicios && p.ejercicios.some(e => e.sinAudio) ? " · falta audio" : ""}</small></div>${nota != null ? `<span class="n ${nota >= 12 ? "ok" : "bad"}">${nota}/20</span>` : ""}</a>`;
      }).join("")}</div>`;
      return;
    }
    const p = s.partes.find(x => x.n === +n); if (!p) return (location.hash = "#sim/" + id);
    cabecera(`Parte ${p.n} · ${p.titulo}`, "#sim/" + id);
    vista.innerHTML = "";
    if (p.tipo === "speaking") return vistaSpeakingParte(d, p);
    const guardar = nota => { const ns = store.get("notas", {}); ns[s.id + "-" + p.n] = nota; store.set("notas", ns); };
    if (p.tipo === "writing") {
      const items = [], cards = [];
      for (const [i, t] of p.tareas.entries()) {
        if (t.items) {
          vista.append(await bloqueEjercicio(t, `w${i}`, items)); // 1 punto por casillero
        } else {
          const m = t.modelo && d.modelosWriting[t.modelo];
          const c = editorWriting(t, `${s.id}-${p.n}-${i}`, m && m.texto);
          cards.push(c); vista.append(c);
        }
      }
      const btn = h(`<button class="btn acc wide">Terminar y ver puntaje</button>`);
      const res = h(`<div></div>`);
      btn.onclick = () => {
        let g = 0;
        items.forEach(x => g += x.corregir());
        cards.forEach(c => g += c.puntaje || 0);
        const nota = redondeo(Math.min(20, g));
        res.innerHTML = `<div class="card" style="text-align:center"><p class="sub">Puntaje (lo autocorregido + tu autoevaluación)</p><div class="big">${nota}<span style="font-size:24px">/20</span></div></div>`;
        btn.disabled = true; pararReloj(); guardar(nota);
      };
      vista.append(btn, res);
      iniciarReloj(p.minutos, () => { alert("¡Tiempo!"); });
      return;
    }
    const items = [], cards = [];
    for (const [i, ej] of p.ejercicios.entries()) { const c = await bloqueEjercicio(ej, `e${i}`, items); cards.push(c); vista.append(c); }
    const corr = botonCorregir(items, guardar, () => cards.forEach(c => c._player && c._player.liberar()));
    vista.append(corr);
    iniciarReloj(p.minutos, () => { alert("¡Se terminó el tiempo! Se corrige lo que hiciste."); corr.corregir(); });
  });
};

// Speaking dentro del simulacro
function listaPreguntas(qs) {
  const c = h(`<div></div>`);
  qs.forEach(q => { const r = h(`<div class="say"><button class="ico" aria-label="Escuchar">🔊</button><span>${esc(q)}</span></div>`); r.querySelector("button").onclick = () => decir(q); c.append(r); });
  return c;
}
function cronoHablar(seg) {
  const el = h(`<div class="btns"><button class="btn small sec">⏱ Hablar ${seg / 60} min</button><span class="timer" hidden></span></div>`);
  const b = el.querySelector("button"), t = el.querySelector(".timer");
  let iv = null;
  b.onclick = () => {
    if (iv) { clearInterval(iv); iv = null; t.hidden = true; b.textContent = `⏱ Hablar ${seg / 60} min`; return; }
    let s = seg; t.hidden = false; b.textContent = "Parar";
    const tick = () => { t.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; if (s-- <= 0) { clearInterval(iv); iv = null; b.textContent = "¡Listo! Otra vez"; } };
    tick(); iv = setInterval(tick, 1000);
  };
  return el;
}
function vistaSpeakingParte(d, p) {
  pararReloj();
  if (p.entrevista) {
    const c = h(`<div class="card"><h3>Entrevista</h3><p class="sub">Escuchá cada pregunta y contestá en voz alta con oraciones completas.</p></div>`);
    c.append(listaPreguntas(p.entrevista));
    const b = h(`<button class="btn small acc" style="margin-top:10px">🎲 Pregunta al azar</button>`); b.onclick = () => decir(p.entrevista[Math.random() * p.entrevista.length | 0]);
    c.append(b); vista.append(c);
  }
  (p.monologos || []).forEach(m => {
    const c = h(`<div class="card"><h3>${esc(m.titulo)}</h3></div>`);
    if (m.img) { const im = document.createElement("img"); im.style.cssText = "width:100%;border-radius:8px"; media("img", m.img).then(u => im.src = u); c.append(im); }
    if (m.preguntas.length) c.append(listaPreguntas(m.preguntas));
    c.append(cronoHablar(60)); vista.append(c);
  });
  if (p.intercambio) {
    const c = h(`<div class="card"><h3>Preguntas con tarjetas (A y B)</h3><p class="sub">Armá una pregunta con cada palabra y hacésela a tu compañero/a. Ej.: WEATHER → <em>What's the weather like today?</em></p></div>`);
    ["A", "B"].forEach(k => { c.append(h(`<p class="tag">Student ${k}</p>`)); c.append(h(`<div class="cards2">${p.intercambio[k].map(x => `<div>${esc(x)}</div>`).join("")}</div>`)); });
    vista.append(c);
  }
  (p.roleplays || []).forEach(id => vista.append(h(`<a class="row" href="#rp/${id}"><div class="t"><b>Role-play: ${esc(d.roleplays[id].titulo)}</b><small>Tarjetas A y B</small></div><span class="n">→</span></a>`)));
}

// WRITING
rutas.writing = () => {
  tab("writing"); cabecera("Writing");
  conPrivado("#writing", d => {
    const tareas = [];
    d.simulacros.forEach(s => s.partes.filter(p => p.tipo === "writing").forEach(p => p.tareas.forEach((t, i) => { if (!t.items) tareas.push({ s, p, t, i }); })));
    vista.innerHTML = `<h2>Writing</h2><p class="sub">Escribí, contá palabras y autoevaluate. Lo que escribís queda guardado en el teléfono.</p>
      <div class="tag">Consignas de examen</div><div class="list">${tareas.map(x => {
        const k = `${x.s.id}-${x.p.n}-${x.i}`, n = palabras(store.get("w." + k, ""));
        return `<a class="row" href="#w/${k}"><div class="t"><b>${esc(x.t.t.replace(/^Exercise \d+ · /, ""))}</b><small>${esc(x.s.titulo)}</small></div>${n ? `<span class="n">${n} pal.</span>` : ""}</a>`;
      }).join("")}</div>
      <div class="tag">Textos modelo</div><div class="list">${Object.entries(d.modelosWriting).map(([k, m]) => `<a class="row" href="#wm/${k}"><div class="t"><b>${esc(m.titulo)}</b></div></a>`).join("")}</div>
      <div class="card"><h3>Lo que se evalúa</h3><ul class="rule"><li>Responder <b>todos</b> los puntos de la consigna.</li><li>Respetar la cantidad de palabras (50–60).</li><li>Gramática del nivel: be, present simple, can, there is/are, going to, was/were.</li><li>Conectores (and, but, because, so) y párrafos.</li><li>En emails y postales: saludo (<em>Dear…/Hi…</em>) y despedida (<em>Love, / Write soon,</em>).</li></ul></div>`;
  });
};
rutas.w = k => {
  tab("writing");
  conPrivado("#w/" + k, d => {
    const [sid, pn, i] = k.split("-");
    const s = d.simulacros.find(x => x.id === sid), p = s && s.partes.find(x => x.n === +pn), t = p && p.tareas[+i];
    if (!t) return (location.hash = "#writing");
    cabecera("Writing", "#writing");
    const m = t.modelo && d.modelosWriting[t.modelo];
    vista.innerHTML = ""; vista.append(editorWriting(t, k, m && m.texto));
  });
};
rutas.wm = k => {
  tab("writing");
  conPrivado("#wm/" + k, d => {
    const m = d.modelosWriting[k]; if (!m) return (location.hash = "#writing");
    cabecera("Texto modelo", "#writing");
    vista.innerHTML = `<h2>${esc(m.titulo)}</h2><div class="card"><pre class="texto">${esc(m.texto)}</pre></div><p class="sub">${palabras(m.texto)} palabras</p>`;
    const b = h(`<button class="btn sec">🔊 Escuchar</button>`); b.onclick = () => decir(m.texto); vista.append(b);
  });
};

// SPEAKING
rutas.speaking = () => {
  tab("speaking"); cabecera("Speaking");
  conPrivado("#speaking", d => {
    vista.innerHTML = `<h2>Speaking</h2><p class="sub">Escuchá la pregunta y contestá en voz alta. Usá el cronómetro para hablar un minuto seguido.</p>
      <div class="tag">Preguntas de repaso</div><div class="list">${d.preguntasRepaso.map((b, i) => `<a class="row" href="#sp/${i}"><div class="t"><b>${esc(b.tema)}</b></div><span class="n">${b.q.length}</span></a>`).join("")}</div>
      <div class="tag">Role-plays</div><div class="list">${Object.entries(d.roleplays).map(([k, r]) => `<a class="row" href="#rp/${k}"><div class="t"><b>${esc(r.titulo)}</b>${r.modelo ? "<small>con diálogo modelo</small>" : ""}</div></a>`).join("")}</div>
      <div class="tag">Monólogos modelo</div><div class="list">${d.modelosSpeaking.map((m, i) => `<a class="row" href="#sm/${i}"><div class="t"><b>${esc(m.titulo)}</b></div></a>`).join("")}</div>
      <div class="list"><a class="row" href="#sp/rnd"><div class="t"><b>🎲 Entrevista al azar</b><small>Diez preguntas mezcladas de todos los temas</small></div></a></div>`;
  });
};
rutas.sp = i => {
  tab("speaking");
  conPrivado("#sp/" + i, d => {
    const b = i === "rnd" ? { tema: "Entrevista al azar", q: mezclar(d.preguntasRepaso.flatMap(x => x.q)).slice(0, 10) } : d.preguntasRepaso[+i];
    if (!b) return (location.hash = "#speaking");
    cabecera(b.tema, "#speaking");
    vista.innerHTML = `<h2>${esc(b.tema)}</h2>`;
    const c = h(`<div class="card"></div>`); c.append(listaPreguntas(b.q), cronoHablar(60)); vista.append(c);
    let k = 0;
    const sig = h(`<button class="btn acc wide">▶ Hacerme las preguntas en orden</button>`);
    sig.onclick = () => { decir(b.q[k]); sig.textContent = `▶ Siguiente (${k + 1}/${b.q.length}): ${b.q[k]}`; k = (k + 1) % b.q.length; };
    vista.append(sig);
  });
};
rutas.sm = i => {
  tab("speaking");
  conPrivado("#sm/" + i, d => {
    const m = d.modelosSpeaking[+i]; if (!m) return (location.hash = "#speaking");
    cabecera("Monólogo modelo", "#speaking");
    vista.innerHTML = `<h2>${esc(m.titulo)}</h2><div class="card"><pre class="texto">${esc(m.texto)}</pre></div>`;
    const b = h(`<div class="btns"><button class="btn sec">🔊 Escuchar</button></div>`); b.querySelector("button").onclick = () => decir(m.texto);
    b.append(cronoHablar(60)); vista.append(b);
  });
};
rutas.rp = id => {
  tab("speaking");
  conPrivado("#rp/" + id, d => {
    const r = d.roleplays[id]; if (!r) return (location.hash = "#speaking");
    cabecera("Role-play", "#speaking");
    vista.innerHTML = `<h2>${esc(r.titulo)}</h2>${r.info ? `<div class="texto-box"><pre class="texto">${esc(r.info)}</pre></div>` : ""}`;
    ["A", "B"].forEach(k => {
      const c = h(`<div class="card"><h3>Tarjeta ${k}</h3><p><em>${esc(r[k].rol)}</em></p><ul class="rule">${r[k].pasos.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>`);
      vista.append(c);
    });
    if (r.modelo) {
      const c = h(`<details class="card"><summary class="btn small sec">Ver diálogo modelo</summary><div class="dial">${r.modelo.map(l => { const m = /^([^:]+):\s*(.*)$/.exec(l); return m ? `<p><b>${esc(m[1])}:</b> ${esc(m[2])}</p>` : `<p>${esc(l)}</p>`; }).join("")}</div></details>`);
      const b = h(`<button class="btn small sec" style="margin-top:8px">🔊 Escuchar todo</button>`);
      b.onclick = () => decir(r.modelo.map(l => l.replace(/^[^:]+:\s*/, "")).join(" "));
      c.append(b); vista.append(c);
    }
  });
};

rutas.cuenta = () => {
  cabecera("Cuenta", "#temas");
  vista.innerHTML = `<h2>Contenido privado</h2>
    <div class="card"><p>${PRIV ? (PRIV._local ? "Estás usando los archivos de la carpeta <b>privado/</b> de esta PC." : "Sesión iniciada en <b>" + esc(servidor()) + "</b>.") : "No hay sesión."}</p>
    <div class="btns">${PRIV && !PRIV._local ? `<button class="btn sec" id="salir">Cerrar sesión</button>` : ""}${!PRIV ? `<a class="btn acc" href="#login">Entrar</a>` : ""}
    <button class="btn sec" id="borrar">Borrar mi progreso</button></div></div>`;
  const s = $("#salir"); if (s) s.onclick = async () => { store.del("token"); store.del("cacheDatos"); PRIV = null; if ("caches" in window) await caches.delete("n1-privado"); marcarEstado(); location.hash = "#temas"; };
  $("#borrar").onclick = () => { if (confirm("¿Borrar notas, errores y textos guardados?")) { Object.keys(localStorage).filter(k => k.startsWith("n1.") && !/^n1\.(token|servidor|cacheDatos)$/.test(k)).forEach(k => localStorage.removeItem(k)); alert("Listo."); } };
};
rutas.login = () => pedirAcceso("#examenes");

// ---------- router ----------
function ruta() {
  pararAudios(); pararReloj();
  const [nombre, ...args] = (location.hash.slice(1) || "temas").split("/");
  (rutas[nombre] || rutas.temas)(...args.map(decodeURIComponent));
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", ruta);
cargarPrivado().finally(ruta);

if ("serviceWorker" in navigator && !LOCAL) navigator.serviceWorker.register("sw.js");
