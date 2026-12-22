(function ($) {
  'use strict';
  $(function () {
    $(document).on('click', '.album-sub-toggle', function (event) {
      event.preventDefault();
      event.stopPropagation();
      var $toggle = $(this);
      var $wrapper = $(this).closest('.album-wrapper');
      var $subalbums = $wrapper.children('.sub-albums-container');
      var isOpening = !$toggle.hasClass('open');
      $toggle.toggleClass('open', isOpening);

      if ($subalbums.data('loaded')) {
        if (isOpening && !$subalbums.data('initial-delay-pending')) {
          $subalbums.stop(true, true).slideDown(250);
        } else if (!isOpening) {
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

      var $albums = $wrapper.closest('.macadam-albums-container');
      var errorMessage = $albums.data('load-error') || 'Unable to load subalbums';
      var delayElapsed = !!$subalbums.data('request-made');
      var requestFinished = false;
      var opened = false;

      function openWhenReady() {
        if (opened || !delayElapsed || !requestFinished) {
          return;
        }
        opened = true;
        $subalbums.data('initial-delay-pending', false);
        if ($toggle.hasClass('open')) {
          $subalbums.stop(true, true).slideDown(250);
        }
      }

      $subalbums.data('loading', true).html('<div class="sub-albums-loading">Loading...</div>');
      if (!delayElapsed) {
        $subalbums.data('initial-delay-pending', true);
        window.setTimeout(function () {
          delayElapsed = true;
          openWhenReady();
        }, 200);
      }
      $subalbums.data('request-made', true);

      $.ajax({
        url: 'index.php',
        data: {
          macadam_ajax_subalbums: $subalbums.data('category-id'),
          depth: $subalbums.data('depth')
        },
        dataType: 'html'
      }).done(function (html) {
        $subalbums.html(html).data('loaded', true);
      }).fail(function () {
        $subalbums.text(errorMessage);
      }).always(function () {
        $subalbums.data('loading', false);
        requestFinished = true;
        openWhenReady();
      });
    });
    $(document).on('click', '.album-actions-trigger', function (event) {
      event.stopPropagation();
      var $menu = $(this).children('.album-dropdown-menu');
      $('.album-dropdown-menu').not($menu).removeClass('is-active');
      $menu.toggleClass('is-active');
    });
    $(document).on('click', function () {
      $('.album-dropdown-menu').removeClass('is-active');
    });
    $(document).on('click', '.album-dropdown-menu .dropdown-item', function (event) {
      var $item = $(this);
      if ($item.hasClass('btn-add-photos') || $item.hasClass('btn-edit-album') || $item.hasClass('btn-slideshow')) {
        event.stopPropagation();
        $('.album-dropdown-menu').removeClass('is-active');
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      if ($item.hasClass('btn-share-album')) {
        var url = $item.data('share-url');
        if ($item.data('has-link') && url) {
          navigator.clipboard.writeText(url).then(function () {
            window.alert('Share link copied to the clipboard!');
          });
        } else {
          window.location.href = 'admin.php?page=plugin-ShareAlbum-albums';
        }
      }
      $('.album-dropdown-menu').removeClass('is-active');
    });
  });
}(window.jQuery));
