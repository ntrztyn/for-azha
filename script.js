// MUSIC
const music = document.getElementById("bg-music");

// PAGE SWITCHING
function goTo(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });
  document.getElementById(pageId).classList.add("active");
}

// START BUTTON CLICK
const startImg = document.getElementById("startImg");
startImg.addEventListener("click", () => {
  music.play();      // autoplay on first click
  goTo("question");
});

// YES BUTTON CLICK
const yesBtn = document.getElementById("yesBtn");
yesBtn.addEventListener("click", () => goTo("yes"));

// NO BUTTON ESCAPE EFFECT
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseenter", () => {
  const x = Math.random() * (window.innerWidth - 160);
  const y = Math.random() * (window.innerHeight - 160);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
});
noBtn.addEventListener("click", () => goTo("no"));