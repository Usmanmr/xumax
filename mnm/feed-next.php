<?php
/*
  mNm feed helper.
  A web page is not allowed to read other sites' news feeds by itself, so the page asks this
  file and this file fetches them:
      feed.php?id=gamespot           one of the sites listed in $FEEDS
      feed.php?q=Netflix&days=7      a news search (streaming services and favourites)
      feed.php?yt=UC...              a YouTube channel's latest uploads
      feed.php?ytfind=<b64>          looks up a YouTube channel from a link or @handle
      feed.php?img=<b64>&t=<b64>     finds the picture of a story that came without one
      (<b64> is base64url text: the host's firewall blocks web addresses sent as plain text)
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

function json_out($data, $ttl) {
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: public, max-age=' . $ttl);
    echo json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

function cache_get($key, $ttl) {
    $f = __DIR__ . '/cache/' . sha1($key) . '.json';
    if (is_file($f) && (time() - filemtime($f)) < $ttl) return json_decode((string) file_get_contents($f), true);
    return null;
}

function cache_put($key, $data) {
    $dir = __DIR__ . '/cache';
    if (!is_dir($dir)) @mkdir($dir, 0755, true);
    @file_put_contents($dir . '/' . sha1($key) . '.json', json_encode($data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE), LOCK_EX);
}

// Article pages can live on any news site, so before fetching one make sure the address
// points at the public internet (never at this server or a private network).
function public_ip($host) {
    $ips = @gethostbynamel($host);
    if (!$ips) return null;
    foreach ($ips as $ip) {
        if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE)) return null;
    }
    return $ips[0];
}

// Fetch the top of a news article (where its picture tags are), following up to 4 redirects,
// each one checked again.
function fetch_page($url, $limit = 600000) {
    if (!function_exists('curl_init')) return null;
    for ($hop = 0; $hop < 5; $hop++) {
        $p = parse_url($url);
        $scheme = strtolower($p['scheme'] ?? '');
        if (!$p || !in_array($scheme, ['http', 'https'], true) || empty($p['host'])) return null;
        $port = isset($p['port']) ? (int) $p['port'] : ($scheme === 'https' ? 443 : 80);
        if (!in_array($port, [80, 443], true)) return null;
        $host = strtolower($p['host']);
        $ip = public_ip($host);
        if (!$ip) return null;
        $buf = '';
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_RESOLVE        => [$host . ':' . $port . ':' . $ip],
            CURLOPT_FOLLOWLOCATION => false,
            CURLOPT_CONNECTTIMEOUT => 6,
            CURLOPT_TIMEOUT        => 10,
            CURLOPT_ENCODING       => '',
            CURLOPT_USERAGENT      => USER_AGENT,
            CURLOPT_HTTPHEADER     => ['Accept: text/html,application/xhtml+xml', 'Accept-Language: en'],
            CURLOPT_WRITEFUNCTION  => function ($ch, $data) use (&$buf, $limit) {
                $buf .= $data;
                return strlen($buf) > $limit ? 0 : strlen($data);
            },
        ]);
        if (defined('CURLOPT_PROTOCOLS')) curl_setopt($ch, CURLOPT_PROTOCOLS, CURLPROTO_HTTP | CURLPROTO_HTTPS);
        curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        $next = (string) curl_getinfo($ch, CURLINFO_REDIRECT_URL);
        curl_close($ch);
        if ($code >= 300 && $code < 400 && $next !== '') { $url = $next; continue; }
        return ($code >= 200 && $code < 300 && $buf !== '') ? $buf : null;
    }
    return null;
}

// The picture a news site tags for sharing its story (og:image / twitter:image).
function page_image($html, $base) {
    $head = substr($html, 0, 400000);
    $found = [];
    if (preg_match_all('/<meta\b[^>]*>/i', $head, $m)) {
        foreach ($m[0] as $tag) {
            if (!preg_match('/(?:property|name|itemprop)\s*=\s*["\']?(?:og:image(?::secure_url|:url)?|twitter:image(?::src)?|image)["\'\s\/>]/i', $tag)) continue;
            if (preg_match('/content\s*=\s*"([^"]+)"/i', $tag, $c) || preg_match("/content\\s*=\\s*'([^']+)'/i", $tag, $c)) {
                $found[] = html_entity_decode($c[1], ENT_QUOTES | ENT_HTML5);
            }
        }
    }
    if (preg_match('/<link\b[^>]*rel=["\']image_src["\'][^>]*href=["\']([^"\']+)/i', $head, $l)) $found[] = html_entity_decode($l[1], ENT_QUOTES | ENT_HTML5);
    $b = parse_url($base);
    foreach ($found as $u) {
        $u = trim($u);
        if (strpos($u, '//') === 0) $u = 'https:' . $u;
        elseif (!preg_match('#^https?://#i', $u)) {
            if (empty($b['host']) || $u === '') continue;
            $u = ($b['scheme'] ?? 'https') . '://' . $b['host'] . ($u[0] === '/' ? '' : '/') . $u;
        }
        if (preg_match('/(favicon|apple-touch|\/icons?\/|icon-\d|logo|placeholder|default-share|blank\.(png|gif|jpg))/i', $u)) continue;
        return $u;
    }
    return '';
}

// Links and headlines arrive base64url-encoded: the host's firewall refuses requests that carry
// a web address (or some headline words) in plain text.
function b64_param($name) {
    if (!isset($_GET[$name])) return null;
    $v = base64_decode(strtr((string) $_GET[$name], '-_', '+/'), true);
    return $v === false ? '' : $v;
}

function norm_title($s) {
    return strtolower(trim(preg_replace('/\s+/', ' ', preg_replace('/[^a-z0-9 ]+/i', ' ', $s))));
}

// Google News search results hide the article's address, so look the headline up on
// Bing News, which gives the real address.
function bing_link($title) {
    $xml = fetch_url('https://www.bing.com/news/search?q=' . rawurlencode($title) . '&format=rss');
    if (!looks_like_feed($xml)) return '';
    if (!preg_match_all('#<item>.*?<title>(.*?)</title>.*?<link>(.*?)</link>#s', $xml, $m, PREG_SET_ORDER)) return '';
    $want = norm_title($title);
    foreach (array_slice($m, 0, 8) as $it) {
        $got = norm_title(html_entity_decode($it[1], ENT_QUOTES | ENT_XML1));
        similar_text($want, $got, $pct);
        if ($pct < 72) continue;
        $link = html_entity_decode($it[2], ENT_QUOTES | ENT_XML1);
        parse_str((string) parse_url($link, PHP_URL_QUERY), $qs);
        return isset($qs['url']) ? (string) $qs['url'] : $link;
    }
    return '';
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    fail(405, 'Method not allowed');
}

$id = isset($_GET['id']) ? (string) $_GET['id'] : '';
$q  = isset($_GET['q']) ? trim(preg_replace('/\s+/', ' ', (string) $_GET['q'])) : '';
$yt = isset($_GET['yt']) ? (string) $_GET['yt'] : '';

// feed.php?img=<article address>&t=<headline>   the story's own picture, as {img, url}
if (isset($_GET['img'])) {
    $page = trim((string) b64_param('img'));
    $title = substr(trim((string) b64_param('t')), 0, 200);
    if ($page === '' || strlen($page) > 2000 || !preg_match('#^https?://#i', $page)) fail(400, 'Give an article address');
    $key = 'img|' . $page;
    $hit = cache_get($key, 7 * 86400);
    if ($hit !== null) json_out($hit, 86400);
    $real = $page;
    if (strtolower((string) parse_url($page, PHP_URL_HOST)) === 'news.google.com') $real = $title !== '' ? bing_link($title) : '';
    $img = '';
    if ($real !== '') { $html = fetch_page($real); if ($html) $img = page_image($html, $real); }
    $out = ['img' => $img, 'url' => ($real !== $page ? $real : '')];
    cache_put($key, $out);
    json_out($out, $img ? 86400 : 3600);
}

// feed.php?ytfind=<channel link, @handle or channel id>   finds the channel, as {id, name}
if (isset($_GET['ytfind'])) {
    $s = trim((string) b64_param('ytfind'));
    if ($s === '' || strlen($s) > 200) fail(400, 'Give a channel link or @handle');
    $key = 'ytfind|' . strtolower($s);
    $hit = cache_get($key, 30 * 86400);
    if ($hit !== null) json_out($hit, 86400);
    $cid = ''; $name = '';
    if (preg_match('/(UC[A-Za-z0-9_-]{22})/', $s, $m)) {
        $cid = $m[1];
    } else {
        $path = '';
        if (preg_match('#^(?:https?://)?(?:www\.|m\.)?youtube\.com/(@|c/|user/)([^/?\#\s]+)#i', $s, $m)) $path = strtolower($m[1]) . rawurlencode(rawurldecode($m[2]));
        elseif (preg_match('/^@?([^\s\/?#@]{2,100})$/u', $s, $m)) $path = '@' . rawurlencode($m[1]);
        if ($path === '') fail(400, 'That does not look like a YouTube channel');
        $html = fetch_url('https://www.youtube.com/' . $path);
        if (is_string($html)) {
            if (preg_match('/"externalId":"(UC[A-Za-z0-9_-]{22})"/', $html, $m) || preg_match('#<link rel="canonical" href="https://www\.youtube\.com/channel/(UC[A-Za-z0-9_-]{22})"#', $html, $m)) $cid = $m[1];
            if (preg_match('/<meta property="og:title" content="([^"]*)"/', $html, $m)) $name = html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5);
        }
    }
    if ($cid === '') fail(404, 'Channel not found');
    $xml = fetch_url('https://www.youtube.com/feeds/videos.xml?channel_id=' . $cid);
    if (!looks_like_feed($xml)) fail(404, 'Channel not found');
    if ($name === '' && preg_match('#<title>(.*?)</title>#s', $xml, $m)) $name = html_entity_decode($m[1], ENT_QUOTES | ENT_XML1);
    $out = ['id' => $cid, 'name' => $name !== '' ? $name : $cid];
    cache_put($key, $out);
    json_out($out, 86400);
}

if ($id !== '') {
    if (!isset($FEEDS[$id])) fail(404, 'Unknown source');
    $targets = [$FEEDS[$id]];
    $ttl = FEED_TTL;
} elseif ($yt !== '') {
    // feed.php?yt=<channel id>   the latest uploads of one YouTube channel
    if (!preg_match('/^UC[A-Za-z0-9_-]{22}$/', $yt)) fail(400, 'Not a channel id');
    $targets = ['https://www.youtube.com/feeds/videos.xml?channel_id=' . $yt];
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
    fail(400, 'Give an id, a yt or a q');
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
