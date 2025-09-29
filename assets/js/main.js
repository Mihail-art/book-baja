const burger = document.getElementById('burger');
const headerBlock = document.querySelector('.header__block');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    headerBlock.classList.toggle('header__block--active');
});

$(document).ready(function () {
  // Best Slider
  $('.best-slider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: false,
    arrows: true,
    dots: false,
    prevArrow: $('.best-prev'),
    nextArrow: $('.best-next'),
    responsive: [
      {
        breakpoint: 576, // Mobile
        settings: { slidesToShow: 1 }
      },
      {
        breakpoint: 992, // Laptop
        settings: { slidesToShow: 2 }
      }
    ]
  });

  // Luxury Slider
  $('.luxury-slider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    infinite: false,
    arrows: true,
    dots: false,
    prevArrow: $('.luxury-prev'),
    nextArrow: $('.luxury-next'),
    responsive: [
      {
        breakpoint: 576, // Mobile
        settings: { slidesToShow: 1 }
      },
      {
        breakpoint: 992, // Laptop
        settings: { slidesToShow: 2 }
      }
    ]
  });
});