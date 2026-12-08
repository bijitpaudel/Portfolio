// 1. Start at the bottom (the roots)
history.scrollRestoration = "manual";
window.scrollTo(0, document.body.scrollHeight);

// 2. Grow the trunk as you scroll up
const main = document.querySelector("main");

function growTrunk() {
  const height = document.documentElement.scrollHeight - window.scrollY;
  main.style.setProperty("--grow", height + "px");
}

window.addEventListener("scroll", growTrunk);
growTrunk();

// 3. Fade boxes in when they enter the screen
const boxes = document.querySelectorAll("article");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.2 });

boxes.forEach((box) => observer.observe(box));