# YT-Downloader

Desktop media grabber pinned to **yt-dlp `2026.12.12`** and paired with **FFmpeg**, offering one-click 4K/8K MP4 stream merging, MP3/M4A audio extraction with embedded cover art, subtitle sidecars, and resumable playlist queues.
<img width="240" height="240" alt="images1" src="https://github.com/user-attachments/assets/167f9ba1-365c-4407-829b-cb0b8aba7f34" />
<img width="1434" height="756" alt="images2" src="https://github.com/user-attachments/assets/9ef91bd3-dbde-4cf6-9ffc-b7e436197e3a" />

## Stream Format Picker and Batch Playlist Queue

- **Updated `2026.12.12` extractors**: Tracks current YouTube client endpoints, chapter markers, thumbnail embedding, and multi-track audio language selectors.
- **Lossless FFmpeg container muxing**: Combines highest-bitrate VP9/AV1 video streams with Opus or AAC audio tracks into clean MP4/MKV outputs.
- **Audio-only batch mode**: Converts channel uploads or playlists straight to 320 kbps MP3, M4A, or FLAC with sanitized filenames and ID3 tags.
- **Proxy and rate-limit presets**: Configure SOCKS5/HTTP proxies, custom headers, and archive-log deduplication per queue profile.
<img width="620" height="322" alt="images3" src="https://github.com/user-attachments/assets/6a257697-c6ba-4cbd-afd4-aa08fd5d9325" />
<img width="576" height="273" alt="images4" src="https://github.com/user-attachments/assets/d255379a-4756-42bb-9805-b19a88545cda" />

## Application Views and Node.js Format Selector


The `files/` workspace ships a zero-dependency JavaScript ESM CLI (`package.json`, `src/formatSelector.mjs`) that builds deterministic `yt-dlp` argument matrices for 4K video, audio-only MP3, and playlist batch jobs.
<img width="652" height="471" alt="images5" src="https://github.com/user-attachments/assets/a1a2c713-d066-4d58-a52b-92f608e4a82c" />
<img width="300" height="168" alt="images6" src="https://github.com/user-attachments/assets/795bb4db-5888-4b72-ab2e-fc97cc207528" />
