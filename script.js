/*==========================================
MOBILE MENU
==========================================*/
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    menuBtn.innerHTML = navLinks.classList.contains("active") ? "✕" : "☰";
    document.body.classList.toggle("menu-open");
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      document.body.classList.remove("menu-open");
      menuBtn.innerHTML = "☰";
    });
  });
}

/*==========================================
STICKY NAVBAR
==========================================*/
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  if (header) {
    header.classList.toggle("sticky", window.scrollY > 80);
  }
});

/*==========================================
SMOOTH SCROLL
==========================================*/
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const target = document.querySelector(this.getAttribute("href"));
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({
      behavior: "smooth"
    });
  });
});

/*==========================================
ACTIVE NAV LINK
==========================================*/
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const top = section.offsetTop - 150;

    if (window.scrollY >= top) {
      current = section.id;
    }
  });

  navItems.forEach(link => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + current
    );
  });
});

/*==========================================
COUNTER
==========================================*/
const counters = document.querySelectorAll(".counter");
let started = false;

function startCounter() {
  if (started) return;

  started = true;

  counters.forEach(counter => {
    const target = +counter.dataset.target;
    let count = 0;
    const increment = target / 80;

    function update() {
      count += increment;

      if (count < target) {
        counter.innerText = Math.ceil(count);
        requestAnimationFrame(update);
      } else {
        counter.innerText = target;
      }
    }

    update();
  });
}

/*==========================================
COUNTER TRIGGER
==========================================*/
const whySection = document.querySelector(".why-section");

window.addEventListener("scroll", () => {
  if (!whySection) return;

  if (whySection.getBoundingClientRect().top < window.innerHeight - 100) {
    startCounter();
  }
});

/*==========================================
HORIZONTAL SHOWCASE
==========================================*/
const track = document.querySelector(".horizontal-track");
const wrapper = document.querySelector(".horizontal-wrapper");

function horizontalScroll() {
  if (!track || !wrapper) return;

  const rect = wrapper.getBoundingClientRect();
  const total = rect.height + window.innerHeight;

  const progress = Math.min(
    Math.max((window.innerHeight - rect.top) / total, 0),
    1
  );

  const maxTranslate = track.scrollWidth - wrapper.clientWidth;

  track.style.transform = `translateX(${-progress * maxTranslate}px)`;
}

window.addEventListener("scroll", horizontalScroll);
window.addEventListener("resize", horizontalScroll);
horizontalScroll();

/*==========================================
FAQ
==========================================*/
const faq = document.querySelectorAll(".faq-item");

faq.forEach(item => {
  const btn = item.querySelector(".faq-question");

  btn.addEventListener("click", () => {
    faq.forEach(i => {
      if (i !== item) {
        i.classList.remove("active");
      }
    });

    item.classList.toggle("active");
  });
});


/*==========================================
SCROLL REVEAL
==========================================*/
const reveals = document.querySelectorAll(
  ".why-card, .product-card, .journey-box, .tea-card, .faq-item, .contact-container"
);

function reveal() {
  reveals.forEach(box => {
    if (box.getBoundingClientRect().top < window.innerHeight - 100) {
      box.classList.add("show");
    }
  });
}

window.addEventListener("scroll", reveal);
reveal();





/*==========================================
LOADER
==========================================*/
window.addEventListener("load", () => {
  setTimeout(() => {
    document.getElementById("loader").classList.add("hide");
  }, 1200);
});

/*==========================================
SCROLL PROGRESS
==========================================*/
const progress = document.getElementById("progressBar");

window.addEventListener("scroll", () => {
  const total =
    document.documentElement.scrollHeight -
    window.innerHeight;
  const percent = (window.scrollY / total) * 100;
  progress.style.width = percent + "%";
});

/*==========================================
BACK TO TOP
==========================================*/
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
});

topBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/*==========================================
CUSTOM CURSOR
==========================================*/
const cursor = document.getElementById("cursor");

window.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

/*==========================================
HERO TEXT REVEAL
==========================================*/
window.addEventListener("load", () => {
  const tl = gsap.timeline({
    defaults: {
      ease: "power4.out"
    }
  });

  tl.from(".hero", {
    scale: 1.12,
    duration: 2.2,
    ease: "power2.out"
  })
    .from(".hero-overlay", {
      opacity: 0,
      duration: 1
    }, "-=2")
    .from(".hero-subtitle", {
      y: 40,
      opacity: 0,
      duration: 0.8
    }, "-=1.5")
    .from(".hero-title", {
      y: 80,
      opacity: 0,
      duration: 1.2
    }, "-=1")
    .from(".hero-text", {
      y: 40,
      opacity: 0,
      duration: 0.9
    }, "-=0.8")
    .from(".hero-buttons", {
      y: 40,
      opacity: 0,
      duration: 0.8
    }, "-=0.5");
});

gsap.to(".hero", {
  backgroundPosition: "50% 80%",
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    scrub: true
  }
});

gsap.utils.toArray(".journey-image img").forEach(img => {
  gsap.from(img, {
    scale: 1.3,
    scrollTrigger: {
      trigger: img,
      scrub: true
    }
  });
});

const links = document.querySelectorAll("a,button");

links.forEach(item => {
  item.addEventListener("mouseenter", () => {
    gsap.to("#cursor", {
      scale: 2,
      duration: .2
    });
  });

  item.addEventListener("mouseleave", () => {
    gsap.to("#cursor", {
      scale: 1,
      duration: .2
    });
  });
});

gsap.utils.toArray(".section-title").forEach(title => {
  gsap.from(title, {
    scrollTrigger: {
      trigger: title,
      start: "top 90%"
    },
    opacity: 0,
    y: 60,
    duration: 1
  });
});

gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".why-card, .journey-box, .testimonial-card, .faq-item, .contact-container").forEach(section => {
  gsap.from(section, {
    scrollTrigger: {
      trigger: section,
      start: "top 85%",
      toggleActions: "play none none none"
    },
    opacity: 0,
    y: 80,
    duration: 1,
    ease: "power3.out"
  });
});