#!/usr/bin/env node

const PRESETS = {
  "4k-mp4": {
    format: "bestvideo[height<=2160][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=2160]+bestaudio/best",
    mergeFormat: "mp4",
    extra: ["--embed-thumbnail", "--embed-chapters", "--add-metadata"]
  },
  "8k-av1": {
    format: "bestvideo[height<=4320][vcodec^=av01]+bestaudio[acodec=opus]/bestvideo+bestaudio",
    mergeFormat: "mkv",
    extra: ["--embed-chapters", "--write-auto-subs", "--sub-langs", "en.*"]
  },
  "mp3-320": {
    format: "bestaudio/best",
    mergeFormat: null,
    extra: ["-x", "--audio-format", "mp3", "--audio-quality", "0", "--embed-thumbnail", "--add-metadata"]
  }
};

export function buildJobSpec({ url, preset = "4k-mp4", outputDir = "./media", playlist = false }) {
  const cfg = PRESETS[preset];
  if (!cfg) {
    throw new Error(`Unknown preset '${preset}'. Choose one of: ${Object.keys(PRESETS).join(", ")}`);
  }
  const template = playlist
    ? `${outputDir}/%(playlist_title)s/%(playlist_index)03d - %(title)s.%(ext)s`
    : `${outputDir}/%(title)s [%(id)s].%(ext)s`;

  const args = ["-f", cfg.format, "-o", template, ...cfg.extra];
  if (cfg.mergeFormat) {
    args.push("--merge-output-format", cfg.mergeFormat);
  }
  args.push(playlist ? "--yes-playlist" : "--no-playlist");
  args.push(url);

  return {
    engine: "yt-dlp 2026.12.12",
    preset,
    playlist,
    outputTemplate: template,
    args
  };
}

function parseCli(argv) {
  const opts = {
    url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    preset: "4k-mp4",
    outputDir: "./media",
    playlist: false
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === "--url" && argv[i + 1]) opts.url = argv[++i];
    else if (k === "--preset" && argv[i + 1]) opts.preset = argv[++i];
    else if (k === "--out" && argv[i + 1]) opts.outputDir = argv[++i];
    else if (k === "--playlist") opts.playlist = true;
  }
  return opts;
}

if (process.argv[1] && process.argv[1].endsWith("formatSelector.mjs")) {
  const spec = buildJobSpec(parseCli(process.argv.slice(2)));
  console.log(JSON.stringify(spec, null, 2));
}
