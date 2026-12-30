// The panel in the hero works like the app's: ejecting a disk lets go of the matching drive on the desk.
const panel = document.getElementById("panel");
const back = document.getElementById("back");
const status = document.getElementById("status");
const notice = panel.querySelector(".notice");
const none = panel.querySelector(".none");
const all = panel.querySelector(".all");
const cleans = panel.querySelector(".check");
const rows = [...panel.querySelectorAll("li")];
const lang = document.documentElement.lang;
const list = (names) => new Intl.ListFormat(lang, { type: "conjunction" }).format(names.map((n) => `“${n}”`));

let working = 0, gone = [], round = 0;

function refresh() {
  const left = rows.filter((row) => !row.classList.contains("out"));
  none.hidden = left.length > 0;
  all.hidden = left.length < 2;
  back.hidden = left.length === rows.length || working > 0;
  status.classList.toggle("done", gone.length > 0 && working === 0);
}

function say() {
  gone.sort((a, b) => a.at - b.at);
  const names = (image) => gone.filter((g) => (g.id === "dmg") === image).map((g) => g.name);
  const removed = gone.reduce((sum, g) => sum + g.removed, 0);
  const { unplug, ejected, removed: removedText } = panel.dataset;
  notice.textContent = [
    names(false).length && unplug.replace("%@", list(names(false))),
    names(true).length && ejected.replace("%@", list(names(true))),
    removed && removedText.replace("%@", removed),
  ].filter(Boolean).join("\n");
}

function eject(row, delay = 0) {
  if (row.matches(".busy, .out")) return;
  if (!working) { gone = []; notice.textContent = ""; }
  working++;
  const removed = cleans.checked ? Number(row.dataset.junk) : 0, started = round;
  const button = row.querySelector("button"), hadFocus = document.activeElement === button;
  row.classList.add("busy");
  button.disabled = true;
  setTimeout(() => {
    if (started !== round) return;
    working--;
    row.classList.replace("busy", "out");
    document.querySelector(`[data-drive="${row.dataset.disk}"]`)?.classList.add("out");
    gone.push({ at: rows.indexOf(row), id: row.dataset.disk, name: row.dataset.name, removed });
    if (!working) say();
    refresh();
    if (hadFocus) (rows.find((r) => !r.matches(".busy, .out"))?.querySelector("button") ?? back).focus();
  }, (removed ? 1100 : 550) + delay);
  refresh();
}

function plugIn() {
  round++; working = 0; gone = []; notice.textContent = "";
  for (const out of document.querySelectorAll(".out, .busy")) out.classList.remove("out", "busy");
  for (const row of rows) row.querySelector("button").disabled = false;
  refresh();
}

for (const row of rows) row.querySelector("button").addEventListener("click", () => eject(row));
all.addEventListener("click", () => {
  const left = rows.filter((row) => !row.matches(".busy, .out"));
  left.forEach((row, i) => eject(row, i * 130));
  setTimeout(() => { if (document.activeElement === document.body) back.focus({ preventScroll: true }); }, 2000);
});
back.addEventListener("click", () => { plugIn(); rows[0].querySelector("button").focus({ preventScroll: true }); });

// The TV: with cleaning on, only your own files are left.
const tv = document.getElementById("tv");
const left = document.getElementById("left");
const clean = document.getElementById("clean");
const show = () => {
  tv.classList.toggle("clean", clean.checked);
  left.textContent = clean.checked ? tv.dataset.done : tv.dataset.dirty;
};
clean.addEventListener("change", () => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !still) document.startViewTransition(show); else show();
});
show();

// The app only runs on a Mac, so on a phone offer to pass the page on (AirDrop, Messages, Notes).
if (navigator.share && matchMedia("(hover: none) and (pointer: coarse)").matches) {
  for (const send of document.querySelectorAll(".send")) {
    send.hidden = false;
    send.addEventListener("click", () => navigator.share({ title: document.title, url: location.href }).catch(() => {}));
  }
}
