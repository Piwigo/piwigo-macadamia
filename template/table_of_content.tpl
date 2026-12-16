<div class="toc-panel">
  <ul class="toc-album-list">
    {if isset($MACADAM_HEADER_ALBUMS) && !empty($MACADAM_HEADER_ALBUMS)}

      {function name=render_toc_list depth=0}
        {foreach from=$albums item=album}
          <li class="toc-album-item {if !empty($album.sub_albums)}has-sub-albums{/if}">
            <div class="album-item-row" style="padding-left: {$depth * 24 + 10}px;">
              
              {if !empty($album.sub_albums)}
                <span class="album-toggle"><i class="iconmaca-arrow-right"></i></span>
              {else}
                <span class="album-toggle-disabled"><i class="iconmaca-arrow-right"></i></span>
              {/if}
              
              <a class="album-link" href="{$album.URL}">{$album.name}</a>
              <div class="album-counts">
                {if $album.count_images > 0}
                  <span class="album-count images-badge">
                    {$album.count_images} <i class="iconmaca-picture"></i>
                  </span>
                {/if}
                {if $album.count_categories > 0}
                  <span class="album-count subfolders-badge">
                    {$album.count_categories} <i class="iconmaca-folder"></i>
                  </span>
                {/if}
              </div>
            </div>

            {if !empty($album.sub_albums)}
              <ul class="sub-album-list">
                {call name=render_toc_list albums=$album.sub_albums depth=$depth+1}
              </ul>
            {/if}
          </li>
        {/foreach}
      {/function}

      {call name=render_toc_list albums=$MACADAM_HEADER_ALBUMS depth=0}

    {else}
      <li class="toc-no-album">{'No albums'|translate}</li>
    {/if}
  </ul>
</div>

{combine_script id='macadam.toc' load='footer' path='themes/macadamia/js/toc.js'}