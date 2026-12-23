(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var pixels = document.getElementById('header_height_mode_pixels');
    var fullscreen = document.getElementById('header_height_mode_fullscreen');
    var input = document.getElementById('header_height');
    if (!pixels || !fullscreen || !input) return;
    function updateHeight() { input.disabled = !pixels.checked; }
    pixels.addEventListener('change', updateHeight);
    fullscreen.addEventListener('change', updateHeight);
    updateHeight();
  });
}());
