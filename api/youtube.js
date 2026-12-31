// Fixed public Videos tabs, in YouTube's Latest order. Keep Shorts and live
// streams separate so an upcoming stream never replaces a playable video.
const channels = {
  iamjaneezy: 'UCkN8kNA3kbahGI3zdHQ-l7Q',
  theriddleplayground: 'UC3deGYWc7TEZN3UkKLTUdqA',
  iaffirmitnow: 'UCIQdsFUo7yyEUS7xmrQmyog'
};

async function recentVideos(handle, channelId) {
  const response = await fetch(`https://www.youtube.com/@${handle}/videos?hl=en`, {
    signal: AbortSignal.timeout(5500),
    headers: { 'Accept-Language': 'en' }
  });
  if (!response.ok) return [];
  const page = await response.text();
  // Parse only public video cards. Never evaluate script or serve remote HTML.
  const data = page.match(/var ytInitialData\s*=\s*(\{.*?\});\s*<\/script>/s);
  if (!data) return [];
  const parsed = JSON.parse(data[1]);
  if (parsed.metadata?.channelMetadataRenderer?.externalId !== channelId) return [];
  const tabs = parsed.contents?.twoColumnBrowseResultsRenderer?.tabs || [];
  const tab = tabs.find(item => item.tabRenderer?.selected)?.tabRenderer;
  if (tab?.title !== 'Videos') return [];
  const grid = tab.content?.richGridRenderer;
  const sort = grid?.header?.chipBarViewModel?.chips?.find(item => item.chipViewModel?.selected);
  if (sort && sort.chipViewModel.text !== 'Latest') return [];
  const videos = [];
  for (const row of grid?.contents || []) {
    const card = row.richItemRenderer?.content;
    const lockup = card?.lockupViewModel;
    const video = card?.videoRenderer;
    const id = lockup?.contentId || video?.videoId;
    const title = lockup?.metadata?.lockupMetadataViewModel?.title?.content ||
      video?.title?.runs?.[0]?.text;
    if (!id || !/^[\w-]{11}$/.test(id) || typeof title !== 'string' || !title.trim()) continue;
    if (videos.some(entry => entry.id === id)) continue;
    videos.push({ id, title: title.trim().slice(0, 180) });
    if (videos.length === 3) break;
  }
  return videos;
}

module.exports = async function youtube(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    return res.status(405).end();
  }
  const feeds = await Promise.all(Object.entries(channels).map(async ([handle, id]) => {
    const videos = await recentVideos(handle, id).catch(() => []);
    return [handle, videos];
  }));
  const complete = feeds.every(([, videos]) => videos.length);
  // Retry partial results quickly. A problem with one feed shouldn't hide the others.
  res.setHeader('Cache-Control', 'public, max-age=60');
  res.setHeader('Vercel-CDN-Cache-Control', complete ?
    'public, s-maxage=900, stale-while-revalidate=3600' : 'public, s-maxage=60');
  return res.status(200).json(Object.fromEntries(feeds));
};
