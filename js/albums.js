(function ($) {
  'use strict';

  function createAlbumCard(category, depth, response) {
    var labels = response.labels;
    var url = category.url || '#';
    var imageCount = Number(category.image_count) || 0;
    var categoryCount = Number(category.category_count) || 0;
    var $wrapper = $('<div class="album-wrapper">').toggleClass('is-sub-album', depth > 0);
    var $card = $('<div class="macadam-album-card">')
      .attr('data-id', category.id)
      .attr('data-parent', category.parent_id || 0);
    if (depth > 0) {
      $card.css({
        marginLeft: (depth * 55) + 'px',
        width: 'calc(100% - ' + (depth * 55) + 'px)',
        background: 'var(--color-variable-5)'
      });
    }

    var $thumbnailsLink = $('<a class="macadam-album-thumbs">').attr('href', url);
    var $mainThumbnail = $('<div class="main-thumb-container">');
    if (category.main_thumbnail_url) {
      $mainThumbnail.append($('<img class="main-thumb" loading="lazy">')
        .attr('src', category.main_thumbnail_url)
        .attr('alt', category.name + ' - ' + labels.display_album));
    } else {
      $mainThumbnail.append($('<div class="no-thumb-placeholder">'));
    }
    var $extraThumbnails = $('<div class="sub-thumbs-container">');
    (category.extra_thumbnail_urls || []).slice(0, 2).forEach(function (thumbnailUrl, index) {
      var $thumbnail = $('<div class="thumb-sub-block">');
      if (thumbnailUrl) {
        $thumbnail = $('<img class="thumb-sub-block" loading="lazy" alt="">')
          .attr('src', thumbnailUrl);
      } else {
        $thumbnail.addClass(index === 0 ? 'sub-orange' : 'sub-beige');
      }
      $extraThumbnails.append($thumbnail);
    });
    while ($extraThumbnails.children().length < 2) {
      var missingIndex = $extraThumbnails.children().length;
      $extraThumbnails.append($('<div class="thumb-sub-block">')
        .addClass(missingIndex === 0 ? 'sub-orange' : 'sub-beige'));
    }
    $thumbnailsLink.append($mainThumbnail, $extraThumbnails);
    $card.append($thumbnailsLink);

    var $infos = $('<div class="macadam-album-infos">');
    var $header = $('<div class="macadam-album-header">');
    var $titleBlock = $('<div>');
    $titleBlock.append($('<h3 class="album-title">')
      .append($('<a>').attr('href', url).text(category.name)));
    var meta = imageCount + ' ' + (imageCount > 1 ? labels.photos : labels.photo);
    if (categoryCount > 0) {
      meta += ', ' + categoryCount + ' ' + (categoryCount > 1 ? labels.albums : labels.album);
    }
    $titleBlock.append($('<span class="album-meta">').text(meta));
    $header.append($titleBlock);

    if (response.share_album_active || response.can_manage) {
      var $actions = $('<div class="album-actions-trigger">')
        .append($('<i class="iconmaca-three-dot">'));
      var $actionMenu = $('<div class="album-dropdown-menu">');
      if (response.share_album_active) {
        var $shareLink = $('<a href="#" class="dropdown-item btn-share-album">')
          .attr('data-has-link', category.share_url ? 'true' : 'false')
          .attr('data-share-url', category.share_url || '');
        $shareLink.append($('<i class="iconmaca-share">'))
          .append($('<span>').text(labels.share_album));
        $actionMenu.append($shareLink);
      }
      if (response.can_manage) {
        var rootUrl = response.root_url;
        var $editLink = $('<a class="dropdown-item btn-edit-album">')
          .attr('href', rootUrl + 'admin.php?page=album-' + category.id);
        $editLink.append($('<i class="iconmaca-edit">'))
          .append($('<span>').text(labels.edit_album));
        var $addLink = $('<a class="dropdown-item btn-add-photos">')
          .attr('href', rootUrl + 'admin.php?page=photos_add&album=' + category.id);
        $addLink.append($('<i class="iconmaca-add">'))
          .append($('<span>').text(labels.add_photos));
        $actionMenu.append($editLink, $addLink);
      }
      $actions.append($actionMenu);
      $header.append($actions);
    }
    $infos.append($header);

    var $descriptionZone = $('<div class="album-description-zone">');
    var $description = $('<p class="album-description">').text(category.description || '');
    if (!category.description) {
      $description.addClass('empty-desc');
    }
    $descriptionZone.append($description);
    $infos.append($descriptionZone);

    if (categoryCount > 0) {
      var $subalbumToggle = $('<a class="album-sub-toggle">').attr('href', url)
        .append($('<i class="iconmaca-arrow-down">'));
      $infos.append($('<div class="album-footer-icon">').append($subalbumToggle));
    }
    $card.append($infos);
    $wrapper.append($card);

    if (categoryCount > 0) {
      $wrapper.append($('<div class="sub-albums-container">')
        .attr('data-category-id', category.id)
        .attr('data-depth', depth + 1));
    }
    return $wrapper;
  }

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
        url: $albums.data('ws-url') || 'ws.php',
        data: {
          format: 'json',
          method: 'macadamia.albums.getSubalbums',
          category_id: $subalbums.data('category-id'),
          depth: $subalbums.data('depth')
        },
        dataType: 'json'
      }).done(function (response) {
        var result = response && response.stat === 'ok' && response.result;
        if (!result || !Array.isArray(result.categories) || !result.labels) {
          $subalbums.text(errorMessage);
          return;
        }
        var depth = Number($subalbums.data('depth')) || 1;
        $subalbums.empty();
        result.categories.forEach(function (category) {
          $subalbums.append(createAlbumCard(category, depth, result));
        });
        $subalbums.data('loaded', true);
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
