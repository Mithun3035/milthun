/* =========================================
   BHIM PHOTOGRAPHY STUDIO - NAVBAR SCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.getElementById("navbar");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");
  const allLinks = document.querySelectorAll(".nav-link");

  // 1. Mobile Hamburger Menu Toggle
  hamburgerBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    hamburgerBtn.classList.toggle("active");
    hamburgerBtn.setAttribute("aria-expanded", isOpen);
  });

  // 2. Active Link Switching & Auto-Close Mobile Menu on Click
  allLinks.forEach((link) => {
    link.addEventListener("click", function () {
      allLinks.forEach((item) => item.classList.remove("active"));
      this.classList.add("active");

      // Close mobile drawer if open
      if (navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        hamburgerBtn.classList.remove("active");
        hamburgerBtn.setAttribute("aria-expanded", "false");
      }
    });
  });

  // 3. Close Mobile Menu When Clicking Outside
  document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target) && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      hamburgerBtn.classList.remove("active");
      hamburgerBtn.setAttribute("aria-expanded", "false");
    }
  });

  // 4. Navbar Smooth Shrink & Glow Effect on Scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
});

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


document.addEventListener("DOMContentLoaded", () => {
    // Apna WhatsApp number yahan dalen (Country code ke saath, bina '+' ke)
    const STUDIO_WHATSAPP_NUMBER = "919876543210";

    const waFloatBtn = document.getElementById("waFloatBtn");
    const waChatBox = document.getElementById("waChatBox");
    const waCloseBtn = document.getElementById("waCloseBtn");
    const waChatForm = document.getElementById("waChatForm");
    const waMessageInput = document.getElementById("waMessageInput");
    const quickChips = document.querySelectorAll(".wa-chip");

    function toggleChatBox(forceOpen) {
        const shouldOpen =
            typeof forceOpen === "boolean"
                ? forceOpen
                : !waChatBox.classList.contains("open");

        waChatBox.classList.toggle("open", shouldOpen);
        waChatBox.setAttribute("aria-hidden", String(!shouldOpen));

        if (shouldOpen) {
            setTimeout(() => waMessageInput.focus(), 200);
        }
    }

    function openWhatsAppWithText(message) {
        const encodedText = encodeURIComponent(message);
        const url = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodedText}`;
        window.open(url, "_blank", "noopener,noreferrer");
    }

    // Floating button par tap karne par chat box open/close hoga
    waFloatBtn.addEventListener("click", () => toggleChatBox());
    waCloseBtn.addEventListener("click", () => toggleChatBox(false));

    // Quick reply buttons par tap karne par seedha message ke saath WhatsApp khulega
    quickChips.forEach((chip) => {
        chip.addEventListener("click", () => {
            const msg = chip.getAttribute("data-msg");
            openWhatsAppWithText(msg);
        });
    });

    // Custom message type karke send karne par WhatsApp open hoga
    waChatForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = waMessageInput.value.trim();
        if (!text) return;

        openWhatsAppWithText(text);
        waMessageInput.value = "";
    });

    // Bahar click karne ya Esc dabane par chat box band ho jayega
    document.addEventListener("click", (e) => {
        const wrapper = document.getElementById("waWidget");
        if (!wrapper.contains(e.target) && waChatBox.classList.contains("open")) {
            toggleChatBox(false);
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && waChatBox.classList.contains("open")) {
            toggleChatBox(false);
        }
    });
});









document.addEventListener("DOMContentLoaded", () => {
    // Automatic current year update
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Smooth scroll to top when clicking "Back to Top"
    const backToTopBtn = document.getElementById("backToTopBtn");
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});