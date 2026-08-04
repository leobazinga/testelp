const whatsappNumber = "5599999999999";
const whatsappMessage =
  "Oi, Leonardo! Vim pelo seu site e quero saber mais sobre o site por assinatura.";

const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

if (window.AOS) {
  AOS.init({
    duration: 700,
    easing: "ease-out-cubic",
    once: true,
    offset: 70,
  });
}

if (window.lucide) {
  lucide.createIcons();
}

if (window.Swiper) {
  new Swiper(".project-swiper", {
    slidesPerView: 1.08,
    spaceBetween: 16,
    speed: 650,
    grabCursor: true,
    navigation: {
      nextEl: ".project-next",
      prevEl: ".project-prev",
    },
    breakpoints: {
      720: {
        slidesPerView: 2.1,
        spaceBetween: 18,
      },
      1080: {
        slidesPerView: 2.7,
        spaceBetween: 18,
      },
    },
  });
}

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  link.href = whatsappUrl;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const glow = document.querySelector(".cursor-glow");
const scrollBlur = document.querySelector(".scroll-blur");

window.addEventListener("pointermove", (event) => {
  if (!glow) return;

  glow.style.setProperty("--x", `${event.clientX}px`);
  glow.style.setProperty("--y", `${event.clientY}px`);
});

const updateScrollBlur = () => {
  if (!scrollBlur) return;

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const currentScroll = window.scrollY;
  const distanceToEnd = Math.max(maxScroll - currentScroll, 0);
  const fadeDistance = 720;
  const progress = Math.min(distanceToEnd / fadeDistance, 1);

  scrollBlur.style.setProperty("--scroll-blur-opacity", progress.toFixed(3));
  scrollBlur.style.setProperty("--scroll-blur-offset", `${(1 - progress) * 180}px`);
};

window.addEventListener("scroll", updateScrollBlur, { passive: true });
window.addEventListener("resize", updateScrollBlur);
updateScrollBlur();

let lenis;

if (window.Lenis) {
  lenis = new Lenis({
    smoothWheel: true,
    lerp: 0.055,
    wheelMultiplier: 0.82,
    touchMultiplier: 1.2,
    syncTouch: false,
    autoRaf: true,
  });

  lenis.on("scroll", () => {
    updateScrollBlur();
    if (window.AOS) AOS.refresh();
  });
}

const revealElements = document.querySelectorAll(".section-reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

document
  .querySelectorAll(".service-card, .included-grid article, .plan-card, .comparison-card, .case-strip article, .faq details")
  .forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();

      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });
