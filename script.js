gsap.registerPlugin(ScrollTrigger);

// NAVBAR
gsap.from("#nav", {
  y: -50,
  opacity: 0,
  duration: 1.2,
  ease: "power4.out"
});

// HERO CONTENT
gsap.from("#hero .reveal", {
  opacity: 0,
  y: 60,
  duration: 1.5,
  stagger: 0.2,
  ease: "power4.out"
});

// REVEAL (text, title, sections)
gsap.utils.toArray(".reveal").forEach(el => {
  gsap.from(el, {
    scrollTrigger: {
      trigger: el,
      start: "top 85%",
      toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 60,
    scale: 0.95,
    duration: 1.2,
    ease: "power4.out"
  });
});

// CARD ANIMATION
gsap.utils.toArray(".card-animate").forEach(card => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,
      start: "top 90%",
      toggleActions: "play none none reverse"
    },
    opacity: 0,
    y: 40,
    scale: 0.94,
    duration: 1.1,
    ease: "back.out(1.6)"
  });
});

// PARALLAX MICRO MOVEMENT
gsap.utils.toArray(".parallax").forEach(el => {
  gsap.fromTo(
    el,
    { y: 40, opacity: 0 },
    {
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        scrub: 1.2
      },
      y: 0,
      opacity: 1,
      ease: "power3.out"
    }
  );
});

// GALERI ZOOM FLOAT
gsap.utils.toArray("#galeri img").forEach((img, i) => {
  gsap.from(img, {
    scrollTrigger: { trigger: img, start: "top 95%" },
    opacity: 0,
    scale: 0.85,
    duration: 1.3,
    ease: "power4.out",
    delay: i * 0.12
  });
});

// MOBILE MENU
const navToggle = document.getElementById("nav-toggle");
const navMobile = document.getElementById("nav-mobile");
const iconOpen = document.getElementById("nav-icon-open");
const iconClose = document.getElementById("nav-icon-close");

navToggle.addEventListener("click", () => {
  const isOpen = navMobile.classList.contains("hidden");

  iconOpen.classList.toggle("hidden");
  iconClose.classList.toggle("hidden");

  gsap.to(navMobile, {
    height: isOpen ? "auto" : 0,
    opacity: isOpen ? 1 : 0,
    duration: 0.45,
    ease: "power2.out",
    onStart: () => {
      if (isOpen) navMobile.classList.remove("hidden");
    },
    onComplete: () => {
      if (!isOpen) navMobile.classList.add("hidden");
    }
  });
});
