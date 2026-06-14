const menuButton = document.querySelector(".menu-button");
const navigation = document.querySelector("nav");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const heroArt = document.querySelector(".hero-art");
const fruit = document.querySelector(".fruit");

heroArt.addEventListener("pointermove", (event) => {
  const bounds = heroArt.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  fruit.style.transform = `translate(calc(-48% + ${x * 12}px), calc(-45% + ${y * 12}px))`;
});

heroArt.addEventListener("pointerleave", () => {
  fruit.style.transform = "translate(-48%, -45%)";
});
