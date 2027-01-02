// The panel in the hero works like the app's: ejecting a disk lets go of the matching drive on the desk.
const panel = document.getElementById("panel");
const back = document.getElementById("back");
const status = document.getElementById("status");
const notice = panel.querySelector(".notice");
const none = panel.querySelector(".none");
const all = panel.querySelector(".all");
const rows = [...panel.querySelectorAll("li")];
const lang = document.documentElement.lang;
const list = (names) => new Intl.ListFormat(lang, { type: "conjunction" }).format(names.map((n) => `“${n}”`));

// Sizes are in GB, and the text around them comes from the page.
const size = (gb) => `${Math.round(gb * 10) / 10} GB`;

/** Shows a drive without the space that its deleted files took. */
function showCleaned(drive) {
  const free = Number(drive.dataset.free) + Number(drive.dataset.deleted), used = 1 - free / drive.dataset.total;
  drive.dataset.free = free;
  drive.dataset.deleted = drive.dataset.hidden = 0;
  drive.querySelector(".usage").classList.toggle("full", used >= .9);
  drive.querySelector(".usage > i").style.width = `${used * 100}%`;
  for (const part of drive.querySelectorAll(".usage .junk, .clean, .amount")) part.remove();
  drive.querySelector(".free").textContent = panel.dataset.free.replace("%@", size(free));
}

const results = (freed, removed) => [
  freed && panel.dataset.freed.replace("%@", size(freed)),
  removed && panel.dataset.removed.replace("%@", removed),
];

const isOn = (row, option) => row.querySelector(`.${option}`)?.checked ?? false;

let working = 0, gone = [], round = 0;

function refresh() {
  const left = rows.filter((row) => !row.classList.contains("out"));
  none.hidden = left.length > 0;
  all.hidden = left.length < 2;
  // As in the app: a disk that is being cleaned by hand would stay behind.
  all.disabled = left.some((row) => row.matches(".cleans:not(.leaves)")) || left.every((row) => isOn(row, "keep"));
  back.hidden = left.length === rows.length || working > 0;
  status.classList.toggle("done", gone.length > 0 && working === 0);
}

function say() {
  gone.sort((a, b) => a.at - b.at);
  const names = (image) => gone.filter((g) => (g.id === "dmg") === image).map((g) => g.name);
  const sum = (key) => gone.reduce((total, g) => total + g[key], 0);
  const { unplug, ejected } = panel.dataset;
  // As in the app: disk images are only named when no real drive left.
  notice.textContent = [
    names(false).length ? unplug.replace("%@", list(names(false))) : ejected.replace("%@", list(names(true))),
    ...results(sum("freed"), sum("removed")),
  ].filter(Boolean).join("\n");
}

function eject(row, delay = 0) {
  if (row.matches(".busy, .out")) return;
  if (!working) { gone = []; notice.textContent = ""; }
  working++;
  const removed = isOn(row, "auto") ? Number(row.dataset.hidden) : 0, freed = isOn(row, "auto") ? Number(row.dataset.deleted) : 0;
  const cleans = removed + freed > 0, started = round;
  const button = row.querySelector(".eject"), hadFocus = document.activeElement === button;
  row.classList.add("busy", "leaves");
  row.classList.toggle("cleans", cleans);
  setDisabled(row, true);
  if (finder.dataset.of === row.dataset.disk) closeFinder(false);
  setTimeout(() => {
    if (started !== round) return;
    working--;
    if (cleans) showCleaned(row);
    row.classList.remove("busy", "leaves", "cleans");
    row.classList.add("out");
    setOptions(row, false);
    document.querySelector(`[data-drive="${row.dataset.disk}"]`)?.classList.add("out");
    gone.push({ at: rows.indexOf(row), id: row.dataset.disk, name: row.dataset.name, removed, freed });
    if (!working) say();
    refresh();
    if (hadFocus) (rows.find((r) => !r.matches(".busy, .out"))?.querySelector(".eject") ?? back).focus();
  }, (cleans ? 1100 : 550) + delay);
  refresh();
}

function setDisabled(row, disabled) {
  for (const control of row.querySelectorAll("button:not(.arrow), input")) control.disabled = disabled;
}

/** Cleans a drive that stays connected. */
function clean(row) {
  if (row.matches(".busy, .out")) return;
  const freed = Number(row.dataset.deleted), removed = Number(row.dataset.hidden), started = round;
  row.classList.add("busy", "cleans");
  setDisabled(row, true);
  refresh();
  setTimeout(() => {
    if (started !== round) return;
    showCleaned(row);
    row.classList.remove("busy", "cleans");
    setDisabled(row, false);
    if (!working) { gone = []; notice.textContent = results(freed, removed).filter(Boolean).join("\n"); }
    refresh();
    if (document.activeElement === document.body) row.querySelector(".eject").focus({ preventScroll: true });
  }, 1100);
}

/** One drive at a time shows its options, as in the app. */
function setOptions(row, opens) {
  for (const other of rows) {
    const arrow = other.querySelector(".arrow");
    if (!arrow || (!opens && other !== row)) continue;
    arrow.setAttribute("aria-expanded", opens && other === row);
    other.querySelector(".options").hidden = !(opens && other === row);
  }
}

function plugIn() {
  round++; working = 0; gone = []; notice.textContent = "";
  for (const out of document.querySelectorAll(".out, .busy")) out.classList.remove("out", "busy", "leaves", "cleans");
  for (const row of rows) setDisabled(row, false);
  refresh();
}

for (const row of rows) {
  row.querySelector(".eject").addEventListener("click", () => { take(); eject(row); });
  row.querySelector(".clean")?.addEventListener("click", () => { take(); clean(row); });
  row.querySelector(".arrow")?.addEventListener("click", ({ currentTarget }) => { take(); setOptions(row, currentTarget.getAttribute("aria-expanded") === "false"); });
  row.querySelector(".keep")?.addEventListener("change", refresh);
}
all.addEventListener("click", () => {
  take();
  const left = rows.filter((row) => !row.matches(".busy, .out") && !isOn(row, "keep"));
  left.forEach((row, i) => eject(row, i * 130));
  setTimeout(() => { if (document.activeElement === document.body) back.focus({ preventScroll: true }); }, 2000);
});
back.addEventListener("click", () => { plugIn(); rows[0].querySelector(".eject").focus({ preventScroll: true }); });

// Clicking a drive opens a window with what is on it, as Finder would.
const finder = document.getElementById("finder");
let opener;

function closeFinder(focuses = true) {
  if (finder.hidden) return;
  finder.hidden = true;
  delete finder.dataset.of;
  if (focuses) opener.focus({ preventScroll: true });
}

for (const volume of panel.querySelectorAll(".volume")) volume.addEventListener("click", () => {
  take();
  opener = volume;
  finder.dataset.of = volume.dataset.open;
  document.getElementById("finder-title").textContent = volume.dataset.name;
  for (const files of finder.querySelectorAll("ul")) files.hidden = files.dataset.files !== volume.dataset.open;
  finder.hidden = false;
  finder.querySelector(".close").focus({ preventScroll: true });
});
finder.querySelector(".close").addEventListener("click", () => closeFinder());
document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeFinder(); });

// The first time the panel is in view, a pointer ejects three drives and plugs them back in, so that everyone sees the
// panel works. Then it rests next to the invitation. A visitor who reaches for the panel takes over at once.
const desk = document.querySelector(".desk");
const stage = panel.parentElement;
const invite = document.getElementById("invite");
const pointer = document.getElementById("pointer");
const roomy = matchMedia("(min-width: 1180px)"); // as in the styles: there is room for the invitation beside the panel

// The styles fix the height of the stage where the panel lies on the Mac. On phones it depends on the text, so it is
// kept here: the page below must not move while rows and messages come and go. Only options that are opened make it longer.
const narrow = matchMedia("(max-width: 900px)");
if (narrow.matches) stage.style.minHeight = `${stage.offsetHeight}px`;
narrow.addEventListener("change", () => { stage.style.minHeight = ""; });

const pause = (ms) => new Promise((done) => setTimeout(done, ms));
let act = 0, taken = false;

// Where the pointer comes from, and where it rests when there is room.
const home = () => roomy.matches ? [-74, 252] : [stage.offsetWidth * .3, stage.offsetHeight * .8];

function rest([x, y]) { pointer.style.offsetPath = `path("M${x} ${y}h.01")`; }

async function glide(from, to, ms, frames = {}) {
  const bend = [(from[0] + to[0]) / 2, Math.min(from[1], to[1]) - 30];
  pointer.style.offsetPath = `path("M${from.join(" ")}Q${bend.join(" ")} ${to.join(" ")}")`;
  await pointer.animate({ offsetDistance: ["0%", "100%"], ...frames }, { duration: ms, easing: "cubic-bezier(.6, 0, .15, 1)" }).finished;
}

function clear() {
  act++;
  desk.classList.remove("playing", "inviting");
  notice.removeAttribute("aria-live");
  pointer.hidden = true;
  for (const button of panel.querySelectorAll(".over, .down")) button.classList.remove("over", "down");
}

function offer() {
  desk.classList.remove("playing");
  desk.classList.add("inviting");
  notice.removeAttribute("aria-live");
  invite.hidden = false;
}

function take() {
  if (taken) return;
  taken = true;
  clear();
  invite.hidden = true;
}

async function perform() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || panel.matches(":hover, :focus-within")) return offer();
  const mine = ++act, over = () => mine !== act;
  desk.classList.add("playing");
  notice.setAttribute("aria-live", "off"); // nobody asked for these ejects, so screen readers stay quiet
  await pause(900);
  if (over()) return;
  const from = panel.getBoundingClientRect(), box = rows[0].querySelector(".eject").getBoundingClientRect();
  const target = [box.left - from.left + box.width * .54, box.top - stage.getBoundingClientRect().top + box.height * .6];
  pointer.hidden = false;
  await glide(home(), target, 1000, { opacity: [0, 1, 1, 1] });
  // The rows below move up, so the next button comes to the pointer.
  for (const row of rows.slice(0, 3)) {
    if (over()) return;
    const button = row.querySelector(".eject");
    button.classList.add("over");
    await pause(140);
    if (over()) return;
    button.classList.add("down");
    pointer.firstElementChild.animate({ scale: [1, .84, 1] }, 260);
    await pause(130);
    if (over()) return;
    button.classList.remove("over", "down");
    eject(row);
    await pause(920);
  }
  await pause(700);
  if (over()) return;
  plugIn();
  offer();
  if (roomy.matches) {
    await glide(target, home(), 1100);
    if (!over()) rest(home());
  } else {
    await pointer.animate({ opacity: [1, 0] }, 300).finished;
    if (!over()) pointer.hidden = true;
  }
}

const inView = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  inView.disconnect();
  if (!taken) perform();
}, { threshold: .75 });
inView.observe(panel.querySelector("ul"));

const yieldPanel = () => {
  if (taken) return;
  const playing = desk.classList.contains("playing");
  clear();
  if (playing) invite.hidden = false;
};
panel.addEventListener("pointerenter", yieldPanel);
panel.addEventListener("focusin", yieldPanel);
panel.addEventListener("pointerleave", (event) => {
  if (taken || event.pointerType !== "mouse" || invite.hidden) return;
  plugIn();
  offer();
  if (roomy.matches) { rest(home()); pointer.hidden = false; }
});
invite.addEventListener("click", () => {
  take();
  plugIn();
  rows[0].querySelector(".eject").focus({ preventScroll: true });
  eject(rows[0]);
});

// The card next to the text about space: cleaning it works as in the panel, and both stay as they are.
const single = document.getElementById("single");
single.querySelector(".clean").addEventListener("click", ({ currentTarget }) => {
  currentTarget.disabled = true;
  single.classList.add("busy", "cleans");
  setTimeout(() => {
    const freed = Number(single.dataset.deleted);
    showCleaned(single);
    single.classList.remove("busy", "cleans");
    single.querySelector(".notice").textContent = results(freed)[0];
  }, 1100);
});

// The TV: with cleaning on, only your own files are left.
const tv = document.getElementById("tv");
const left = document.getElementById("left");
const cleanup = document.getElementById("clean");
const show = () => {
  tv.classList.toggle("clean", cleanup.checked);
  left.textContent = cleanup.checked ? tv.dataset.done : tv.dataset.dirty;
};
cleanup.addEventListener("change", () => {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (document.startViewTransition && !still) document.startViewTransition(show); else show();
});
show();
