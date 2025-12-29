document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const themeToggle = document.getElementById("theme-toggle");
  const menuBtn = document.querySelector(".menu-btn");
  const navMenu = document.querySelector(".nav-menu");

  /* DARK MODE */
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark");
    themeToggle.textContent = "☀️";
  }

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    const isDark = body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
    themeToggle.textContent = isDark ? "☀️" : "🌙";
    loadProfileImages(isDark ? darkImages : lightImages);
  });

  /* MOBILE MENU */
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("show");
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("show");
    });
  });

  /* =========================
     HERO PROFILE SWIPER
  ========================= */
  const profileSwiper = new Swiper(".profile-swiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    loop: true,
    // autoplay removed
    coverflowEffect: {
      rotate: 30,
      stretch: 0,
      depth: 150,
      modifier: 1,
      slideShadows: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  /* HERO IMAGE SETS */
  const lightImages = [
    "images/light1.jpg",
    "images/light2.jpg",
    "images/light3.jpg",
  ];

  const darkImages = [
    "images/dark1.png",
    "images/dark2.png",
    "images/dark3.png",
  ];

  const swiperWrapper = document.getElementById("profileSwiperWrapper");

  function loadProfileImages(images) {
    swiperWrapper.innerHTML = "";
    images.forEach(src => {
      const slide = document.createElement("div");
      slide.className = "swiper-slide";
      slide.innerHTML = `<img src="${src}" />`;
      swiperWrapper.appendChild(slide);
    });
    profileSwiper.update();
  }

  /* INITIAL HERO LOAD */
  loadProfileImages(body.classList.contains("dark") ? darkImages : lightImages);

  /* =========================
     ABOUT SLIDER
  ========================= */
  const aboutSlides = document.querySelectorAll(".about-slider .slide");
  const aboutNextBtn = document.getElementById("nextBtn");
  const aboutPrevBtn = document.getElementById("prevBtn");

  let currentAboutSlide = 0;

  function showAboutSlide(index) {
    aboutSlides.forEach(slide => slide.classList.remove("active"));
    aboutSlides[index].classList.add("active");
  }

  if (aboutNextBtn && aboutPrevBtn) {
    aboutNextBtn.addEventListener("click", () => {
      currentAboutSlide = (currentAboutSlide + 1) % aboutSlides.length;
      showAboutSlide(currentAboutSlide);
    });

    aboutPrevBtn.addEventListener("click", () => {
      currentAboutSlide = (currentAboutSlide - 1 + aboutSlides.length) % aboutSlides.length;
      showAboutSlide(currentAboutSlide);
    });
  }

  /* INITIAL SHOW ABOUT SLIDE */
  showAboutSlide(currentAboutSlide);

  /* =========================
     SKILLS SWIPER
  ========================= */
  const skillsSwiper = new Swiper(".skills-swiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    coverflowEffect: { rotate: 30, stretch: 0, depth: 200, modifier: 1, slideShadows: true },
    pagination: { el: ".swiper-pagination", clickable: true },
    navigation: { nextEl: ".skills-next", prevEl: ".skills-prev" }, // unique navigation
  });

  /* =========================
     PROJECTS CAROUSEL
  ========================= */
  const projectTrack = document.querySelector(".projects-track");
  const projectSlides = document.querySelectorAll(".project-slide");
  const projectNextBtn = document.querySelector(".carousel-btn.next");
  const projectPrevBtn = document.querySelector(".carousel-btn.prev");

  let currentProjectIndex = 0;

  function updateProjectCarousel() {
    projectTrack.style.transform = `translateX(-${currentProjectIndex * 100}%)`;
  }

  if (projectTrack && projectSlides.length > 0) {
    projectNextBtn.addEventListener("click", () => {
      currentProjectIndex = (currentProjectIndex + 1) % projectSlides.length;
      updateProjectCarousel();
    });

    projectPrevBtn.addEventListener("click", () => {
      currentProjectIndex = (currentProjectIndex - 1 + projectSlides.length) % projectSlides.length;
      updateProjectCarousel();
    });
  }
});
