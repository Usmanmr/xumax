<?php
/*
  MNN (MaxNerdNews) feed helper.
  A web page is not allowed to read other sites' news feeds by itself, so the page asks this
  file and this file fetches them:
      feed.php?id=gamespot           one of the sites listed in $FEEDS
      feed.php?q=Netflix&days=7      a news search (streaming services and favourites)
      feed.php?yt=UC...              a YouTube channel's latest uploads
      feed.php?ytfind=@handle        looks up a YouTube channel
      feed.php?id=thr&pic=1a2b3c4d   the picture for one story in a feed (any of the forms above)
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
const USER_AGENT = 'Mozilla/5.0 (compatible; MNNReader/1.0; personal feed reader)';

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

function norm_title($s) {
    return strtolower(trim(preg_replace('/\s+/', ' ', preg_replace('/[^a-z0-9 ]+/i', ' ', $s))));
}

// Google News search results hide the article's address, so look the headline up on Bing News,
// which gives real addresses. Returns up to 4 [address, same story?] pairs, closest first; the others
// are different reports on the same news. MSN copies are skipped: their pages carry no picture tags.
function bing_links($title) {
    $xml = fetch_url('https://www.bing.com/news/search?q=' . rawurlencode($title) . '&format=rss');
    if (!looks_like_feed($xml)) return [];
    if (!preg_match_all('#<item>.*?<title>(.*?)</title>.*?<link>(.*?)</link>#s', $xml, $m, PREG_SET_ORDER)) return [];
    $want = norm_title($title);
    $all = [];
    foreach (array_slice($m, 0, 10) as $it) {
        $link = html_entity_decode($it[2], ENT_QUOTES | ENT_XML1);
        parse_str((string) parse_url($link, PHP_URL_QUERY), $qs);
        $url = isset($qs['url']) ? (string) $qs['url'] : $link;
        if (preg_match('#^https?://([^/]+\.)?(msn|bing)\.com/#i', $url)) continue;
        similar_text($want, norm_title(html_entity_decode($it[1], ENT_QUOTES | ENT_XML1)), $pct);
        $all[] = [$url, $pct];
    }
    usort($all, function ($x, $y) { return $y[1] <=> $x[1]; });
    return array_map(function ($x) { return [$x[0], $x[1] >= 72]; }, array_slice($all, 0, 4));
}

// A story's fingerprint: FNV-1a of its link, the same sum the app works out (fnv in index.html).
function fnv($s) {
    $h = 0x811c9dc5;
    $n = strlen($s);
    for ($i = 0; $i < $n; $i++) { $h ^= ord($s[$i]); $h = ($h * 0x01000193) & 0xffffffff; }
    return str_pad(dechex($h), 8, '0', STR_PAD_LEFT);
}

// [link, title] of the story in a feed whose link has this fingerprint. The link is read the way
// the app reads it: an Atom link's href (the alternate one), or an RSS link's text.
function find_story($xml, $pic) {
    if (!is_string($xml) || !class_exists('DOMDocument')) return null;
    $doc = new DOMDocument();
    if (!@$doc->loadXML($xml, LIBXML_NONET | LIBXML_NOCDATA)) return null;
    foreach (['item', 'entry'] as $tag) {
        foreach ($doc->getElementsByTagName($tag) as $el) {
            $link = '';
            foreach ($el->getElementsByTagName('link') as $l) {
                $href = $l->getAttribute('href');
                if ($href !== '') {
                    $rel = $l->getAttribute('rel') ?: 'alternate';
                    if ($rel === 'alternate') { $link = $href; break; }
                } else { $link = trim($l->textContent); break; }
            }
            if ($link === '' || fnv($link) !== $pic) continue;
            $t = $el->getElementsByTagName('title')->item(0);
            return [$link, $t ? trim($t->textContent) : ''];
        }
    }
    return null;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'GET') {
    fail(405, 'Method not allowed');
}

$id  = isset($_GET['id']) ? (string) $_GET['id'] : '';
$q   = isset($_GET['q']) ? trim(preg_replace('/\s+/', ' ', (string) $_GET['q'])) : '';
$yt  = isset($_GET['yt']) ? (string) $_GET['yt'] : '';
$pic = isset($_GET['pic']) ? (string) $_GET['pic'] : '';

// feed.php?ytfind=<@handle | channel id | c/name | user/name | v/<video id>>   finds a channel, as {id, name}
// (the app turns a pasted link into one of these first)
if (isset($_GET['ytfind'])) {
    $s = trim((string) $_GET['ytfind']);
    if ($s === '' || strlen($s) > 120) fail(400, 'Give a channel @handle');
    $key = 'ytfind|' . strtolower($s);
    $hit = cache_get($key, 30 * 86400);
    if ($hit !== null) json_out($hit, 86400);
    $cid = ''; $name = '';
    if (preg_match('/^(UC[A-Za-z0-9_-]{22})$/', $s, $m)) {
        $cid = $m[1];
    } else {
        $path = '';
        if (preg_match('#^v/([A-Za-z0-9_-]{11})$#', $s, $m)) $path = 'watch?v=' . $m[1];
        elseif (preg_match('#^(c|user)/([^/?\#\s]{1,100})$#i', $s, $m)) $path = strtolower($m[1]) . '/' . rawurlencode($m[2]);
        elseif (preg_match('/^@?([^\s\/?#@&=]{2,100})$/u', $s, $m)) $path = '@' . rawurlencode($m[1]);
        if ($path === '') fail(400, 'That does not look like a YouTube channel');
        $html = fetch_url('https://www.youtube.com/' . $path);
        if (is_string($html)) {
            if (strpos($path, 'watch') === 0) {
                if (preg_match('/"channelId":"(UC[A-Za-z0-9_-]{22})"/', $html, $m)) $cid = $m[1];
            } else {
                if (preg_match('/"externalId":"(UC[A-Za-z0-9_-]{22})"/', $html, $m) || preg_match('#<link rel="canonical" href="https://www\.youtube\.com/channel/(UC[A-Za-z0-9_-]{22})"#', $html, $m)) $cid = $m[1];
                if (preg_match('/<meta property="og:title" content="([^"]*)"/', $html, $m)) $name = html_entity_decode($m[1], ENT_QUOTES | ENT_HTML5);
            }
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

// The feed, from the cache while it is fresh enough, else from the source.
function get_feed($targets, $cacheDir, $cacheFile, $maxAge) {
    if (is_file($cacheFile) && (time() - filemtime($cacheFile)) < $maxAge) return file_get_contents($cacheFile);
    foreach ($targets as $target) {
        $body = fetch_url($target);
        if (looks_like_feed($body)) {
            if (!is_dir($cacheDir)) @mkdir($cacheDir, 0755, true);
            @file_put_contents($cacheFile, $body, LOCK_EX);
            return $body;
        }
    }
    return is_file($cacheFile) ? file_get_contents($cacheFile) : null;
}

// feed.php?<id, yt or q as above>&pic=<story fingerprint>   the picture for one story in that feed,
// as {img, url}. Only stories in feeds this helper serves can be looked up: the app never sends addresses.
if ($pic !== '') {
    if (!preg_match('/^[0-9a-f]{8}$/', $pic)) fail(400, 'Not a story fingerprint');
    $key = 'pic2|' . $pic . '|' . $targets[0];
    $hit = cache_get($key, 7 * 86400);
    // a found picture is kept for a week; "none found" only for an hour, then it looks again
    if ($hit !== null && ($hit['img'] !== '' || cache_get($key, 3600) !== null)) json_out($hit, $hit['img'] !== '' ? 86400 : 600);
    $story = find_story(get_feed($targets, $cacheDir, $cacheFile, 86400), $pic);
    if (!$story) fail(404, 'Story not found');
    [$link, $title] = $story;
    $tries = [[$link, true]];
    if (strtolower((string) parse_url($link, PHP_URL_HOST)) === 'news.google.com') {
        // "Headline - Source": search for the headline alone
        $tries = bing_links(preg_replace('/\s+-\s+[^-]{2,60}$/u', '', $title));
    }
    $img = ''; $url = '';
    foreach (array_slice($tries, 0, 3) as $i => [$page, $same]) {
        if ($i === 0 && $same && $page !== $link) $url = $page;   // the real address of this very story
        $html = fetch_page($page);
        if ($html && ($img = page_image($html, $page)) !== '') break;
    }
    // a different report on the same news may lend its picture, but the story keeps its own link
    $out = ['img' => $img, 'url' => $url];
    cache_put($key, $out);
    json_out($out, $img ? 86400 : 3600);
}

$body = get_feed($targets, $cacheDir, $cacheFile, $ttl);
if ($body === null) fail(502, 'The source did not answer');
send($body, (is_file($cacheFile) && (time() - filemtime($cacheFile)) < $ttl) ? $ttl : 60);
