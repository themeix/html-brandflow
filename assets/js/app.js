/*
=====================
JS Table of Conttent 
=====================
01.  Dark + Light Mode
02. AOS Animation
03. Mobile Menu 
04. Load More
05. Current Date
06. Pricing

*/

(function ($) {
  "use strict";

 /*
  ------------------------  
  03. Mobile Menu 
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
  02. AOS Animation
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


 /*--------------------
    * Isotope
    ----------------------*/
    ALX.MasoNry = function () {
      var portfolioWork = $('.portfolio-content');
        $(portfolioWork).isotope({
            resizable: false,
            itemSelector: '.portfolio-item',
            layoutMode: 'masonry',
            filter: '*'
          });
          //Filtering items on portfolio.html
          var portfolioFilter = $('.filter li');
          // filter items on button click
          $(portfolioFilter).on( 'click', function() {
            var filterValue = $(this).attr('data-filter');
            portfolioWork.isotope({ filter: filterValue });
          });
          //Add/remove class on filter list
          $(portfolioFilter).on( 'click', function() {
            $(this).addClass('active').siblings().removeClass('active');
          });
    }




}(jQuery));