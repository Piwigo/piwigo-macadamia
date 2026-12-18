{if !empty($navbar)}
  <nav class="macadam-pagination">
    {if isset($navbar.URL_PREV)}
      <a class="macadam-pagination-button" href="{$navbar.URL_PREV}" rel="prev">
        <i class="iconmaca-arrow-left"></i>{'Previous abbreviation'|@translate}
      </a>
    {else}
      <span class="macadam-pagination-button is-disabled" aria-disabled="true">
        <i class="iconmaca-arrow-left"></i>{'Previous abbreviation'|@translate}
      </span>
    {/if}

    {capture name=page_select}
      <div class="macadam-pagination-selector">
        <button type="button" class="macadam-pagination-select"
          aria-label="{'Page %s of %s'|@translate:$navbar.CURRENT_PAGE:$navbar.NB_PAGE}"
          aria-haspopup="true" aria-expanded="false">
          {$navbar.CURRENT_PAGE}<i class="iconmaca-arrow-down" aria-hidden="true"></i>
        </button>
        <div class="macadam-pagination-options" hidden>
          {foreach from=$navbar.pages key=page item=url}
            <a class="macadam-pagination-option{if $page == $navbar.CURRENT_PAGE} is-current{/if}"
              href="{$url}"{if $page == $navbar.CURRENT_PAGE} aria-current="page"{/if}>{$page}</a>
          {/foreach}
        </div>
      </div>
    {/capture}

    <div class="macadam-pagination-page">
      {'Page %s of %s'|@translate:$smarty.capture.page_select:$navbar.NB_PAGE}
    </div>

    {if isset($navbar.URL_NEXT)}
      <a class="macadam-pagination-button" href="{$navbar.URL_NEXT}" rel="next">
        {'Next abbreviation'|@translate}<i class="iconmaca-arrow-right"></i>
      </a>
    {else}
      <span class="macadam-pagination-button is-disabled" aria-disabled="true">
        {'Next abbreviation'|@translate}<i class="iconmaca-arrow-right"></i>
      </span>
    {/if}
  </nav>

  {combine_script id='macadam.navigation' load='footer' path='themes/macadamia/js/navigation.js'}
{/if}