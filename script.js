document.addEventListener("DOMContentLoaded", () => {
  AOS.init({
    duration: 900,
    once: true,
    offset: 80,
    easing: "ease-out-cubic",
  });

  document.querySelectorAll(".skill").forEach((skill) => {
    const level = skill.getAttribute("data-level");
    const bar = skill.querySelector(".skill-bar span");
    bar.style.setProperty("--level", `${level}%`);
    requestAnimationFrame(() => {
      bar.style.width = `${level}%`;
    });
  });
});
