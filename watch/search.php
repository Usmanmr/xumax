<?php
// Home TV's title link: /watch/search.php?q=Title goes to JustWatch Pakistan, which shows where it can be watched.
// The destination is fixed here, so this cannot be used to send visitors anywhere else.
$q = isset($_GET['q']) && is_string($_GET['q']) ? $_GET['q'] : '';
$q = trim(substr(preg_replace('/\s*\((19|20)\d\d\)\s*$/', '', $q), 0, 200));
header('X-Robots-Tag: noindex');
header('Referrer-Policy: no-referrer');
header('Location: https://www.justwatch.com/pk' . ($q === '' ? '' : '/search?q=' . rawurlencode($q)), true, 302);
