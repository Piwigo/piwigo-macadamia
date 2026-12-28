{strip}{html_style}
  .thumbnailCategory .illustration {ldelim}
  width: {$derivative_params->max_width()+5}px;
  }
  .content .thumbnailCategory .description {ldelim}
  height: {$derivative_params->max_height()+5}px;
  }
  {/html_style}{/strip}

{combine_script id='macadam.albums' load='footer' require='jquery' path='themes/macadamia/js/albums.js'}

{macadam_has_photos assign="has_photos"}
{if $has_photos}
  <p class="macadam-photos-grid-title-al">{'Albums'|@translate}</p>
{/if}
<div class="macadam-albums-container macadam-main-grid-active"
  data-ws-url="{$ROOT_URL}ws.php"
  data-load-error="{'Unable to load subalbums'|translate|escape:'html'}">
  {include file='include/album_cards.tpl' albums=$category_thumbnails depth=0}
</div>
