import axios from "axios";

const YT_API_KEY = process.env.YT_API_KEY;

// Convert ISO 8601 duration to seconds
function isoDurationToSeconds(iso) {
  const regex = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/;
  const m = iso.match(regex);
  if (!m) return 0;
  const h = parseInt(m[1] || '0', 10);
  const mMin = parseInt(m[2] || '0', 10);
  const s = parseInt(m[3] || '0', 10);
  return h * 3600 + mMin * 60 + s;
}

// Format seconds to hh:mm:ss or mm:ss
function formatSeconds(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  if (h > 0) return `${h}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
  return `${m}:${String(s).padStart(2,'0')}`;
}

export const fetchYouTubeMetadata = async (videoIds) => {
  const ids = videoIds.join(",");
  const response = await axios.get(
    `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails&id=${ids}&key=${YT_API_KEY}`
  );
  const items = response.data.items || [];

  const map = {};
  items.forEach((item) => {
    const vid = item.id;
    const snippet = item.snippet || {};
    const contentDetails = item.contentDetails || {};
    const durationIso = contentDetails.duration || "PT0S";
    const seconds = isoDurationToSeconds(durationIso);

    map[vid] = {
      videoId: vid,
      title: snippet.title || "",
      channelTitle: snippet.channelTitle || "",
      thumbnails: snippet.thumbnails || {},
      duration: formatSeconds(seconds),
      rawDuration: durationIso,
    };
  });

  return map;
};
