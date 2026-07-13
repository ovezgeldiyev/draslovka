var historySlider = new Swiper(".history__inner-slider", {
  slidesPerView: 1.35,
  spaceBetween: 40,
  loop: false,
  speed: 600,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    540: {
      slidesPerView: 1.5,
    },
    750: {
      slidesPerView: 2.6,
    },
    930: {
      slidesPerView: 3.4,
    },
    1180: {
      slidesPerView: 4.05,
    },
  },
});
var newsSlider = new Swiper(".news__inner-slider", {
  slidesPerView: 1.09,
  spaceBetween: 16,
  loop: false,
  speed: 600,
  breakpoints: {
    650: {
      slidesPerView: 2,
      spaceBetween: 16,
    },
    750: {
      slidesPerView: 2.5,
      spaceBetween: 16,
    },
    930: {
      slidesPerView: 3,
      spaceBetween: 24,
    },
  },
});
var exploreSlider = new Swiper(".explore__inner-slider", {
  slidesPerView: 1.3,
  spaceBetween: 16,
  loop: false,
  speed: 600,
  breakpoints: {
    540: {
      slidesPerView: 2,
      spaceBetween: 24,
    },
    840: {
      slidesPerView: 3,
      spaceBetween: 24,
    },
    1080: {
      slidesPerView: 4,
      spaceBetween: 24,
    },
  },
});
var mineralsSlider = new Swiper(".minerals__inner-slider", {
  slidesPerView: 2,
  spaceBetween: 12,
  loop: true,
  speed: 600,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    540: {
      slidesPerView: 3,
      spaceBetween: 16,
    },
    750: {
      slidesPerView: 4,
      spaceBetween: 16,
    },
    930: {
      slidesPerView: 5,
      spaceBetween: 16,
    },
    1024: {
      slidesPerView: 6,
      spaceBetween: 16,
    },
  },
});
const heroProcess = document.getElementById("heroProcess");

if (heroProcess) {
  const heroBg = document.querySelector(".hero__bg");

  const processSlider = new Swiper(".heroProcess__slider", {
    slidesPerView: 1,
    loop: true,
    speed: 700,

    effect: "fade",
    fadeEffect: {
      crossFade: true,
    },

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    on: {
      init(swiper) {
        if (!heroBg) return;

        updateHeroBg(swiper.realIndex);
      },

      slideChange(swiper) {
        if (!heroBg) return;

        updateHeroBg(swiper.realIndex);
      },
    },
  });
  function updateHeroBg(index) {
    const images = document.querySelectorAll(".hero__bg img");

    images.forEach((img) => img.classList.remove("active"));

    if (images[index]) {
      images[index].classList.add("active");
    }
  }
}
const optimize = document.getElementById("optimize");

if (optimize) {
  const optimizePoints = document.querySelectorAll(
    ".optimize__inner-items span",
  );

  const wrapper = document.querySelector(".optimize__inner-wrapper");

  function updateWrapper(index) {
    wrapper.classList.remove("show");

    setTimeout(() => {
      wrapper.className = "optimize__inner-wrapper";
      wrapper.classList.add(`pos-${index + 1}`);

      requestAnimationFrame(() => {
        wrapper.classList.add("show");
      });
    }, 120);
  }
  function updateOptimize(index) {
    optimizePoints.forEach((point) => {
      point.classList.remove("active");
    });

    optimizePoints[index].classList.add("active");
    updateWrapper(index);
  }

  const optimizeSlider = new Swiper(".optimize__inner-slider", {
    slidesPerView: 1.15,
    spaceBetween: 16,
    loop: true,
    speed: 600,

    effect: "slide",
    allowTouchMove: true,

    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },

    breakpoints: {
      540: {
        slidesPerView: 2,
        speed: 600,
      },

      930: {
        slidesPerView: 1,
        speed: 0,
        allowTouchMove: false,
      },
    },

    on: {
      init(swiper) {
        updateOptimize(swiper.realIndex);
      },

      slideChange(swiper) {
        updateOptimize(swiper.realIndex);
      },
    },
  });

  optimizePoints.forEach((point, index) => {
    point.addEventListener("click", () => {
      optimizeSlider.slideToLoop(index);
    });
  });
}
