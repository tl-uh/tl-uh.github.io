const deck = document.querySelector(".deck");
const cards = [...deck.children];
const caption = document.querySelector("#card-caption");
let front = 0;

deck.addEventListener("click", () => {
  const outgoing = cards[front];
  front = (front + 1) % cards.length;
  cards.forEach((card, index) => {
    card.classList.remove("turning");
    card.dataset.depth = (index - front + cards.length) % cards.length;
    card.setAttribute("aria-hidden", String(index !== front));
  });
  outgoing.classList.add("turning");
  caption.textContent = `${front + 1} / ${cards.length} · ${cards[front].dataset.caption}`;
});
