{combine_css path="themes/default/css/people.css"}
{combine_script id='core.switchbox' load='async' require='jquery' path='themes/default/js/switchbox.js'}
{combine_script id='macadam.index' load='footer' path='themes/macadamia/js/index.js'}
{combine_script id='macadam.switchboxes' load='footer' path='themes/macadamia/js/switchboxes.js'}
{if isset($MENUBAR)}{$MENUBAR}{/if}
<div id="content" class="content{if isset($MENUBAR)} contentWithMenu{/if}">

  <div class="macadam-index-bar">
    <div class="macadam-breadcrumb-zone">
      <div id="breadcrumb">
        <h2>
          <a href="{$U_HOME}" class="sidebar-icon-link"><i class="iconmaca-home"></i></a>
          <span class="browsePathSeparator"> {$LEVEL_SEPARATOR} </span>{'People'|@translate}
        </h2>
      </div>
    </div>

    <div class="macadam-actions-zone">
      <ul>
        {if !empty($people_orders)}
          <li class="dropdown-container">
            <a href="#" class="js-album-dropdown-trigger"
              style="cursor: pointer; color: inherit;">
              <i class="iconmaca-wheel"></i>
            </a>
            <div class="album-dropdown-menu">
              <div class="dropdown-item-sort">
                <a id="sortOrderLink" class="dropdown-item gallery-icon-th-large" rel="nofollow" style="padding: 8px 10px;">
                  <i class="iconmaca-arrow-left sort-order-arrow"></i>
                  <i class="iconmaca-lines"></i> <span>{'Sort order'|@translate}</span>
                </a>
                <div id="sortOrderBox" class="switchBox">
                  <div class="switchBoxTitle">{'Sort order'|@translate}</div>
                  {foreach from=$people_orders item=people_order name=loop}
                    {if !$smarty.foreach.loop.first}<br>{/if}
                    {if $people_order.SELECTED}
                      <span class="sort-order-option selected">
                        <span class="sort-order-icon"><i class="iconmaca-circled-true"></i></span>{$people_order.DISPLAY}
                      </span>
                    {else}
                      <a href="{$people_order.URL}" rel="nofollow">
                        <span class="sort-order-option">
                          <span class="sort-order-icon" aria-hidden="true"><i class="iconmaca-circled-true"></i></span>{$people_order.DISPLAY}
                        </span>
                      </a>
                    {/if}
                  {/foreach}
                </div>
              </div>
            </div>
          </li>
        {/if}
      </ul>
    </div>
  </div>

  {include file='infos_errors.tpl'}

  {if isset($people)}
    <ul class="people-list">
      {foreach from=$people item=person}
        <li>
          <a class="people-list-person" href="{$person.url}">
            {if isset($person.face)}
              <span class="people-list-face" style="background-image:url('{$person.src}');background-size:{$person.face.size}% auto;background-position:{$person.face.x}% {$person.face.y}%;"></span>
            {else}
              <span class="people-list-face people-list-face-empty">{$person.initial|escape:html}</span>
            {/if}
            <span class="people-list-name">{$person.name|escape:html}</span>
            <span class="people-list-counter">{$person.counter|@translate_dec:'%d photo':'%d photos'}</span>
          </a>
        </li>
      {/foreach}
    </ul>
  {/if}

  {if !empty($navbar)}{include file='navigation_bar.tpl'|@get_extent:'navbar'}{/if}

</div>
