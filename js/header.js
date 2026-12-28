(function ($) {
  'use strict';
  function init() {
    var overlay = document.querySelector('.mobile-menu-overlay');
    function closeAll() {
      document.querySelectorAll('.sidebar-dropdown-container.mobile-active').forEach(function (item) {
        item.classList.remove('mobile-active');
      });
      document.querySelectorAll('.macadam-mobile-nav [data-mobile-menu]').forEach(function (button) {
        button.setAttribute('aria-expanded', 'false');
      });
      if (overlay) overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
    if (overlay) overlay.addEventListener('click', closeAll);
    document.querySelectorAll('.macadam-mobile-nav [data-mobile-menu]').forEach(function (button) {
      button.addEventListener('click', function () {
        var menuName = button.getAttribute('data-mobile-menu');
        var container = document.querySelector('.sidebar-dropdown-container[data-mobile-menu="' + menuName + '"]');
        var toggle = container && container.querySelector('.sidebar-icon-link-drop');
        if (!toggle) return;
        toggle.click();
        button.setAttribute('aria-expanded', container.classList.contains('mobile-active') ? 'true' : 'false');
      });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 768) closeAll();
    });
    document.querySelectorAll('.sidebar-dropdown-container').forEach(function (container) {
      var menu = container.querySelector('.sidebar-dropdown-menu');
      if (menu) {
        container.addEventListener('mouseenter', function () {
          window.clearTimeout(container._macadamDropdownCloseTimeout);
          if (window.innerWidth > 768) {
            document.querySelectorAll('.sidebar-dropdown-container.is-open').forEach(function (openContainer) {
              if (openContainer !== container) {
                window.clearTimeout(openContainer._macadamDropdownCloseTimeout);
                openContainer.classList.remove('is-open');
              }
            });
            menu.style.top = container.getBoundingClientRect().top - 21 + 'px';
            container.classList.add('is-open');
          }
        });
        container.addEventListener('mouseleave', function () {
          container._macadamDropdownCloseTimeout = window.setTimeout(function () {
            container.classList.remove('is-open');
            container._macadamDropdownCloseTimeout = null;
          }, 250);
        });
        var toggle = container.querySelector('.sidebar-icon-link-drop');
        if (toggle) toggle.addEventListener('click', function (event) {
          if (window.innerWidth <= 768) {
            event.preventDefault();
            if (container.classList.contains('mobile-active')) return closeAll();
            closeAll();
            container.classList.add('mobile-active');
            if (overlay) overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
          }
        });
        var close = container.querySelector('.mobile-close-btn');
        if (close) close.addEventListener('click', function (event) {
          event.preventDefault();
          event.stopPropagation();
          closeAll();
        });
      }
    });
  }
  document.addEventListener('DOMContentLoaded', init);
  $(function () {
    $('.sidebar-dropdown-menu').on('click', '.album-toggle', function (event) {
      event.preventDefault();
      event.stopPropagation();
      var $toggle = $(this);
      var $subalbums = $toggle.closest('li').children('.sub-album-list');
      var isOpening = !$toggle.hasClass('open');
      $toggle.toggleClass('open', isOpening);

      if (!$subalbums.length) {
        return;
      }

      if ($subalbums.data('loaded')) {
        if (isOpening) {
          $subalbums.stop(true, true).slideDown(250);
        } else {
          $subalbums.stop(true, true).slideUp(250);
        }
        return;
      }

      if (!isOpening) {
        $subalbums.stop(true, true).slideUp(250);
        return;
      }

      if ($subalbums.data('loading')) {
        return;
      }

      var $menu = $toggle.closest('.sidebar-dropdown-menu');
      var wsUrl = $menu.data('ws-url') || 'ws.php';
      var errorMessage = $menu.data('load-error') || 'Unable to load subalbums';
      var loadingMessage = $menu.data('load-message') || 'Loading subalbums';
      var categoryId = $subalbums.data('category-id');
      var depth = Number($subalbums.data('depth')) || 1;
      var $statusRow = $('<li><div class="album-item-row"></div></li>');
      $statusRow.find('.album-item-row').text(loadingMessage);
      $subalbums.data('loading', true).empty().append($statusRow);

      $.ajax({
        url: wsUrl,
        data: {
          format: 'json',
          method: 'pwg.categories.getList',
          cat_id: categoryId,
          recursive: false
        },
        dataType: 'json'
      }).done(function (response) {
        var categories = response && response.stat === 'ok' &&
          response.result && response.result.categories;
        if (!Array.isArray(categories)) {
          categories = null;
        }

        if (categories) {
          $subalbums.empty();
          categories.forEach(function (category) {
            if (String(category.id) === String(categoryId)) {
              return;
            }

            var imageCount = Number(category.nb_images) || 0;
            var categoryCount = Number(category.nb_categories) || 0;
            var $item = $('<li>');
            var $row = $('<div class="album-item-row">').css('padding-left', (depth * 30 + 20) + 'px');
            var $toggleIcon = $('<i class="iconmaca-arrow-right">');
            var $toggle = $('<span>').addClass(categoryCount > 0 ? 'album-toggle' : 'album-toggle-disabled')
              .append($toggleIcon);
            var $link = $('<a>').attr('href', category.url).text(category.name);
            var $counts = $('<div class="album-counts">');

            $row.append($toggle, $link);
            if (imageCount > 0) {
              $counts.append($('<span class="album-count">').text(imageCount)
                .append($('<i class="iconmaca-picture">')));
            }
            if (categoryCount > 0) {
              $counts.append($('<span class="album-count">').text(categoryCount)
                .append($('<i class="iconmaca-folder">')));
            }
            $row.append($counts);
            $item.append($row);

            if (categoryCount > 0) {
              $item.append($('<ul class="sub-album-list">')
                .attr('data-category-id', category.id)
                .attr('data-depth', depth + 1));
            }
            $subalbums.append($item);
          });
          $subalbums.data('loaded', true);
        } else {
          var $errorRow = $('<li><div class="album-item-row"></div></li>');
          $errorRow.find('.album-item-row').text(errorMessage);
          $subalbums.empty().append($errorRow);
        }

        if ($toggle.hasClass('open')) {
          $subalbums.stop(true, true).slideDown(250);
        }
      }).fail(function () {
        var $errorRow = $('<li><div class="album-item-row"></div></li>');
        $errorRow.find('.album-item-row').text(errorMessage);
        $subalbums.empty().append($errorRow);
        if ($toggle.hasClass('open')) {
          $subalbums.stop(true, true).slideDown(250);
        }
      }).always(function () {
        $subalbums.data('loading', false);
      });
    });
  });
}(window.jQuery));
