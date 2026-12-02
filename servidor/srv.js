#!/usr/bin/env node
// Servidor privado de "Inglés Nivel 1". Node 18+, sin dependencias.
// Sirve los exámenes (JSON), audios e imágenes de la carpeta privado/ sólo a usuarios con clave.
//
//   node srv.js agregar <usuario>   → pide la clave y la guarda (hash scrypt) en usuarios.json
//   node srv.js                     → arranca el servidor
//
// Variables de entorno (o archivo .env al lado de este script):
//   PORT=8794  HOST=127.0.0.1
//   SECRET=<64+ caracteres al azar>         firma de los tokens (obligatoria fuera de DEV)
//   APP_ORIGIN=https://usuario.github.io    orígenes permitidos (CORS), separados por coma
//   DATA_DIR=../privado                      carpeta con simulacros.json, audio/ e img/
//   TOKEN_DIAS=30
//   DEV=1                                    además sirve la app (carpeta de arriba) para probar en la PC
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), crypto = require("crypto");

// .env simple
try {
  for (const l of fs.readFileSync(path.join(__dirname, ".env"), "utf8").split(/\r?\n/)) {
    const m = /^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/.exec(l);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
} catch {}

const DEV = process.env.DEV === "1" || process.argv.includes("--dev");
const PORT = +(process.env.PORT || 8794), HOST = process.env.HOST || "127.0.0.1";
const DATA = path.resolve(__dirname, process.env.DATA_DIR || "../privado");
const APP_DIR = path.resolve(__dirname, "..");
const USERS = path.join(__dirname, "usuarios.json");
const TOKEN_DIAS = +(process.env.TOKEN_DIAS || 30);
const ORIGENES = (process.env.APP_ORIGIN || "").split(",").map(s => s.trim()).filter(Boolean);
let SECRET = process.env.SECRET || "";
if (!SECRET) {
  if (!DEV && process.argv[2] !== "agregar") { console.error("Falta SECRET (en .env o en el entorno)."); process.exit(1); }
  SECRET = crypto.randomBytes(32).toString("hex");
}

// ---------- usuarios ----------
const leerUsuarios = () => { try { return JSON.parse(fs.readFileSync(USERS, "utf8")); } catch { return {}; } };
function hashClave(clave, sal = crypto.randomBytes(16)) {
  const h = crypto.scryptSync(clave, sal, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt$${sal.toString("base64")}$${h.toString("base64")}`;
}
function claveOk(clave, guardado) {
  const [tipo, sal, h] = String(guardado || "").split("$");
  // Si el usuario no existe igual se calcula un hash, para no dar pistas por el tiempo de respuesta.
  const ref = tipo === "scrypt" ? Buffer.from(h, "base64") : crypto.randomBytes(64);
  const calc = crypto.scryptSync(String(clave), tipo === "scrypt" ? Buffer.from(sal, "base64") : Buffer.alloc(16), 64, { N: 16384, r: 8, p: 1 });
  return tipo === "scrypt" && ref.length === calc.length && crypto.timingSafeEqual(ref, calc);
}

if (process.argv[2] === "agregar") {
  const u = (process.argv[3] || "").trim().toLowerCase();
  if (!/^[a-z0-9._-]{2,32}$/.test(u)) { console.error("Uso: node srv.js agregar <usuario>  (letras, números, . _ -)"); process.exit(1); }
  const rl = require("readline").createInterface({ input: process.stdin, output: process.stdout });
  rl.question(`Clave para ${u} (mínimo 8 caracteres): `, c => {
    rl.close();
    if (c.length < 8) { console.error("Muy corta."); process.exit(1); }
    const us = leerUsuarios(); us[u] = hashClave(c);
    fs.writeFileSync(USERS, JSON.stringify(us, null, 2), { mode: 0o600 });
    console.log(`Listo: ${u} guardado en ${USERS}`);
  });
  return;
}

// ---------- tokens (firmados con HMAC, sin estado) ----------
const b64u = b => Buffer.from(b).toString("base64url");
function firmar(usuario) {
  const cuerpo = b64u(JSON.stringify({ u: usuario, exp: Date.now() + TOKEN_DIAS * 864e5 }));
  return cuerpo + "." + crypto.createHmac("sha256", SECRET).update(cuerpo).digest("base64url");
}
function verificar(tok) {
  const [cuerpo, firma] = String(tok || "").split(".");
  if (!cuerpo || !firma) return null;
  const esperada = crypto.createHmac("sha256", SECRET).update(cuerpo).digest();
  const dada = Buffer.from(firma, "base64url");
  if (dada.length !== esperada.length || !crypto.timingSafeEqual(dada, esperada)) return null;
  try {
    const d = JSON.parse(Buffer.from(cuerpo, "base64url").toString());
    if (d.exp < Date.now() || !leerUsuarios()[d.u]) return null; // borrar al usuario corta su acceso
    return d.u;
  } catch { return null; }
}

// ---------- límite de intentos de login ----------
const intentos = new Map(); // ip → {n, desde}
function limitado(ip) {
  const ahora = Date.now(), x = intentos.get(ip);
  if (!x || ahora - x.desde > 15 * 60e3) { intentos.set(ip, { n: 1, desde: ahora }); return false; }
  x.n++;
  return x.n > 8;
}
setInterval(() => { const t = Date.now(); for (const [k, v] of intentos) if (t - v.desde > 15 * 60e3) intentos.delete(k); }, 60e3).unref();

// ---------- HTTP ----------
const TIPOS = { ".mp3": "audio/mpeg", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json; charset=utf-8",
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".ico": "image/x-icon" };

function origenPermitido(o) {
  if (!o) return false;
  if (ORIGENES.includes(o)) return true;
  return DEV && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(o);
}
function cabecerasBase(req, res) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  const o = req.headers.origin;
  if (origenPermitido(o)) {
    res.setHeader("Access-Control-Allow-Origin", o);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Headers", "Authorization, Content-Type, X-Nivel1, Range");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Expose-Headers", "Content-Length, Content-Range, Accept-Ranges");
    res.setHeader("Access-Control-Max-Age", "600");
  }
}
const json = (res, code, obj) => { res.writeHead(code, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }); res.end(JSON.stringify(obj)); };
const ipDe = req => req.headers["cf-connecting-ip"] || req.socket.remoteAddress || "?";

function servirArchivo(req, res, archivo, privado) {
  fs.stat(archivo, (err, st) => {
    if (err || !st.isFile()) return json(res, 404, { error: "No existe" });
    const tipo = TIPOS[path.extname(archivo).toLowerCase()] || "application/octet-stream";
    const cache = privado ? "private, max-age=86400" : "no-cache";
    const rango = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
    if (rango) {
      let ini = rango[1] === "" ? st.size - +rango[2] : +rango[1];
      let fin = rango[1] !== "" && rango[2] !== "" ? +rango[2] : st.size - 1;
      if (isNaN(ini) || ini < 0 || ini >= st.size || fin < ini) { res.writeHead(416, { "Content-Range": `bytes */${st.size}` }); return res.end(); }
      fin = Math.min(fin, st.size - 1);
      res.writeHead(206, { "Content-Type": tipo, "Content-Length": fin - ini + 1, "Content-Range": `bytes ${ini}-${fin}/${st.size}`, "Accept-Ranges": "bytes", "Cache-Control": cache });
      if (req.method === "HEAD") return res.end();
      return fs.createReadStream(archivo, { start: ini, end: fin }).pipe(res);
    }
    res.writeHead(200, { "Content-Type": tipo, "Content-Length": st.size, "Accept-Ranges": "bytes", "Cache-Control": cache });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(archivo).pipe(res);
  });
}

function leerCuerpo(req, max = 4096) {
  return new Promise((ok, mal) => {
    let s = "";
    req.on("data", c => { s += c; if (s.length > max) { mal(new Error("grande")); req.destroy(); } });
    req.on("end", () => ok(s)); req.on("error", mal);
  });
}

const servidor = http.createServer(async (req, res) => {
  try {
    cabecerasBase(req, res);
    const url = new URL(req.url, "http://x");
    const p = decodeURIComponent(url.pathname);
    if (req.method === "OPTIONS") { res.writeHead(origenPermitido(req.headers.origin) ? 204 : 403); return res.end(); }

    if (p === "/api/salud") return json(res, 200, { ok: true });

    if (p === "/api/login" && req.method === "POST") {
      // Header propio: obliga a un preflight CORS, así otra página no puede probar claves con un formulario.
      if (req.headers["x-nivel1"] !== "1") return json(res, 400, { error: "Pedido inválido" });
      if (limitado(ipDe(req))) return json(res, 429, { error: "Demasiados intentos. Probá en 15 minutos." });
      let d; try { d = JSON.parse(await leerCuerpo(req)); } catch { return json(res, 400, { error: "Pedido inválido" }); }
      const u = String(d.usuario || "").trim().toLowerCase();
      if (!claveOk(d.clave, leerUsuarios()[u])) return json(res, 401, { error: "Usuario o clave incorrectos." });
      intentos.delete(ipDe(req));
      return json(res, 200, { token: firmar(u), dias: TOKEN_DIAS });
    }

    if (p.startsWith("/api/")) {
      const m = /^Bearer\s+(.+)$/.exec(req.headers.authorization || "");
      if (!m || !verificar(m[1])) return json(res, 401, { error: "Sesión vencida. Volvé a entrar." });
      if (p === "/api/datos" && req.method === "GET") return servirArchivo(req, res, path.join(DATA, "simulacros.json"), true);
      const mm = /^\/api\/media\/(audio|img)\/([A-Za-z0-9._-]+\.(?:mp3|png|jpg))$/.exec(p);
      if (mm && (req.method === "GET" || req.method === "HEAD")) return servirArchivo(req, res, path.join(DATA, mm[1], mm[2]), true);
      return json(res, 404, { error: "No existe" });
    }

    // Modo prueba: la app completa desde la PC (incluida privado/, como en el teléfono con sesión).
    if (DEV && (req.method === "GET" || req.method === "HEAD")) {
      const rel = path.normalize(p === "/" ? "/index.html" : p).replace(/^([/\\])+/, "");
      const archivo = path.join(APP_DIR, rel);
      if (!archivo.startsWith(APP_DIR + path.sep) || rel.startsWith("servidor")) return json(res, 404, { error: "No existe" });
      return servirArchivo(req, res, archivo, false);
    }
    json(res, 404, { error: "No existe" });
  } catch (e) {
    console.error(e);
    if (!res.headersSent) json(res, 500, { error: "Error del servidor" });
  }
});

servidor.listen(PORT, HOST, () => console.log(`Inglés N1 · http://${HOST}:${PORT}${DEV ? " (DEV: sirve también la app)" : ""} · datos en ${DATA}`));
