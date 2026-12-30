<!DOCTYPE html>
<html lang="{$lang_info.code}" dir="{$lang_info.direction}">

<head>
  {if $SHOW_MOBILE_APP_BANNER}
    <meta name="apple-itunes-app" content="app-id=472225196{if isset($APP_ARGUMENT)}, app-argument={$APP_ARGUMENT|escape}{/if}">
  {/if}
  <meta charset="{$CONTENT_ENCODING}">
  <meta name="generator" content="Piwigo (aka PWG), see piwigo.org">

  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  {if isset($meta_ref)}
    {if isset($INFO_AUTHOR)}
      <meta name="author" content="{$INFO_AUTHOR|strip_tags:false|replace:'"':' '}">
  {/if}
  {if isset($related_tags)}
  <meta name="keywords"
    content="{foreach from=$related_tags item=tag name=tag_loop}{if !$smarty.foreach.tag_loop.first}, {/if}{$tag.name}{/foreach}">
  {/if}
  {if isset($COMMENT_IMG)}
  <meta name="description"
    content="{$COMMENT_IMG|strip_tags:false|replace:'"':' '}{if isset($INFO_FILE)} - {$INFO_FILE}{/if}">
    {else}
      <meta name="description" content="{$PAGE_TITLE}{if isset($INFO_FILE)} - {$INFO_FILE}{/if}">
    {/if}
  {/if}

  <title>
    {if $PAGE_TITLE!=l10n('Home') && $PAGE_TITLE!=$GALLERY_TITLE}{$PAGE_TITLE} | {/if}{$GALLERY_TITLE}
  </title>
  <link rel="shortcut icon" type="image/x-icon" href="{$ROOT_URL}{$themeconf.icon_dir}/favicon.ico">

  <link rel="start" href="{$U_HOME}">
  <link rel="search" href="{$ROOT_URL}search.php">

  {if isset($U_PREFETCH)    }
    <link rel="prefetch" href="{$U_PREFETCH}">
  {/if}
  {if isset($U_CANONICAL)   }
    <link rel="canonical" href="{$U_CANONICAL}">
  {/if}

  {if not empty($page_refresh) and !isset($U_SLIDESHOW_STOP)}
    <meta http-equiv="refresh" content="{$page_refresh.TIME};url={$page_refresh.U_REFRESH}">
  {/if}

  {strip}
    {foreach from=$themes item=theme}
      {if $theme.load_css}
        {* For the parent theme (e.g. 'default'), load its standard 'theme.css' file. *}
        {if $theme.id != 'macadamia'}
          {combine_css path="themes/`$theme.id`/theme.css" order=-10}
          {* For our specific 'macadam' theme, load its CSS from the correct subfolder. *}
        {else}
          {* Import Fontello CSS *}
          {combine_css path="themes/macadamia/css/fontello/css/macadamia-icons.css" order=-11}
          {combine_css path="themes/macadamia/css/picture-transition.css" order=-10}
          {combine_css path="themes/macadamia/css/macadamia.css" order=-10}
          {combine_css path="themes/macadamia/css/album.css" order=-10}
          {combine_css path="themes/macadamia/css/thumbnail.css" order=-10}
          {combine_css path="themes/macadamia/css/picture.css" order=-10}
          {combine_css path="themes/macadamia/css/calendar.css" order=-10}
          {combine_css path="themes/macadamia/css/slideshow.css" order=-10}
        {/if}
      {/if}
      {if !empty($theme.local_head)}
        {include file=$theme.local_head load_css=$theme.load_css}
      {/if}
    {/foreach}

    {combine_css path="themes/macadamia/css/header.css" order=-9}
    {combine_css path="themes/macadamia/css/plugins.css" order=-9}
    {if $BODY_ID == 'theCommentsPage'}
      {combine_css path="themes/macadamia/css/comments.css" order=9}
    {/if}

    {combine_script id="jquery" load="footer"}
  {/strip}

  {get_combined_css}

  {get_combined_scripts load='header'}
  {if not empty($head_elements)}
    {foreach from=$head_elements item=elt}
      {$elt}
    {/foreach}
  {/if}
</head>

<body id="{$BODY_ID}" class="{foreach from=$BODY_CLASSES item=class}{$class} {/foreach}macadam-chroma-{if isset($MACADAM_COLOR_SCHEME)}{$MACADAM_COLOR_SCHEME}{else}blue{/if}{if isset($U_SLIDESHOW_STOP)} macadam-slideshow-page{/if}" data-infos='{$BODY_DATA}' data-macadam-default-layout="{if isset($MACADAM_DEFAULT_LAYOUT) and $MACADAM_DEFAULT_LAYOUT == 'list'}list{else}grid{/if}">

  <nav class="macadam-sidebar-nav">
    <div class="sidebar-menu-links">
      <a href="{$U_HOME}" class="sidebar-icon-link"><i class="iconmaca-home"></i></a>
      <a href="{$ROOT_URL}search.php" class="sidebar-icon-link"><i
          class="iconmaca-lens"></i></a>

      {* Dropdown container for Albums *}
      <div class="sidebar-dropdown-container sidebar-dropdown-container-album" data-mobile-menu="albums">
        <a href="#" class="sidebar-icon-link sidebar-icon-link-drop"><i class="iconmaca-structure"></i></a>

        <div class="sidebar-dropdown-menu album-menu"
          data-ws-url="{$ROOT_URL}ws.php"
          data-load-error="{'Unable to load subalbums'|translate|escape:'html'}"
          data-load-message="{'Loading subalbums'|translate|escape:'html'}">
          <i class="iconmaca-cross usable-icon mobile-close-btn"></i>
          <div class="dropdown-menu-title menu-title-album-w-toc">
            <span class="dropdown-title-content">
              <i class="dropdown-title-icon iconmaca-structure" aria-hidden="true"></i>
              {'Albums'|translate}
            </span>
            <a href="{$ROOT_URL}index.php?/table_of_content" class="btn-table-of-content">
              <i class="iconmaca-enter-fullscreen"></i>
            </a>
          </div>
          <ul class="album-dropdown-list">
            {if isset($MACADAM_HEADER_ALBUMS) && !empty($MACADAM_HEADER_ALBUMS)}
              {include file='include/header_album_list.tpl' albums=$MACADAM_HEADER_ALBUMS depth=0}
              {else}
                <li>
                  <div class="album-item-row"><a>{'No albums'|translate}</a></div>
                </li>
              {/if}
          </ul>

          {if isset($MACADAM_TOTAL_ALBUMS) && $MACADAM_TOTAL_ALBUMS > 0}
            <div class="dropdown-menu-footer">
              <div class="album-item-row" style="gap: 35px;">
                <span class="">{$MACADAM_TOTAL_ALBUMS} <i
                    class="iconmaca-folder"></i></span>
                <span class="">{$MACADAM_TOTAL_IMAGES} <i
                    class="iconmaca-picture"></i></span>
              </div>
            </div>
          {/if}
        </div>
      </div>

      {* Dropdown container for Explore *}
      <div class="sidebar-dropdown-container" data-mobile-menu="explore">
        <a class="sidebar-icon-link sidebar-icon-link-drop">
          <i class="iconmaca-compas-icon"></i>
        </a>
        <div class="sidebar-dropdown-menu">
          <i class="iconmaca-cross usable-icon mobile-close-btn"></i>
          <div class="dropdown-menu-title">
            <i class="dropdown-title-icon iconmaca-compas-icon" aria-hidden="true"></i>
            {'Explore'|translate}
          </div>
          <ul class="album-dropdown-list">
            <li class="search-tag-item-row">
              <div class="tag-item-row">
                <a href="{$ROOT_URL}search.php">
                  {'Search'|translate}
                </a>
              </div>
            </li>
            {if isset($blocks.mbSpecials)}
              {foreach from=$blocks.mbSpecials->data item=link}
                <li>
                  <div class="tag-item-row">
                    <a href="{$link.URL}" {if isset($link.REL)} {$link.REL}{/if}>
                      {$link.NAME}
                    </a>
                  </div>
                </li>
              {/foreach}
            {/if}
            <li>
              <div class="tag-item-row">
                <a href="{$ROOT_URL}index.php?/table_of_content">
                  {'Table of content'|translate}</a>
              </div>
            </li>
            {* <hr> *}
            {if isset($blocks.mbMenu->data.tags)}
              {assign var='tag_link' value=$blocks.mbMenu->data.tags}
              <li>
                <div class="tag-item-row">
                  <a href="{$tag_link.URL}">
                    {$tag_link.NAME}
                    {if isset($tag_link.COUNTER) and $tag_link.COUNTER > 0}
                      <span class="menu-counter">{$tag_link.COUNTER}</span>
                    {/if}
                  </a>
                </div>
              </li>
            {/if}
            {if isset($blocks.mbMenu->data.people)}
              {assign var='people_link' value=$blocks.mbMenu->data.people}
              <li>
                <div class="tag-item-row">
                  <a href="{$people_link.URL}">
                    {$people_link.NAME}
                  </a>
                </div>
              </li>
            {/if}
            {if isset($blocks.mbMenu->data.comments)}
              {assign var='comment_link' value=$blocks.mbMenu->data.comments}
              <li>
                <div class="tag-item-row">
                  <a href="{$comment_link.URL}">
                    {$comment_link.NAME}
                    {if isset($comment_link.COUNTER) and $comment_link.COUNTER > 0}
                      <span class="menu-counter">{$comment_link.COUNTER}</span>
                    {/if}
                  </a>
                </div>
              </li>
            {/if}
            {if isset($MACADAM_HEADER_CONTACT)}
              <li>
                <div class="tag-item-row">
                  <a href="{$MACADAM_HEADER_CONTACT.URL}">
                    {$MACADAM_HEADER_CONTACT.NAME}
                  </a>
                </div>
              </li>
            {/if}
            {if isset($blocks)}
              {foreach from=$blocks key=id item=block}
                {if $id != 'mbMenu' && $id != 'mbSpecials' && $id != 'mbUserCollection'
                    && $id != 'mbCategories' && $id != 'mbTags' && $id != 'mbIdentification'}
                  <li class="explore-block">
                    <dl id="{$id}">
                      {if !empty($block->template)}
                        {include file=$block->template|@get_extent:$id}
                      {else}
                        {$block->raw_content}
                      {/if}
                    </dl>
                  </li>
                {/if}
              {/foreach}
            {/if}
          </ul>
        </div>
      </div>

      {* Dropdown container for Tags *}
      <div class="sidebar-dropdown-container sidebar-dropdown-container-tags">
        <a class="sidebar-icon-link sidebar-icon-link-drop"><i
            class="iconmaca-tags"></i></a>
        <div class="sidebar-dropdown-menu">
          <i class="iconmaca-cross usable-icon mobile-close-btn"></i>
          <div class="dropdown-menu-title">
            <i class="dropdown-title-icon iconmaca-tags" aria-hidden="true"></i>
            {'Tags'|translate}
          </div>
          <ul class="album-dropdown-list">
            {if isset($MACADAM_HEADER_TAGS) && !empty($MACADAM_HEADER_TAGS)}
              {foreach from=$MACADAM_HEADER_TAGS item=tag}
                <li>
                  <div class="tag-item-row"><a href="{$tag.URL}">{$tag.name}</a></div>
                </li>
              {/foreach}
            {else}
              <li>
                <div class="tag-item-row"><a>{'No tags'|translate}</a></div>
              </li>
            {/if}
          </ul>
        </div>
      </div>

      {* Dropdown container for Collections / Favorites *}
      {if isset($blocks.mbUserCollection)}
        <div class="sidebar-dropdown-container sidebar-dropdown-container-collections">
            <a class="sidebar-icon-link-drop sidebar-icon-link"><i
                class="iconmaca-star"></i></a>
            <div class="sidebar-dropdown-menu">
              <i class="iconmaca-cross usable-icon mobile-close-btn"></i>
              <div class="dropdown-menu-title">
                <i class="dropdown-title-icon iconmaca-star" aria-hidden="true"></i>
                {'Collections'|translate}
              </div>
              <ul class="album-dropdown-list">
                {if !empty($blocks.mbUserCollection->data.collections)}
                  {foreach from=$blocks.mbUserCollection->data.collections item=collection}
                    <li>
                      <div class="tag-item-row"><a href="{$collection.u_edit}">{$collection.name}</a></div>
                    </li>
                  {/foreach}
                {else}
                  <li>
                    <div class="tag-item-row"><a>{'No collections'|translate}</a></div>
                  </li>
                {/if}
              </ul>
            </div>
        </div>
      {/if}

      {if isset($U_LOGOUT)}
        <div class="sidebar-dropdown-container" data-mobile-menu="account">
          <a href="#" class="sidebar-icon-link sidebar-icon-link-drop"><i class="iconmaca-person"></i></a>
          <div class="sidebar-dropdown-menu person-sidebar-dropdown-menu">
            <i class="iconmaca-cross usable-icon mobile-close-btn"></i>
            <div class="dropdown-menu-title">
              <i class="dropdown-title-icon iconmaca-person" aria-hidden="true"></i>
              {'Account'|translate}
            </div>
            <ul class="album-dropdown-list">
              {if isset($U_ADMIN)}
                <li>
                  <div class="tag-item-row"><a href="{$U_ADMIN}">{'Administration'|translate}</a></div>
                </li>
              {/if}
              {if isset($U_ADMIN)}
                <li>
                  <div class="tag-item-row">
                    <a
                      href="{$U_PHOTO_ADMIN|default:$U_PROFILE|default:" `$ROOT_URL`profile.php"}">{'Customize'|translate}</a>
                  </div>
                </li>
              {/if}
              {if isset($blocks.mbMenu->data.rss)}
                {assign var='notif_link' value=$blocks.mbMenu->data.rss}
                <li>
                  <div class="tag-item-row">
                    <a href="{$notif_link.URL}" {if isset($notif_link.REL)}
                      {$notif_link.REL}{/if}>
                      {$notif_link.NAME}
                    </a>
                  </div>
                </li>
              {/if}
              {if isset($blocks.mbMenu->data)}
                {foreach from=$blocks.mbMenu->data key=menu_key item=menu_link}
                  {if $menu_key == '' and is_array($menu_link)}
                    <li>
                      <div class="tag-item-row"><a href="{$menu_link.URL}">{$menu_link.NAME}</a></div>
                    </li>
                  {/if}
                {/foreach}
              {/if}
            </ul>
            <div class="dropdown-menu-footer" style="justify-content: start; padding-top: 20px;">
              <div class="tag-item-row" style="padding-bottom: 10px;">
                <a href="{$U_LOGOUT}">{'Logout'|translate}</a>
              </div>
            </div>
          </div>
        </div>
      {else}
        <a href="{if isset($U_LOGIN_REGISTER)}{$U_LOGIN_REGISTER}{else}{$ROOT_URL}identification.php{/if}"
          class="sidebar-icon-link"><i class="iconmaca-person"></i></a>
      {/if}
    </div>

    {combine_script id='macadam.header' load='footer' require='jquery' path='themes/macadamia/js/header.js'}
  </nav>

  <nav class="macadam-mobile-nav" aria-label="{'Navigation'|translate}">
    <a class="mobile-nav-item" href="{$U_HOME}">
      <i class="iconmaca-home" aria-hidden="true"></i>
      <span>{'Home'|translate}</span>
    </a>
    <button class="mobile-nav-item" type="button" data-mobile-menu="albums" aria-expanded="false">
      <i class="iconmaca-structure" aria-hidden="true"></i>
      <span>{'Albums'|translate}</span>
    </button>
    <button class="mobile-nav-item" type="button" data-mobile-menu="explore" aria-expanded="false">
      <i class="iconmaca-compas-icon" aria-hidden="true"></i>
      <span>{'Explore'|translate}</span>
    </button>
    {if isset($U_LOGOUT)}
      <button class="mobile-nav-item" type="button" data-mobile-menu="account" aria-expanded="false">
        <i class="iconmaca-person" aria-hidden="true"></i>
        <span>{'Account'|translate}</span>
      </button>
    {else}
      <a class="mobile-nav-item"
        href="{if isset($U_LOGIN_REGISTER)}{$U_LOGIN_REGISTER}{else}{$ROOT_URL}identification.php{/if}">
        <i class="iconmaca-person" aria-hidden="true"></i>
        <span>{'Account'|translate}</span>
      </a>
    {/if}
  </nav>

  <div id="the_page" class="macadam-main-container">

    <div id="theHeader" class="macadam-header-banner {if $BODY_ID == 'thePicturePage'}picture-header-only{/if}"
      style="height: {$MACADAM_HEADER_HEIGHT|escape:'html'};{if !empty($MACADAM_HEADER_IMAGE_URL)} background-image: url('{$MACADAM_HEADER_IMAGE_URL|escape:'html'}');{/if}">
      <div class="macadam-header-content">

        {if $BODY_ID != 'thePicturePage'}
          <h1 class="macadam-gallery-title">{$GALLERY_TITLE}</h1>
        {/if}

        <div class="macadam-header-search">
          <form action="{$ROOT_URL}search.php" method="get">
            <i class="search-icon iconmaca-lens"></i>
            <input type="text" name="q" placeholder="Search" autocomplete="off">
          </form>

        </div>

      </div>
    </div>

    {if not empty($header_notes)}
      <div class="header_notes">
        {foreach from=$header_notes item=elt}
          <p>{$elt}</p>
        {/foreach}
      </div>
{/if}