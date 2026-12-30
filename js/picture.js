(function ($) {
  'use strict';
  function init() {
    var root = document.querySelector('.macadam-picture-container');
    if (!root) return;
    var dropdownTrigger = document.querySelector('.js-picture-dropdown-trigger');
    var dropdownMenu = document.querySelector('.album-dropdown-menu');
    var dropdownContainer = dropdownMenu && dropdownMenu.parentElement;
    var image = document.getElementById('theMainImage');
    var display = document.querySelector('.macadam-photo-display');
    var cookiePath = root.getAttribute('data-macadam-base-path') || '/';
    var rootUrl = root.getAttribute('data-root-url') || '';

    var openRatingForm = document.getElementById('openRatingForm');
    var interactiveRatingForm = document.getElementById('interactiveRateForm');
    var interactiveRatingValue = document.getElementById('interactiveRateValue');
    var interactiveRatingStars = interactiveRatingForm && interactiveRatingForm.querySelectorAll('.interactive-rating-star');
    var currentRating = interactiveRatingForm ? Number(interactiveRatingForm.getAttribute('data-user-rating')) || 0 : 0;
    var selectedRating = 0;

    function renderRating(rating) {
      if (!interactiveRatingStars) return;
      interactiveRatingStars.forEach(function (star, index) {
        var starRating = index + 1;
        var icon = star.querySelector('i');
        var className = starRating <= rating ? 'iconmaca-star-1' : 'iconmaca-star-empty';
        icon.className = className;
      });
    }

    if (openRatingForm && interactiveRatingForm) {
      openRatingForm.addEventListener('click', function () {
        openRatingForm.style.display = 'none';
        interactiveRatingForm.style.display = 'flex';
        selectedRating = currentRating;
        interactiveRatingValue.value = selectedRating || '';
        renderRating(selectedRating);
      });

      interactiveRatingStars.forEach(function (star) {
        star.addEventListener('mouseenter', function (event) {
          renderRating(Number(star.dataset.rating));
        });
        star.addEventListener('mouseleave', function () {
          renderRating(selectedRating);
        });
        star.addEventListener('click', function () {
          selectedRating = Number(star.dataset.rating);
          interactiveRatingValue.value = selectedRating;
          renderRating(selectedRating);
        });
      });

      interactiveRatingForm.addEventListener('mouseleave', function () {
        renderRating(selectedRating);
      });

      interactiveRatingForm.querySelector('.interactive-rating-close').addEventListener('click', function () {
        interactiveRatingForm.style.display = 'none';
        openRatingForm.style.display = '';
      });

      interactiveRatingForm.addEventListener('submit', function (event) {
        if (!selectedRating) {
          event.preventDefault();
          interactiveRatingForm.style.display = 'none';
          openRatingForm.style.display = '';
        }
      });
    }

    function hideSwitchBoxes() {
      dropdownMenu.querySelectorAll('.switchBox').forEach(function (switchBox) {
        switchBox.style.display = 'none';
      });
    }

    if (dropdownTrigger && dropdownMenu) {
      var dropdownCloseTimer;
      dropdownContainer.addEventListener('mouseenter', function () {
        window.clearTimeout(dropdownCloseTimer);
        dropdownMenu.classList.add('show-menu');
      });
      dropdownContainer.addEventListener('mouseleave', function () {
        dropdownCloseTimer = window.setTimeout(function () {
          dropdownMenu.classList.remove('show-menu');
          hideSwitchBoxes();
        }, 250);
      });

      dropdownTrigger.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        dropdownMenu.classList.add('show-menu');
      });
      document.addEventListener('click', function (event) {
        if (!dropdownMenu.contains(event.target) && !dropdownTrigger.contains(event.target)) {
          dropdownMenu.classList.remove('show-menu');
          hideSwitchBoxes();
        }
      });
    }

    document.querySelectorAll('.macadam-picture-container .has-switchbox, .macadam-picture-container .resettable-box').forEach(function (item) {
      var switchBox = item.querySelector('.switchBox');
      if (!switchBox) return;
      var closeTimer;
      item.addEventListener('mouseenter', function () {
        window.clearTimeout(closeTimer);
        hideSwitchBoxes();
        switchBox.style.display = 'block';
      });
      item.addEventListener('mouseleave', function () {
        closeTimer = window.setTimeout(function () {
          switchBox.style.display = 'none';
        }, 100);
      });
    });

    var links = Array.from(document.querySelectorAll('.macadam-derivative-link'));
    var sizes = links.map(function (link) {
      return { type: link.dataset.type, save: link.dataset.save, url: link.dataset.url,
        width: Number(link.dataset.width), height: Number(link.dataset.height) };
    }).sort(function (a, b) { return a.width - b.width; });
    var base = null;

    function shownWidth() {
      return Math.floor(Math.min(base.width, display.clientWidth,
        window.innerHeight * 0.8 * base.width / base.height));
    }

    function scaleImageMap() {
      if (!image.useMap || !image.naturalWidth) return;
      var map = document.querySelector('map[name="' + image.useMap.slice(1) + '"]');
      if (!map) return;
      var ratio = image.clientWidth / image.naturalWidth;
      map.querySelectorAll('area').forEach(function (area) {
        if (!area.dataset.coords) area.dataset.coords = area.getAttribute('coords');
        area.coords = area.dataset.coords.split(',').map(function (value) {
          return Math.round(value * ratio);
        }).join(',');
      });
    }

    function applyWidth() {
      if (!base) return;
      var served;
      if (document.fullscreenElement) {
        image.style.removeProperty('width');
        served = sizes[sizes.length - 1];
      } else {
        var width = shownWidth();
        image.style.setProperty('width', width + 'px', 'important');
        var needed = width * (window.devicePixelRatio || 1);
        served = sizes.find(function (s) { return s.width >= needed - 1; }) || sizes[sizes.length - 1];
      }
      image.useMap = '#map' + served.type;
      if (image.getAttribute('src') !== served.url) {
        image.removeAttribute('data-src');
        image.src = served.url;
      }
      scaleImageMap();
    }

    function show(choice) {
      base = choice;
      image.removeAttribute('width');
      image.removeAttribute('height');
      image.removeAttribute('data-src');
      applyWidth();
      document.querySelectorAll('#derivativeSwitchBox .switchCheck').forEach(function (item) {
        item.style.visibility = item.id === 'derivativeChecked' + base.type ? 'visible' : 'hidden';
      });
    }

    if (image && display && sizes.length) {
      image.addEventListener('load', scaleImageMap);
      window.addEventListener('resize', applyWidth);
      document.addEventListener('fullscreenchange', applyWidth);

      links.forEach(function (link) {
        link.addEventListener('click', function (event) {
          event.preventDefault();
          document.cookie = 'picture_deriv=' + link.dataset.save + ';path=' + cookiePath;
          show(sizes.find(function (s) { return s.type === link.dataset.type; }));
        });
      });

      var checked = sizes.find(function (s) {
        var mark = document.getElementById('derivativeChecked' + s.type);
        return mark && mark.style.visibility !== 'hidden';
      });
      var fitting = sizes.filter(function (s) {
        return s.width <= display.clientWidth && s.height <= window.innerHeight * 0.8;
      }).pop() || sizes[0];

      if (document.cookie.indexOf('picture_deriv=') === -1 &&
          document.cookie.indexOf('macadam_auto_derivative=1') === -1) {
        document.cookie = 'picture_deriv=' + fitting.save + ';path=' + cookiePath;
        document.cookie = 'macadam_auto_derivative=1;path=' + cookiePath;
        show(fitting);
      } else {
        show(checked || fitting);
      }
    }

    var caddie = document.querySelector('.js-add-to-caddie');
    if (caddie) caddie.addEventListener('click', function (event) {
      event.preventDefault();
      if (caddie.disabled || typeof window.PwgWS !== 'function') return;
      caddie.disabled = true;
      new window.PwgWS(rootUrl).callService('pwg.caddie.add', { image_id: caddie.dataset.imageId }, {
        onFailure: function (number, text) { window.alert(number + ' ' + text); window.location = caddie.href; },
        onSuccess: function () { caddie.disabled = false; }
      });
    });
  }
  document.addEventListener('DOMContentLoaded', init);
}(window.jQuery));
