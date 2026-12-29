/**
* Template Name: iPortfolio - v1.2.1
* Template URL: https://bootstrapmade.com/iportfolio-bootstrap-portfolio-websites-template/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
!(function($) {
  "use strict";

  // Hero typed
  if ($('.typed').length && typeof window.Typed === 'function') {
    var raw_items = $(".typed").attr('data-typed-items') || '';
    var typed_strings = raw_items
      .split(',')
      .map(function(s) { return s.trim(); })
      .filter(Boolean);
    if (typed_strings.length) {
      new Typed('.typed', {
        strings: typed_strings,
        loop: true,
        typeSpeed: 100,
        backSpeed: 50,
        backDelay: 2000
      });
    }
  }

  function setMobileNavState(isOpen) {
    $('body').toggleClass('mobile-nav-active', isOpen);
    $('.mobile-nav-toggle').attr('aria-expanded', isOpen ? 'true' : 'false');
    $('.mobile-nav-toggle i')
      .toggleClass('icofont-close', isOpen)
      .toggleClass('icofont-navigation-menu', !isOpen);
  }

  // Smooth scroll for the navigation menu and links with .scrollto classes
  $(document).on('click', '.nav-menu a, .scrollto', function(e) {
    if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
      if (!this.hash) return;
      var target = $(this.hash);
      if (target.length) {
        e.preventDefault();
        var scrollto = target.offset().top;

        $('html, body').animate({
          scrollTop: scrollto
        }, 1500, 'easeInOutExpo');

        if ($(this).parents('.nav-menu, .mobile-nav').length) {
          $('.nav-menu .active, .mobile-nav .active').removeClass('active');
          $(this).closest('li').addClass('active');
        }

        if ($('body').hasClass('mobile-nav-active')) {
          setMobileNavState(false);
        }
        return false;
      }
    }
  });

  $(document).on('click', '.mobile-nav-toggle', function() {
    setMobileNavState(!$('body').hasClass('mobile-nav-active'));
  });

  $(document).on('click', function(e) {
    var container = $(".mobile-nav-toggle, #header");
    if (!container.is(e.target) && container.has(e.target).length === 0) {
      if ($('body').hasClass('mobile-nav-active')) {
        setMobileNavState(false);
      }
    }
  });

  // Navigation active state on scroll
  var nav_sections = $('section');
  var main_nav = $('.nav-menu, #mobile-nav');

  $(window).on('scroll', function() {
    var cur_pos = $(this).scrollTop() + 10;

    if (cur_pos < 200) {
      main_nav.find('li').removeClass('active');
      $(".nav-menu ul:first li:first").addClass('active');
      return;
    }

    nav_sections.each(function() {
      var top = $(this).offset().top,
        bottom = top + $(this).outerHeight();

      if (cur_pos >= top && cur_pos <= bottom) {
        main_nav.find('li').removeClass('active');
        main_nav.find('a[href="#' + $(this).attr('id') + '"]').parent('li').addClass('active');
      }
    });
  });

  // Back to top button
  $(window).on('scroll', function() {
    if ($(this).scrollTop() > 100) {
      $('.back-to-top').fadeIn('slow');
    } else {
      $('.back-to-top').fadeOut('slow');
    }
  });

  $('.back-to-top').on('click', function() {
    $('html, body').animate({
      scrollTop: 0
    }, 1500, 'easeInOutExpo');
    return false;
  });

  // jQuery counterUp (guarded in case vendor script is omitted)
  if ($('[data-toggle="counter-up"]').length && typeof $.fn.counterUp === 'function') {
    $('[data-toggle="counter-up"]').counterUp({
      delay: 10,
      time: 1000
    });
  }

  // Skills section
  if ($('.skills-content').length && typeof $.fn.waypoint === 'function') {
    $('.skills-content').waypoint(function() {
      $('.progress .progress-bar').each(function() {
        $(this).css("width", $(this).attr("aria-valuenow") + '%');
      });
    }, {
      offset: '80%'
    });
  }

  // Portfolio isotope and filter (guarded in case vendor script is omitted)
  $(window).on('load', function() {
    if ($('.portfolio-container').length && typeof $.fn.isotope === 'function') {
      var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
      });

      $('#portfolio-flters li').on('click', function() {
        $("#portfolio-flters li").removeClass('filter-active');
        $(this).addClass('filter-active');

        portfolioIsotope.isotope({
          filter: $(this).data('filter')
        });
      });
    }

    if ($('.venobox').length && typeof $.fn.venobox === 'function') {
      $('.venobox').venobox();
    }
  });

  // Testimonials / Gallery carousel (uses the Owl Carousel library)
  if ($(".testimonials-carousel").length && typeof $.fn.owlCarousel === 'function') {
    $(".testimonials-carousel").owlCarousel({
      autoplay: true,
      dots: true,
      loop: true,
      responsive: {
        0: {
          items: 1
        },
        768: {
          items: 2
        },
        900: {
          items: 3
        }
      }
    });
  }

  // Portfolio details carousel
  if ($(".portfolio-details-carousel").length && typeof $.fn.owlCarousel === 'function') {
    $(".portfolio-details-carousel").owlCarousel({
      autoplay: true,
      dots: true,
      loop: true,
      items: 1
    });
  }

  // Init AOS
  if (typeof window.AOS !== 'undefined' && typeof window.AOS.init === 'function') {
    AOS.init({
      duration: 1000,
      easing: "ease-in-out-back"
    });
  }

})(jQuery);