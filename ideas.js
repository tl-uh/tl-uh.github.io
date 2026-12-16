const ideas = document.querySelector(".ideas");
const phrases = [...ideas.querySelectorAll("li")];
const next = ideas.querySelector(".next-idea");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let current = 0;
let timer;

function showPhrase(index) {
  current = index;
  phrases.forEach((phrase, i) => phrase.classList.toggle("current", i === index));
}

function scheduleNext() {
  clearTimeout(timer);
  if (document.hidden || reducedMotion.matches) return;
  timer = setTimeout(() => {
    showPhrase((current + 1) % phrases.length);
    scheduleNext();
  }, 1500 + Number(phrases[current].dataset.extraMs || 0));
}

function syncMotion() {
  next.hidden = !reducedMotion.matches;
  scheduleNext();
}

next.addEventListener("click", () => showPhrase((current + 1) % phrases.length));
document.addEventListener("visibilitychange", scheduleNext);
reducedMotion.addEventListener("change", syncMotion);
showPhrase(0);
ideas.classList.add("rotating");
syncMotion();
