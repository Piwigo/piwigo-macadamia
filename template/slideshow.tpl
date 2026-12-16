{combine_script id='macadam.slideshow' load='footer' path='themes/macadamia/js/slideshow.js'}

{foreach from=$current.derivatives item=derivative}
  {assign var='largest_derivative' value=$derivative}
{/foreach}

<div id="content" class="macadam-slideshow"
  {if not empty($page_refresh)}
    data-refresh-delay="{$page_refresh.TIME|escape:'html'}"
    data-refresh-url="{$page_refresh.U_REFRESH}"
  {/if}
  {if isset($largest_derivative)}
    data-largest-src="{$largest_derivative->get_url()|escape:'html'}"
  {/if}>
  <div class="macadam-slideshow-toolbar">
    <div class="macadam-slideshow-counter">{$PHOTO}</div>

    <div class="macadam-slideshow-actions">
      <button type="button" class="macadam-slideshow-control macadam-slideshow-autoplay"
        data-label-pause="{'Pause'|@translate}" data-label-play="{'Play'|@translate}"
        aria-label="{'Pause'|@translate}" aria-pressed="false">
        <span class="macadam-slideshow-pause-icon" aria-hidden="true"></span>
      </button>
      <a class="macadam-slideshow-control" href="{$U_SLIDESHOW_STOP}"
        aria-label="{'Picture details'|@translate}">
        <i class="iconmaca-i" aria-hidden="true"></i>
      </a>
      <button type="button" class="macadam-slideshow-control macadam-slideshow-zoom"
        aria-label="{'Zoom in/out'|@translate}" aria-pressed="false">
        <i class="iconmaca-lens" aria-hidden="true"></i>
      </button>
      <button type="button" class="macadam-slideshow-control macadam-slideshow-share"
        data-share-url="{if isset($U_CANONICAL)}{$U_CANONICAL|escape:'html'}{else}{$ROOT_URL|escape:'html'}{/if}"
        data-copy-label="{'Link copied to clipboard'|@translate}"
        aria-label="{'Share'|@translate}">
        <i class="iconmaca-share" aria-hidden="true"></i>
      </button>
      <a class="macadam-slideshow-control macadam-slideshow-stop" href="{$U_UP|escape:'html'}"
        data-origin-url="{$U_UP|escape:'html'}"
        aria-label="{'stop the slideshow'|@translate}">
        <i class="iconmaca-cross" aria-hidden="true"></i>
      </a>
    </div>
  </div>

  <div class="macadam-slideshow-stage">
    {if isset($previous)}
      <a class="macadam-slideshow-arrow macadam-slideshow-previous" href="{$previous.U_IMG}" aria-label="Previous">
        <i class="iconmaca-arrow-left" aria-hidden="true"></i>
      </a>
    {else}
      <span class="macadam-slideshow-arrow macadam-slideshow-previous is-disabled" aria-hidden="true">
        <i class="iconmaca-arrow-left"></i>
      </span>
    {/if}

    <div id="theImage" class="macadam-slideshow-image">
      {$ELEMENT_CONTENT}
    </div>

    {if isset($next)}
      <a class="macadam-slideshow-arrow macadam-slideshow-next" href="{$next.U_IMG}" aria-label="Next">
        <i class="iconmaca-arrow-right" aria-hidden="true"></i>
      </a>
    {else}
      <span class="macadam-slideshow-arrow macadam-slideshow-next is-disabled" aria-hidden="true">
        <i class="iconmaca-arrow-right"></i>
      </span>
    {/if}
  </div>
</div>
