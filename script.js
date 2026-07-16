const products = {
  1: {
    title: "Noa 28",
    description: "تصميم كتف متوازن بخطوط نظيفة، قفل معدني منحوت، ومساحة داخلية عملية للاستخدام اليومي الراقي.",
    price: "3,950 ر.س",
    image: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=1400&q=92"
  },
  2: {
    title: "Mira Grande",
    description: "حقيبة توت واسعة بجلد عاجي ناعم، مقابض مريحة، وتنظيم داخلي مصمم لأيام العمل والسفر.",
    price: "4,600 ر.س",
    image: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=1400&q=92"
  },
  3: {
    title: "Lune Mini",
    description: "قطعة مسائية محدودة تجمع الساتان المخملي مع سلسلة ذهبية خفيفة وقفل مستوحى من شكل الهلال.",
    price: "3,250 ر.س",
    image: "https://images.unsplash.com/photo-1564422167509-4f3e1aebf8d8?auto=format&fit=crop&w=1400&q=92"
  },
  4: {
    title: "Sera 24",
    description: "جلد بني معتّق بعناية مع بنية ناعمة وحزام قابل للتعديل، لتوازن مثالي بين الطابع الكلاسيكي والحديث.",
    price: "4,100 ر.س",
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=1400&q=92"
  },
  5: {
    title: "Atelier 40",
    description: "إصدار أتيليه مصنوع حسب الطلب، يتميز بسطح منقوش يدويًا وتفاصيل داخلية قابلة للتخصيص.",
    price: "5,900 ر.س",
    image: "https://images.unsplash.com/photo-1585488434455-1e7b6b7ea3d9?auto=format&fit=crop&w=1600&q=92"
  },
  6: {
    title: "Celeste",
    description: "لون عنابي عميق ولمعان مصقول يبرزان تصميمًا صغيرًا قوي الحضور، مناسبًا للأمسيات والمناسبات الخاصة.",
    price: "3,700 ر.س",
    image: "https://images.unsplash.com/photo-1584735175315-9d5df23860e6?auto=format&fit=crop&w=1400&q=92"
  }
};

const body = document.body;
const header = document.getElementById("siteHeader");
const menu = document.getElementById("mobileMenu");
const menuBtn = document.getElementById("menuBtn");
const menuClose = document.getElementById("menuClose");
const modal = document.getElementById("productModal");
const modalClose = document.getElementById("modalClose");
const searchPanel = document.getElementById("searchPanel");
const searchBtn = document.getElementById("searchBtn");
const searchClose = document.getElementById("searchClose");
const searchInput = document.getElementById("searchInput");
const searchResult = document.getElementById("searchResult");

window.addEventListener("load", () => {
  setTimeout(() => document.querySelector(".page-loader")?.classList.add("is-hidden"), 650);
});

let previousScroll = window.scrollY;

window.addEventListener("scroll", () => {
  const current = window.scrollY;

  header.classList.toggle("is-scrolled", current > 30);
  header.classList.toggle("is-hidden", current > previousScroll && current > 160);
  previousScroll = current;

  document.querySelectorAll("[data-parallax]").forEach((element) => {
    const strength = Number(element.dataset.parallax || 0.1);
    element.style.transform = `translate3d(0, ${current * strength}px, 0) scale(1.05)`;
  });
}, { passive: true });

const openMenu = () => {
  menu.classList.add("is-open");
  menu.setAttribute("aria-hidden", "false");
  menuBtn.setAttribute("aria-expanded", "true");
  body.classList.add("is-locked");
};

const closeMenu = () => {
  menu.classList.remove("is-open");
  menu.setAttribute("aria-hidden", "true");
  menuBtn.setAttribute("aria-expanded", "false");
  body.classList.remove("is-locked");
};

menuBtn.addEventListener("click", openMenu);
menuClose.addEventListener("click", closeMenu);
menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px" });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
  revealObserver.observe(element);
});

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    document.querySelectorAll(".product-card").forEach((card) => {
      const categories = card.dataset.category.split(" ");
      const visible = filter === "all" || categories.includes(filter);
      card.classList.toggle("is-hidden", !visible);
    });
  });
});

document.querySelectorAll(".quick-view").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    const product = products[card.dataset.id];

    document.getElementById("modalImage").src = product.image;
    document.getElementById("modalImage").alt = product.title;
    document.getElementById("modalTitle").textContent = product.title;
    document.getElementById("modalDescription").textContent = product.description;
    document.getElementById("modalPrice").textContent = product.price;

    modal.showModal();
    body.classList.add("is-locked");
  });
});

const closeModal = () => {
  modal.close();
  body.classList.remove("is-locked");
};

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

searchBtn.addEventListener("click", () => {
  searchPanel.classList.add("is-open");
  searchPanel.setAttribute("aria-hidden", "false");
  body.classList.add("is-locked");
  setTimeout(() => searchInput.focus(), 300);
});

searchClose.addEventListener("click", () => {
  searchPanel.classList.remove("is-open");
  searchPanel.setAttribute("aria-hidden", "true");
  body.classList.remove("is-locked");
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();

  if (!query) {
    searchResult.textContent = "ابدئي بكتابة اسم المنتج.";
    return;
  }

  const match = Object.values(products).find((product) =>
    product.title.toLowerCase().includes(query)
  );

  searchResult.textContent = match
    ? `${match.title} — ${match.price}`
    : "لم نعثر على قطعة بهذا الاسم.";
});

const counters = document.querySelectorAll("[data-count]");
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    const element = entry.target;
    const target = Number(element.dataset.count);
    const duration = 1200;
    const startTime = performance.now();

    const animate = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      element.textContent = Math.floor(target * eased);

      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
    counterObserver.unobserve(element);
  });
}, { threshold: 0.7 });

counters.forEach((counter) => counterObserver.observe(counter));

document.getElementById("newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("email");
  const message = document.getElementById("formMessage");

  if (!email.validity.valid) {
    message.textContent = "يرجى إدخال بريد إلكتروني صحيح.";
    return;
  }

  message.textContent = "تم تسجيل اهتمامك بنجاح. شكرًا لانضمامك إلى عالم ÉLARA.";
  event.target.reset();
});

const finePointer = window.matchMedia("(pointer: fine)").matches;

if (finePointer) {
  const dot = document.querySelector(".cursor--dot");
  const ring = document.querySelector(".cursor--ring");

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.opacity = 1;
    ring.style.opacity = 1;
    dot.style.transform = `translate(${mouseX - 2.5}px, ${mouseY - 2.5}px)`;
  });

  const renderCursor = () => {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    ring.style.transform = `translate(${ringX - 17}px, ${ringY - 17}px)`;
    requestAnimationFrame(renderCursor);
  };

  renderCursor();

  document.querySelectorAll("a, button, input, .product-card").forEach((element) => {
    element.addEventListener("mouseenter", () => ring.classList.add("is-hovering"));
    element.addEventListener("mouseleave", () => ring.classList.remove("is-hovering"));
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;

  if (modal.open) closeModal();
  if (menu.classList.contains("is-open")) closeMenu();

  if (searchPanel.classList.contains("is-open")) {
    searchPanel.classList.remove("is-open");
    searchPanel.setAttribute("aria-hidden", "true");
    body.classList.remove("is-locked");
  }
});


/* =========================================================
   ÉLARA CINEMATIC HERO SLIDER
========================================================= */

(() => {
  const slider = document.querySelector(".hero-slider");
  if (!slider) return;

  const slides = [...slider.querySelectorAll(".hero-slide")];
  const dots = [...slider.querySelectorAll("[data-go]")];
  const previousButton = document.getElementById("heroPrev");
  const nextButton = document.getElementById("heroNext");
  const currentLabel = document.getElementById("heroCurrent");
  const totalLabel = document.getElementById("heroTotal");
  const progress = document.getElementById("heroProgress");

  const AUTOPLAY_DELAY = 6500;
  const TRANSITION_TIME = 1050;

  let activeIndex = 0;
  let autoplayTimer = null;
  let transitionTimer = null;
  let isPaused = false;
  let touchStartX = 0;
  let touchStartY = 0;

  const pad = (value) => String(value).padStart(2, "0");

  totalLabel.textContent = pad(slides.length);

  function restartProgress() {
    progress.classList.remove("is-running");
    progress.style.animation = "none";
    void progress.offsetWidth;
    progress.style.animation = "";
    progress.classList.add("is-running");
  }

  function stopAutoplay() {
    window.clearTimeout(autoplayTimer);
    autoplayTimer = null;
  }

  function scheduleAutoplay() {
    stopAutoplay();
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    autoplayTimer = window.setTimeout(() => {
      goTo(activeIndex + 1, "next");
    }, AUTOPLAY_DELAY);
  }

  function updateInterface() {
    currentLabel.textContent = pad(activeIndex + 1);

    dots.forEach((dot, index) => {
      const selected = index === activeIndex;
      dot.classList.toggle("is-active", selected);
      dot.setAttribute("aria-selected", String(selected));
    });
  }

  function goTo(targetIndex, direction = "next") {
    const normalizedIndex = (targetIndex + slides.length) % slides.length;
    if (normalizedIndex === activeIndex) {
      restartProgress();
      scheduleAutoplay();
      return;
    }

    const previousSlide = slides[activeIndex];
    const nextSlide = slides[normalizedIndex];

    window.clearTimeout(transitionTimer);
    stopAutoplay();

    previousSlide.classList.remove("is-active");
    previousSlide.classList.add("is-leaving");
    previousSlide.setAttribute("aria-hidden", "true");

    nextSlide.dataset.direction = direction;
    nextSlide.classList.add("is-active");
    nextSlide.setAttribute("aria-hidden", "false");

    activeIndex = normalizedIndex;
    updateInterface();
    restartProgress();

    transitionTimer = window.setTimeout(() => {
      slides.forEach((slide, index) => {
        if (index !== activeIndex) slide.classList.remove("is-leaving");
      });
    }, TRANSITION_TIME);

    scheduleAutoplay();
  }

  function pauseSlider() {
    isPaused = true;
    slider.classList.add("is-paused");
    stopAutoplay();
  }

  function resumeSlider() {
    isPaused = false;
    slider.classList.remove("is-paused");
    restartProgress();
    scheduleAutoplay();
  }

  previousButton?.addEventListener("click", () => goTo(activeIndex - 1, "previous"));
  nextButton?.addEventListener("click", () => goTo(activeIndex + 1, "next"));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = Number(dot.dataset.go);
      goTo(index, index > activeIndex ? "next" : "previous");
    });
  });

  slider.addEventListener("mouseenter", pauseSlider);
  slider.addEventListener("mouseleave", resumeSlider);

  slider.addEventListener("focusin", pauseSlider);
  slider.addEventListener("focusout", (event) => {
    if (!slider.contains(event.relatedTarget)) resumeSlider();
  });

  slider.addEventListener("touchstart", (event) => {
    const touch = event.changedTouches[0];
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
  }, { passive: true });

  slider.addEventListener("touchend", (event) => {
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - touchStartX;
    const deltaY = touch.clientY - touchStartY;

    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY)) return;

    if (deltaX < 0) {
      goTo(activeIndex + 1, "next");
    } else {
      goTo(activeIndex - 1, "previous");
    }
  }, { passive: true });

  document.addEventListener("keydown", (event) => {
    const heroVisible = slider.getBoundingClientRect().bottom > 0;
    if (!heroVisible) return;

    if (event.key === "ArrowLeft") goTo(activeIndex + 1, "next");
    if (event.key === "ArrowRight") goTo(activeIndex - 1, "previous");
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pauseSlider();
    } else {
      resumeSlider();
    }
  });

  // Preload the remaining hero images after the first screen is ready.
  window.addEventListener("load", () => {
    slides.slice(1).forEach((slide) => {
      const source = slide.querySelector("img")?.src;
      if (!source) return;
      const image = new Image();
      image.src = source;
    });
  }, { once: true });

  updateInterface();
  restartProgress();
  scheduleAutoplay();
})();
