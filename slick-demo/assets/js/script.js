$(document).ready(function() {
  $('.gallery').slick({
    dots: false,
    infinite: true,
    speed: 500,
    fade: true,
    slide: 'div',
    autoplay: true,
    autoplaySpeed: 5000,
    useAutoplayToggleButton: true,
    cssEase: 'linear'
  });
});