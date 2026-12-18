(function () {
  'use strict';

  function init() {
    var selectors = document.querySelectorAll('.macadam-pagination-selector');

    function closeMenus(except) {
      selectors.forEach(function (selector) {
        var options = selector.querySelector('.macadam-pagination-options');
        var button = selector.querySelector('.macadam-pagination-select');
        if (options && options !== except) {
          options.hidden = true;
          button.setAttribute('aria-expanded', 'false');
        }
      });
    }

    selectors.forEach(function (selector) {
      var button = selector.querySelector('.macadam-pagination-select');
      var options = selector.querySelector('.macadam-pagination-options');
      button.addEventListener('click', function (event) {
        event.stopPropagation();
        var willOpen = options.hidden;
        closeMenus(options);
        options.hidden = !willOpen;
        button.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
      options.addEventListener('click', function (event) {
        event.stopPropagation();
      });
    });

    document.addEventListener('click', function () {
      closeMenus();
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        var openButton = document.querySelector('.macadam-pagination-select[aria-expanded="true"]');
        closeMenus();
        if (openButton) openButton.focus();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', init);
}());
