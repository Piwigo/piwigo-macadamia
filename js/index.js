(function () {
  'use strict';

  function init() {
    var container = document.querySelector('.macadam-albums-container');
    var photos = document.getElementById('thumbnails');
    var button = document.getElementById('toggleLayoutLink');
    var icon = button && button.querySelector('i');
    var configured = document.body.getAttribute('data-macadam-default-layout') === 'list' ? 'list' : 'grid';
    var stored = window.localStorage.getItem('macadam-preferred-layout');
    var layout = stored === 'grid' || stored === 'list' ? stored : configured;

    function applyLayout(value) {
      var isGrid = value === 'grid';
      if (icon) {
        icon.classList.toggle('iconmaca-lines', isGrid);
        icon.classList.toggle('iconmaca-grid', !isGrid);
      }
      if (container) {
        container.classList.toggle('view-grid', isGrid);
        container.classList.toggle('view-list', !isGrid);
      }
      if (photos) {
        photos.classList.toggle('view-grid-thumbnails', isGrid);
        photos.classList.toggle('view-list-thumbnails', !isGrid);
      }
    }

    applyLayout(layout);
    if (button) {
      button.addEventListener('click', function (event) {
        event.preventDefault();
        var next = container && container.classList.contains('view-grid') ? 'list' : 'grid';
        applyLayout(next);
        window.localStorage.setItem('macadam-preferred-layout', next);
      });
    }

    document.querySelectorAll('.macadam-album-card').forEach(function (card) {
      card.addEventListener('click', function (event) {
        if (event.target.closest('a, button, .album-actions-trigger')) return;
        var link = card.querySelector('.macadam-album-thumbs');
        if (link) window.location.href = link.href;
      });
    });

    var trigger = document.querySelector('.js-album-dropdown-trigger');
    var dropdownContainer = trigger && trigger.closest('.dropdown-container');
    var menu = dropdownContainer && dropdownContainer.querySelector('.album-dropdown-menu');
    if (trigger && dropdownContainer && menu) {
      var closeTimer;
      function hideSwitchBoxes() {
        menu.querySelectorAll('.switchBox').forEach(function (switchBox) {
          switchBox.style.display = 'none';
        });
      }

      function closeMenu() {
        menu.classList.remove('show-menu');
        hideSwitchBoxes();
      }

      dropdownContainer.addEventListener('mouseenter', function () {
        window.clearTimeout(closeTimer);
        menu.classList.add('show-menu');
      });
      dropdownContainer.addEventListener('mouseleave', function () {
        closeTimer = window.setTimeout(function () {
          closeMenu();
        }, 250);
      });
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
      });
      document.addEventListener('click', function (event) {
        if (!menu.contains(event.target) && !trigger.contains(event.target)) {
          window.clearTimeout(closeTimer);
          closeMenu();
        }
      });

      menu.querySelectorAll('.dropdown-item-sizes, .dropdown-item-sort').forEach(function (item) {
        var switchBox = item.querySelector('.switchBox');
        if (!switchBox) return;
        var switchBoxCloseTimer;
        item.addEventListener('mouseenter', function () {
          window.clearTimeout(switchBoxCloseTimer);
          hideSwitchBoxes();
          switchBox.style.display = 'block';
        });
        item.addEventListener('mouseleave', function () {
          switchBoxCloseTimer = window.setTimeout(function () {
            switchBox.style.display = 'none';
          }, 100);
        });
      });
    }
  }

  document.addEventListener('DOMContentLoaded', init);
}());
