// The card in the hero: clean it, or put the files back.
const card = document.getElementById("demo");
const button = card.querySelector("button");
const status = card.querySelector('[role="status"]');
button.hidden = false;
button.addEventListener("click", () => {
  const clean = card.classList.toggle("clean");
  for (const row of card.querySelectorAll(".junk")) row.setAttribute("aria-hidden", clean);
  status.textContent = clean ? card.dataset.done : card.dataset.dirty;
  button.textContent = clean ? card.dataset.undo : card.dataset.clean;
});
