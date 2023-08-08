/*
=====================
JS Table of Conttent 
=====================
01. Mobile Menu 
02. Hero Slider 
03. Testimonial Slider 
04. AOS Animation

*/

(function ($) {
  "use strict";


  /*
------------------------  
01. Preloader
--------------------------
*/
$(window).on('load', function () {
  var preLoder = $(".preloader");
  preLoder.fadeOut(10);
});


 /*
  ------------------------  
  01. Mobile Menu 
  --------------------------
  */
  $(".mobile-toggle").on("click", function () {
    $(this).toggleClass("open");
    $(".toggle-menu-class").toggleClass("mobile-device-active");
  });
  $(".toggle").on("click", function () {
    if ($(this).text().includes("-")) {
      $(this).text("+")
    } else {
      $(this).text("-")
    }
    $(this).parent().siblings(".submenu").slideToggle();
  });

   /*
  ------------------------  
  02. Hero Slider 
  --------------------------
  */

  if ($('.hero-area').length > 0) {
    $('.hero-slider').slick({
      autoplay:false,
      autoplaySpeed: 2000,
      infinite: true,
      speed: 500,
      fade: true,
      cssEase: 'linear',
      slidesToShow: 1,
      arrows:true,
      dots: false,
      prevArrow: $('.slider-next'),
      nextArrow: $('.slider-prev'),
      draggable: true,
      focusOnSelect:false,
      responsive: [{
          breakpoint: 1280, 
          settings: {
            slidesToShow: 1
          }
        },
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 1
          }
        },
        {
          breakpoint: 640,
          settings: {
            slidesToShow: 1
          }
        }
      ]
    });
       
  }

   /*
  ------------------------  
  03. Testimonial Slider 
  --------------------------
  */
  if ($('.testimonial-area').length > 0) {
    $('.testimonial-main-slider').slick({
      autoplay:false,
      autoplaySpeed: 2000,
      infinite: true,
      speed: 500,
      cssEase: 'linear',
      slidesToShow: 2,
      arrows:false,
      dots: true,
      prevArrow: $('.slider-next'),
      nextArrow: $('.slider-prev'),
      draggable: true,
      focusOnSelect:false,
      responsive: [{
          breakpoint: 1280, 
          settings: {
            slidesToShow: 2
          }
        },
        {
          breakpoint: 1024,
          settings: {
            slidesToShow: 2
          }
        },
        {
          breakpoint: 640,
          settings: {
            slidesToShow: 1
          }
        }
      ]
    });
       
  }


      /*
  ------------------------  
  04. AOS Animation
  --------------------------
  */
  AOS.init({ 
    offset: 50,
    delay: 0,
    duration: 800,
    easing: 'ease-in-out',
    debounceDelay: 20,
    throttleDelay: 50,
    once: true,
    mirror: false,
    anchorPlacement: 'top-bottom',
  });

}(jQuery));