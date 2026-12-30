const modal = document.getElementById("surpriseModal");
const openModal = () => {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
  burstHearts(12);
};
const closeModal = () => {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
};
document.getElementById("surpriseBtn").addEventListener("click", openModal);
document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("modalDone").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

function burstHearts(count = 1) {
  const symbols = ["♡", "♥", "✦", "✨"];
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.fontSize = `${16 + Math.random() * 22}px`;
    heart.style.color = Math.random() > 0.5 ? "#ff9fbd" : "#f7d5e5";
    heart.style.animationDuration = `${3 + Math.random() * 2}s`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5200);
  }
}

document.getElementById("wishBtn").addEventListener("click", () => {
  document.getElementById("wishMessage").textContent = "May every beautiful wish find its way to you. ♡";
  burstHearts(22);
});
