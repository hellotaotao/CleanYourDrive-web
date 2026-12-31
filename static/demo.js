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
  // As in the app: disk images are only named when no real drive left.
  notice.textContent = [
    names(false).length ? unplug.replace("%@", list(names(false))) : ejected.replace("%@", list(names(true))),
    removed && removedText.replace("%@", removed),
  ].filter(Boolean).join("\n");
}

function eject(row, delay = 0) {
  if (row.matches(".busy, .out")) return;
  if (!working) { gone = []; notice.textContent = ""; }
  working++;
  const removed = cleans.checked ? Number(row.dataset.junk) : 0, started = round;
  const button = row.querySelector(".eject"), hadFocus = document.activeElement === button;
  row.classList.add("busy");
  button.disabled = row.querySelector(".volume").disabled = true;
  if (finder.dataset.of === row.dataset.disk) closeFinder(false);
  setTimeout(() => {
    if (started !== round) return;
    working--;
    row.classList.replace("busy", "out");
    document.querySelector(`[data-drive="${row.dataset.disk}"]`)?.classList.add("out");
    gone.push({ at: rows.indexOf(row), id: row.dataset.disk, name: row.dataset.name, removed });
    if (!working) say();
    refresh();
    if (hadFocus) (rows.find((r) => !r.matches(".busy, .out"))?.querySelector(".eject") ?? back).focus();
  }, (removed ? 1100 : 550) + delay);
  refresh();
}

function plugIn() {
  round++; working = 0; gone = []; notice.textContent = "";
  for (const out of document.querySelectorAll(".out, .busy")) out.classList.remove("out", "busy");
  for (const button of panel.querySelectorAll(".eject, .volume")) button.disabled = false;
  refresh();
}

for (const row of rows) row.querySelector(".eject").addEventListener("click", () => { take(); eject(row); });
all.addEventListener("click", () => {
  take();
  const left = rows.filter((row) => !row.matches(".busy, .out"));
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
// fixed here: the page below must not move while rows and messages come and go.
const narrow = matchMedia("(max-width: 900px)");
if (narrow.matches) stage.style.height = `${stage.offsetHeight}px`;
narrow.addEventListener("change", () => { stage.style.height = ""; });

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
