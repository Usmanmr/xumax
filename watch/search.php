<?php
// Home TV's title links: /watch/search.php?q=Scrubs.2026 (or q=Scrubs.S01E04 for an episode) goes to JustWatch
// Pakistan, which shows where it can be watched. The destination is fixed here, so this cannot be used to send
// visitors anywhere else.
$q = isset($_GET['q']) && is_string($_GET['q']) ? substr($_GET['q'], 0, 200) : '';
$q = preg_replace('/[.\s]+S\d{1,2}E\d{1,3}\s*$/i', '', $q);          // JustWatch lists shows, not single episodes
$q = preg_replace('/(?:[.\s]+(?:19|20)\d\d|\s*\((?:19|20)\d\d\))\s*$/', '', $q) ?: $q;  // nor does it want the year
$q = trim(str_replace('.', ' ', $q));
header('X-Robots-Tag: noindex');
header('Referrer-Policy: no-referrer');
header('Location: https://www.justwatch.com/pk' . ($q === '' ? '' : '/search?q=' . rawurlencode($q)), true, 302);
