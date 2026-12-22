  </div>

  <footer class="macadam-footer">
    <p><a href="{$PHPWG_URL}">{'footer p'|translate}</a></p>
  </footer>
  {if isset($debug.TIME)}
    <!--{$debug.TIME} ({$debug.NB_QUERIES} SQL queries in {$debug.SQL_TIME})-->
  {/if}
  {if isset($debug.QUERIES_LIST)}
    <!--{$debug.QUERIES_LIST}-->
  {/if}

  {get_combined_scripts load='footer'}

</body>
</html>