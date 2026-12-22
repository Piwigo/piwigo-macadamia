{foreach from=$albums item=album}
  <li{if $album.count_categories > 0} class="has-sub-albums"{/if}>
    <div class="album-item-row" style="padding-left: {$depth * 30 + 20}px;">
      {if $album.count_categories > 0}
        <span class="album-toggle"><i class="iconmaca-arrow-right"></i></span>
      {else}
        <span class="album-toggle-disabled"><i class="iconmaca-arrow-right"></i></span>
      {/if}
      <a href="{$album.URL}">{$album.name}</a>
      <div class="album-counts">
        {if $album.count_images > 0}
          <span class="album-count">{$album.count_images}<i class="iconmaca-picture"></i></span>
        {/if}
        {if $album.count_categories > 0}
          <span class="album-count">{$album.count_categories}<i class="iconmaca-folder"></i></span>
        {/if}
      </div>
    </div>
    {if $album.count_categories > 0}
      <ul class="sub-album-list" data-category-id="{$album.id}" data-depth="{$depth+1}"></ul>
    {/if}
  </li>
{/foreach}
