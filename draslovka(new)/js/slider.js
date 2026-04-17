$(".umap__inner-slider").each(function (index, element) {
  let $slickElement = $(element);
  $slickElement.slick({
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    focusOnSelect: true,
    arrows: false,
    fade: true,
    dots: true,
    appendDots: ".umap__inner-pagination",
    speed: 500,
    autoplay: true,
    autoplaySpeed: 4000,
  });
});
