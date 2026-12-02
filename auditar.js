// Revisa que los datos estén bien armados: claves dentro de rango, letras del banco, archivos que existen.
// Uso: node auditar.js
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const err = [], avisos = [];
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, "temario/temas.js"), "utf8"), ctx);
const { TEMAS, VOCAB } = ctx.window;

const ids = new Set();
for (const t of TEMAS) {
  if (ids.has(t.id)) err.push(`tema repetido: ${t.id}`); ids.add(t.id);
  if (!t.regla?.length) err.push(`${t.id}: sin regla`);
  t.q.forEach((q, i) => {
    if (!Array.isArray(q.o) || q.o.length < 2) err.push(`${t.id}#${i}: opciones`);
    if (!(Number.isInteger(q.k) && q.k >= 0 && q.k < q.o.length)) err.push(`${t.id}#${i}: clave fuera de rango`);
    if (new Set(q.o).size !== q.o.length) err.push(`${t.id}#${i}: opciones repetidas`);
  });
}
VOCAB.forEach(v => v.w.forEach(p => { if (p.length !== 2 || !p[0] || !p[1]) err.push(`vocab ${v.tema}: par mal armado`); }));

const priv = path.join(__dirname, "privado");
let nItems = 0;
if (fs.existsSync(path.join(priv, "simulacros.json"))) {
  const d = JSON.parse(fs.readFileSync(path.join(priv, "simulacros.json"), "utf8"));
  const existe = (tipo, f) => fs.existsSync(path.join(priv, tipo, f)) || err.push(`falta ${tipo}/${f}`);
  const valB = b => (/^([A-Z])\.\s/.exec(b) || [])[1] || b;
  function revisarEj(ej, donde) {
    if (ej.audio) { existe("audio", ej.audio.f); if (ej.audio.b != null && !(ej.audio.b > (ej.audio.a || 0))) err.push(`${donde}: segmento de audio`); }
    (ej.img || []).forEach(f => existe("img", f));
    (ej.items || []).forEach((it, i) => {
      nItems++;
      const w = `${donde} ítem ${i + 1}`;
      if (it.auto) return;
      if (Array.isArray(it.o)) { if (!(Number.isInteger(it.k) && it.k >= 0 && it.k < it.o.length)) err.push(`${w}: clave fuera de rango`); }
      else if (typeof it.k === "boolean") {}
      else if (it.r) { if (!it.r.length) err.push(`${w}: sin respuestas`); }
      else if (ej.banco) { if (!ej.banco.map(valB).includes(it.k)) err.push(`${w}: "${it.k}" no está en el banco`); }
      else err.push(`${w}: tipo desconocido`);
    });
    if (ej.banco && ej.items) {
      const usadas = ej.items.map(i => i.k);
      if (new Set(usadas).size !== usadas.length) err.push(`${donde}: letra del banco repetida`);
    }
  }
  d.simulacros.forEach(s => s.partes.forEach(p => {
    const donde = `${s.id} P${p.n}`;
    (p.ejercicios || []).forEach((e, i) => revisarEj(e, `${donde} E${i + 1}`));
    (p.tareas || []).forEach((t, i) => { if (t.items) revisarEj(t, `${donde} T${i + 1}`); if (t.modelo && !d.modelosWriting[t.modelo]) err.push(`${donde}: modelo ${t.modelo} no existe`); });
    (p.roleplays || []).forEach(r => d.roleplays[r] || err.push(`${donde}: role-play ${r} no existe`));
    (p.monologos || []).forEach(m => m.img && existe("img", m.img));
    if (p.ejercicios && p.ejercicios.some(e => e.sinAudio)) avisos.push(`${donde}: hay ejercicios sin audio`);
  }));
  d.extras.forEach(e => revisarEj(e, `extra ${e.id}`));
} else avisos.push("no está privado/simulacros.json (normal en el repositorio público)");

console.log(`Temas: ${TEMAS.length} · preguntas propias: ${TEMAS.reduce((a, t) => a + t.q.length, 0)} · vocabulario: ${VOCAB.reduce((a, v) => a + v.w.length, 0)} · ítems de examen: ${nItems}`);
avisos.forEach(a => console.log("aviso:", a));
if (err.length) { err.forEach(e => console.log("ERROR:", e)); process.exit(1); }
console.log("Todo bien.");
