// gsap
//   .timeline({
//     scrollTrigger: {
//       trigger: ".uarticle__inner-row.first",
//       start: "bottom bottom",
//       end: "bottom top",
//       scrub: 0,
//     },
//   })
//   .fromTo(".uarticleImage.first", { y: "0", marginTop:"0" }, { y: "10%", marginTop:"auto" }, 0);
//   gsap
//   .timeline({
//     scrollTrigger: {
//       trigger: ".uarticle__inner-row.second",
//       start: "bottom bottom",
//       end: "bottom top",
//       scrub: 0,
//     },
//   })
//   .fromTo(".uarticleImage.second", { y: "0", marginTop:"0" }, { y: "10%", marginTop:"auto" }, 0);

const uhero = document.getElementById("uhero");
if (uhero) {
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".uhero",
        start: "top top",
        end: "bottom top",
        scrub: 0,
      },
    })
    .fromTo(".uhero__shape", { y: "0" }, { y: "-50%" }, 0.2);
}
