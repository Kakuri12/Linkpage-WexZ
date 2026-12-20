const $ = (selector) => document.querySelector(selector);
const SITE = window.SITE;
const shown = (list) => (list || []).filter((item) => !item.hidden);
const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const outside = 'target="_blank" rel="noopener noreferrer"';

// ── เนื้อหาจาก content.js ────────────────────────────────────
$("#projects").innerHTML = shown(SITE.projects)
  .map(
    (p) => `
    <article class="project" style="--tile:${esc(p.color)}">
      <div class="project-image"><img src="${esc(p.image)}" alt="" /></div>
      <div class="project-text">
        <h2>${p.logo ? `<img src="${esc(p.logo)}" alt="" />` : ""}${esc(p.name)}</h2>
        <p>${esc(p.description)}</p>
        <a class="button" href="${esc(p.url)}" ${outside}>${esc(p.button || "เปิดเว็บ")}</a>
        <div class="items">${shown(p.items)
          .map((i) => `<a href="${esc(i.url)}" ${outside}><strong>${esc(i.name)}</strong><span>${esc(i.description)}</span></a>`)
          .join("")}</div>
      </div>
    </article>`,
  )
  .join("");

$(".cards").innerHTML = shown(SITE.links)
  .map(
    (l) => `
    <a class="card" href="${esc(l.url)}" ${outside}>
      <div class="card-image" style="--tile:${esc(l.color)}"><img class="${l.fit === "contain" ? "contain" : ""}" src="${esc(l.image)}" alt="" loading="lazy" /></div>
      <small>${esc(l.place)}</small>
      <h3>${esc(l.name)}</h3>
      <p>${esc(l.description)}</p>
      ${l.fact ? `<p class="fact">${esc(l.fact)}</p>` : ""}
    </a>`,
  )
  .join("");

// ── เครื่องเล่นเพลง ──────────────────────────────────────────
const tracks = shown(SITE.tracks);
const audio = $(".audio");
const player = $(".player");
const seek = $("#seek");
let current = 0;

$(".tracks").innerHTML = tracks
  .map(
    (t) => `
    <li><button type="button">
      <img src="${esc(t.image)}" alt="" loading="lazy" />
      <div><strong>${esc(t.name)}</strong><span>${esc(t.artist)}</span></div>
      <time>${esc(t.length)}</time>
    </button></li>`,
  )
  .join("");
const trackButtons = [...document.querySelectorAll(".tracks button")];

function formatTime(total) {
  if (!Number.isFinite(total)) return "0:00";
  return `${Math.floor(total / 60)}:${String(Math.floor(total % 60)).padStart(2, "0")}`;
}

function syncTime() {
  const duration = audio.duration || 0;
  const progress = duration ? (audio.currentTime / duration) * 100 : 0;
  $(".elapsed").textContent = formatTime(audio.currentTime);
  $(".duration").textContent = formatTime(duration);
  seek.value = String(progress);
  seek.style.setProperty("--progress", `${progress}%`);
}

function syncPlaying() {
  player.classList.toggle("is-playing", !audio.paused);
  $("#toggle").setAttribute("aria-label", audio.paused ? "เล่นเพลง" : "หยุดเพลง");
}

function loadTrack(index) {
  current = (index + tracks.length) % tracks.length;
  const track = tracks[current];
  audio.src = encodeURI(track.file);
  $(".player-cover").src = track.image;
  $(".player-title strong").textContent = track.name;
  $(".player-title span").textContent = track.artist;
  trackButtons.forEach((b, i) => b.setAttribute("aria-current", String(i === current)));
  syncTime();
}

const play = () => audio.play().catch(syncPlaying);
const toggle = () => (audio.paused ? play() : audio.pause());

function goTo(index) {
  loadTrack(index);
  play();
}

// เบราว์เซอร์มักบล็อกเสียงอัตโนมัติ จึงเริ่มเล่นตอนแตะหน้าเว็บครั้งแรก
async function autoplay() {
  audio.volume = 0.78;
  try {
    await audio.play();
  } catch {
    const cleanup = () => {
      window.removeEventListener("click", retry);
      window.removeEventListener("keydown", retry);
      audio.removeEventListener("play", cleanup);
    };
    const retry = (event) => {
      if (event.target.closest?.("a, button, input")) return;
      cleanup();
      play();
    };
    window.addEventListener("click", retry);
    window.addEventListener("keydown", retry);
    audio.addEventListener("play", cleanup);
  }
}

if (tracks.length) {
  ["loadedmetadata", "timeupdate"].forEach((e) => audio.addEventListener(e, syncTime));
  ["play", "pause"].forEach((e) => audio.addEventListener(e, syncPlaying));
  audio.addEventListener("ended", () => goTo(current + 1));
  seek.addEventListener("input", () => {
    if (!audio.duration) return;
    audio.currentTime = (Number(seek.value) / 100) * audio.duration;
    syncTime();
  });
  $("#toggle").addEventListener("click", toggle);
  $("#next").addEventListener("click", () => goTo(current + 1));
  // เล่นไปเกิน 3 วินาที: เริ่มเพลงเดิมใหม่ ไม่เกิน: ย้อนไปเพลงก่อนหน้า
  $("#prev").addEventListener("click", () => {
    if (audio.currentTime > 3) audio.currentTime = 0;
    else goTo(current - 1);
  });
  trackButtons.forEach((b, i) => b.addEventListener("click", () => (i === current ? toggle() : goTo(i))));
  loadTrack(0);
  autoplay();
} else {
  player.hidden = true;
  $("#music").hidden = true;
}

if (matchMedia("(prefers-reduced-motion: reduce)").matches) $(".hero-video").pause();

// ── ยอดเข้าชม (Supabase) ─────────────────────────────────────
async function syncViewCount() {
  const { url, anonKey, pageKey = "linkpage-wexz" } = window.SUPABASE_CONFIG || {};
  if (!url || !anonKey) return;
  try {
    const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/increment_page_view`, {
      method: "POST",
      cache: "no-store",
      headers: { apikey: anonKey, Authorization: `Bearer ${anonKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ p_page_key: pageKey }),
    });
    const count = Number(await response.json());
    if (!response.ok || !Number.isFinite(count)) throw new Error("bad response");
    $(".view-count").textContent = count.toLocaleString("en-US");
    $(".views").hidden = false;
  } catch {
    console.warn("Unable to update the Supabase view counter.");
  }
}
syncViewCount();
