const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  siteNav.classList.toggle("is-open", !isOpen);
});

siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  }
});

document.querySelectorAll(".case-study-carousel").forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll(".case-study-media figure"));
  const counter = carousel.querySelector(".case-study-carousel-count");
  let activeSlide = 0;

  const showSlide = (index) => {
    activeSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== activeSlide;
    });
    counter.textContent = `${String(activeSlide + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
  };

  carousel.querySelector("[data-carousel-prev]").addEventListener("click", () => {
    showSlide(activeSlide - 1);
  });

  carousel.querySelector("[data-carousel-next]").addEventListener("click", () => {
    showSlide(activeSlide + 1);
  });

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeSlide - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeSlide + 1);
    }
  });
});

const revealSelector = [
  ".section-heading",
  ".section-topline",
  ".about-content",
  ".skill-group",
  ".experience-item",
  ".project-card",
  ".recognition-card",
  ".contact-inner",
].join(", ");

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    rootMargin: "0px 0px -36px 0px",
    threshold: 0.08,
  });

  document.querySelectorAll(revealSelector).forEach((element) => {
    const siblings = Array.from(element.parentElement.children).filter((sibling) => sibling.matches(revealSelector));
    const delay = Math.min(siblings.indexOf(element), 3) * 75;
    element.style.setProperty("--reveal-delay", `${delay}ms`);
    element.classList.add("reveal-on-scroll");
    revealObserver.observe(element);
  });
}
