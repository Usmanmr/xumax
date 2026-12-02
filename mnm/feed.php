<?php
/*
  mNm feed helper.
  A web page is not allowed to read other sites' news feeds by itself, so the page asks this
  file and this file fetches them:
      feed.php?id=gamespot           one of the sites listed in $FEEDS
      feed.php?q=Netflix&days=7      a news search (streaming services and favourites)
  Answers are kept in the "cache" folder next to this file for a few minutes.

  To add a site, add its feed address to $FEEDS and a matching line to SOURCES in index.html.
*/

$FEEDS = [
    'ign-games'    => 'https://feeds.feedburner.com/ign/games-all',
    'ign-movies'   => 'https://feeds.feedburner.com/ign/movies-articles',
    'ign-tv'       => 'https://feeds.feedburner.com/ign/tv-articles',
    'gamespot'     => 'https://www.gamespot.com/feeds/game-news/',
    'gamespot-ent' => 'https://www.gamespot.com/feeds/entertainment-news/',
    'variety'      => 'https://variety.com/feed/',
    'thr'          => 'https://www.hollywoodreporter.com/feed/',
    'deadline'     => 'https://deadline.com/feed/',
    'engadget'     => 'https://www.engadget.com/rss.xml',
    'cnet'         => 'https://www.cnet.com/rss/news/',
    'apple'        => 'https://www.apple.com/newsroom/rss-feed.rss',
    'apple-tv'     => 'https://www.apple.com/tv-pr/news-feed.xml',
];

const FEED_TTL   = 600;   // seconds a site feed is kept before it is fetched again
const SEARCH_TTL = 900;   // seconds a news search is kept
const USER_AGENT = 'Mozilla/5.0 (compatible; mNmReader/1.0; personal feed reader)';

function fail($status, $message) {
    http_response_code($status);
    header('Content-Type: application/json');
    header('Cache-Control: no-store');
    echo json_encode(['error' => $message]);
    exit;
}

function send($xml, $ttl) {
    header('Content-Type: application/xml; charset=utf-8');
    header('Cache-Control: public, max-age=' . $ttl);
    echo $xml;
    exit;
}

function looks_like_feed($body) {
    return is_string($body) && preg_match('/<(rss|feed|rdf:RDF)[\s>]/i', substr($body, 0, 6000)) === 1;
}

function fetch_url($url) {
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_MAXREDIRS      => 4,
            CURLOPT_CONNECTTIMEOUT => 6,
            CURLOPT_TIMEOUT        => 12,
            CURLOPT_ENCODING       => '',
            CURLOPT_USERAGENT      => USER_AGENT,
            CURLOPT_HTTPHEADER     => ['Accept: application/rss+xml, application/atom+xml, application/xml, text/xml, */*'],
        ]);
        if (defined('CURLOPT_PROTOCOLS') && defined('CURLPROTO_HTTPS')) {
            curl_setopt($ch, CURLOPT_PROTOCOLS, CURLPROTO_HTTPS);
            curl_setopt($ch, CURLOPT_REDIR_PROTOCOLS, CURLPROTO_HTTPS);
        }
        $body = curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        return ($body !== false && $code >= 200 && $code < 300) ? $body : null;
    }
    $context = stream_context_create(['http' => [
        'method'          => 'GET',
        'timeout'         => 12,
        'follow_location' => 1,
        'max_redirects'   => 4,
        'header'          => "User-Agent: " . USER_AGENT . "\r\nAccept: application/rss+xml, application/xml, text/xml, */*\r\n",
    ]]);
    $body = @file_get_contents($url, false, $context);
    return $body === false ? null : $body;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    fail(405, 'Method not allowed');
}

$id = isset($_GET['id']) ? (string) $_GET['id'] : '';
$q  = isset($_GET['q']) ? trim(preg_replace('/\s+/', ' ', (string) $_GET['q'])) : '';

if ($id !== '') {
    if (!isset($FEEDS[$id])) fail(404, 'Unknown source');
    $targets = [$FEEDS[$id]];
    $ttl = FEED_TTL;
} elseif ($q !== '') {
    if (strlen($q) > 160) fail(400, 'Search text is too long');
    $days = max(1, min(30, (int) ($_GET['days'] ?? 7)));
    // Google News first, Bing News if Google declines.
    $targets = [
        'https://news.google.com/rss/search?q=' . rawurlencode($q . ' when:' . $days . 'd') . '&hl=en-US&gl=US&ceid=US:en',
        'https://www.bing.com/news/search?q=' . rawurlencode($q) . '&format=rss',
    ];
    $ttl = SEARCH_TTL;
} else {
    fail(400, 'Give an id or a q');
}

$cacheDir  = __DIR__ . '/cache';
$cacheFile = $cacheDir . '/' . sha1($targets[0]) . '.xml';

if (is_file($cacheFile) && (time() - filemtime($cacheFile)) < $ttl) {
    send(file_get_contents($cacheFile), $ttl);
}

foreach ($targets as $target) {
    $body = fetch_url($target);
    if (looks_like_feed($body)) {
        if (!is_dir($cacheDir)) @mkdir($cacheDir, 0755, true);
        @file_put_contents($cacheFile, $body, LOCK_EX);
        send($body, $ttl);
    }
}

// The site did not answer: an older copy is better than nothing.
if (is_file($cacheFile)) {
    send(file_get_contents($cacheFile), 60);
}
fail(502, 'The source did not answer');
