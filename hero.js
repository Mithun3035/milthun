/* =========================================
   BHIM PHOTO STUDIO - HERO PARALLAX SCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const heroBg = document.getElementById("heroBg");

  // Smooth 3D Mouse Parallax Effect on Background
  document.addEventListener("mousemove", (e) => {
    if (window.innerWidth > 900 && heroBg) {
      const moveX = (e.clientX / window.innerWidth - 0.5) * -16;
      const moveY = (e.clientY / window.innerHeight - 0.5) * -16;
      heroBg.style.transform = `scale(1.06) translate(${moveX}px, ${moveY}px)`;
    }
  });
});