(function () {
  'use strict';

  function init() {
    var slideshow = document.querySelector('.macadam-slideshow');
    if (!slideshow) return;

    var autoplayButton = slideshow.querySelector('.macadam-slideshow-autoplay');
    var zoomButton = slideshow.querySelector('.macadam-slideshow-zoom');
    var shareButton = slideshow.querySelector('.macadam-slideshow-share');
    var stopLink = slideshow.querySelector('.macadam-slideshow-stop');
    var imageContainer = slideshow.querySelector('.macadam-slideshow-image');
    var image = imageContainer && imageContainer.querySelector('img');
    var largestSource = slideshow.dataset.largestSrc;
    var refreshDelay = Number(slideshow.dataset.refreshDelay);
    var refreshUrl = slideshow.dataset.refreshUrl;
    var remainingDelay = refreshDelay * 1000;
    var timeoutId = null;
    var deadline = 0;
    var originStorageKey = 'macadam-slideshow-origin';
    var originUrl = (stopLink && stopLink.dataset.originUrl) || window.location.href;

    if (image && largestSource) {
      image.removeAttribute('data-src');
      image.src = largestSource;
    }

    function isSlideshowPictureUrl(url) {
      var parsedUrl = new URL(url, window.location.href);
      return /(?:^|\/)picture(?:\.php|\/)/i.test(parsedUrl.pathname)
        && parsedUrl.searchParams.has('slideshow');
    }

    try {
      if (document.referrer) {
        var referrerUrl = new URL(document.referrer, window.location.href);
        if (referrerUrl.origin === window.location.origin && !isSlideshowPictureUrl(referrerUrl.href)) {
          originUrl = referrerUrl.href;
        } else if (isSlideshowPictureUrl(referrerUrl.href)) {
          originUrl = sessionStorage.getItem(originStorageKey) || originUrl;
        }
      }
      sessionStorage.setItem(originStorageKey, originUrl);
    } catch (error) {
      console.error('Unable to preserve the slideshow origin page.', error);
    }

    function scheduleNextImage() {
      if (!refreshUrl) return;
      deadline = Date.now() + remainingDelay;
      timeoutId = window.setTimeout(function () {
        window.location.replace(refreshUrl);
      }, remainingDelay);
    }

    function setPlaying(isPlaying) {
      autoplayButton.classList.toggle('is-paused', !isPlaying);
      autoplayButton.setAttribute('aria-pressed', String(!isPlaying));
      autoplayButton.setAttribute('aria-label', isPlaying ? autoplayButton.dataset.labelPause : autoplayButton.dataset.labelPlay);
    }

    if (isFinite(refreshDelay) && refreshDelay > 0 && refreshUrl) {
      scheduleNextImage();
    } else {
      autoplayButton.disabled = true;
      console.error('Unable to control slideshow autoplay: the page refresh delay or URL is missing or invalid.');
    }

    autoplayButton.addEventListener('click', function () {
      if (!refreshUrl) return;

      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
        timeoutId = null;
        remainingDelay = Math.max(0, deadline - Date.now());
        setPlaying(false);
      } else {
        setPlaying(true);
        scheduleNextImage();
      }
    });

    if (stopLink) {
      stopLink.addEventListener('click', function (event) {
        event.preventDefault();
        try {
          sessionStorage.removeItem(originStorageKey);
        } catch (error) {
          console.error('Unable to clear the saved slideshow origin page.', error);
        }
        window.location.assign(originUrl);
      });
    }

    if (imageContainer && image) {
      image.removeAttribute('usemap');

      function setZoomed(zoomed) {
        imageContainer.classList.toggle('is-zoomed', zoomed);
        if (zoomButton) zoomButton.setAttribute('aria-pressed', String(zoomed));
      }

      if (zoomButton) {
        zoomButton.addEventListener('click', function () {
          setZoomed(!imageContainer.classList.contains('is-zoomed'));
        });
      }

      image.addEventListener('click', function (event) {
        event.preventDefault();
        event.stopPropagation();
        setZoomed(!imageContainer.classList.contains('is-zoomed'));
      });
    }

    if (shareButton) {
      shareButton.addEventListener('click', function () {
        var url = shareButton.dataset.shareUrl || window.location.href;

        if (navigator.share) {
          navigator.share({ title: document.title, url: url }).then(null, function (error) {
            if (error.name !== 'AbortError') console.error('Unable to share the slideshow image.', error);
          });
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(url).then(function () {
            var originalLabel = shareButton.getAttribute('aria-label');
            shareButton.setAttribute('aria-label', shareButton.dataset.copyLabel);
            window.setTimeout(function () {
              shareButton.setAttribute('aria-label', originalLabel);
            }, 2000);
          }, function (error) {
            console.error('Unable to copy the slideshow image link.', error);
            window.prompt('Copy this link to share the photo:', url);
          });
        } else {
          window.prompt('Copy this link to share the photo:', url);
        }
      });
    }

    document.addEventListener('keydown', function (event) {
      var target = event.target || event.srcElement;
      if (event.altKey || event.metaKey || (target && (target.type || target.isContentEditable))) return;

      var key = event.key || ({ 37: 'ArrowLeft', 39: 'ArrowRight' })[event.keyCode];
      var previousLink = slideshow.querySelector('.macadam-slideshow-previous:not(.is-disabled)');
      var nextLink = slideshow.querySelector('.macadam-slideshow-next:not(.is-disabled)');
      if (key === 'ArrowLeft' && previousLink) {
        event.preventDefault();
        window.location.assign(previousLink.href);
      } else if (key === 'ArrowRight' && nextLink) {
        event.preventDefault();
        window.location.assign(nextLink.href);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
