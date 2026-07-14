// fixed bg start
gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

mm.add("(max-width: 540px)", () => {
  const triggers = [];

  document.querySelectorAll(".fixedbgSec").forEach((section) => {
    const bg = section.querySelector(".fixedbg");

    if (!bg) return;

    const st = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      pin: bg,
      pinSpacing: false,
      invalidateOnRefresh: true,

      onEnter: () => {
        gsap.set(bg, { height: "100vh" });
      },

      onLeave: () => {
        gsap.set(bg, { clearProps: "height" });
      },

      onEnterBack: () => {
        gsap.set(bg, { height: "100vh" });
      },

      onLeaveBack: () => {
        gsap.set(bg, { clearProps: "height" });
      },
    });

    triggers.push(st);
  });

  return () => {
    triggers.forEach((st) => st.kill());

    document.querySelectorAll(".fixedbg").forEach((bg) => {
      gsap.set(bg, {
        clearProps: "height",
      });
    });
  };
});

let resizeTimer;

window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);

  resizeTimer = setTimeout(() => {
    ScrollTrigger.refresh();
  }, 250);
});
// fixed bg end

// hero parallax
gsap.to(".hero__bg video, .hero__bg img", {
  yPercent: 40,
  ease: "none",
  scrollTrigger: {
    trigger: ".hero",
    start: "top top",
    end: "bottom top",
    scrub: true,
  },
});
const sustain = document.getElementById("sustain");
if (sustain) {
  // sustain parallax
  gsap.to(".sustain__bg img", {
    yPercent: 20,
    ease: "none",
    scrollTrigger: {
      trigger: ".sustain",
      start: "top bottom",
      end: "bottom top",
      scrub: true,
    },
  });
}
