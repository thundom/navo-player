<p align="center"><img src="logo.png" width="112" alt="Navo Player"></p>

<h1 align="center">Navo Player</h1>

<p align="center"><b>One player. Six tools in one.</b><br>
Navo Player generates and translates subtitles with AI while the video plays, enhances picture and sound, merges, splits and compresses videos, repairs broken files and plays Dolby Vision videos in the right colours. Everything runs on your own PC, with no online service.</p>

<p align="center">
<a href="https://navoplayer.com/"><b>Website</b></a> ·
<a href="https://github.com/thundom/navo-player/releases/latest/download/NavoPlayer-Setup.exe"><b>Download for Windows</b></a> ·
<a href="https://github.com/thundom/navo-player/releases"><b>All releases</b></a> ·
<a href="https://navoplayer.com/cn/">中文介绍</a>
</p>

Navo Player (Chinese name: 快译全能播放器) is a video player for Windows 10 / 11. Besides playing videos, it:

- **translates subtitles with AI while the video plays**, entirely on your PC
- **enhances picture and sound**
- **merges, splits, compresses and converts** video files
- **repairs broken video files**
- **plays Dolby Vision Profile 5 in the right colours**

It is free for personal use. There are no ads, no account and no subscription.

## Download

| | File | Notes |
|---|---|---|
| Windows desktop app | [`NavoPlayer-Setup.exe`](https://github.com/thundom/navo-player/releases/latest/download/NavoPlayer-Setup.exe) | v1.13.2, about 140 MB |
| Emby plugin | [`Emby.AISubtitles.zip`](https://github.com/thundom/navo-player/releases/latest/download/Emby.AISubtitles.zip) | v1.2.0, for Linux / Docker / NAS / Windows |
| Checksums | [`SHA256SUMS.txt`](https://github.com/thundom/navo-player/releases/latest/download/SHA256SUMS.txt) | SHA-256 of the files above |

The desktop app can also be installed from the [Microsoft Store](https://apps.microsoft.com/detail/9n5ttc709xvj).

**Requirements:** Windows 10 or 11, 64-bit. A dedicated graphics card (NVIDIA, AMD or Intel) makes recognition faster, but it is not required.

The installer contains the player and both AI engines. The models that suit your hardware are downloaded the first time you use them. Later versions install in one click from **About / Check for updates…** inside the app.

**Latest: [v1.13.2](https://github.com/thundom/navo-player/releases/tag/v1.13.2).** Smart HD has an AI level for NVIDIA RTX graphics cards (RTX Video Super Resolution): low-resolution videos look clearer in full screen, also while subtitles are being generated, and an "AI HD" mark in the control bar shows when it is at work. Since 1.12.2, much faster: on our NVIDIA test PC, subtitles are made up to 2.7 times as fast with the same accuracy, and converting or compressing a video takes up to 77% less time at the same quality. The spoken language is now checked at several places in the video, so an unclear beginning no longer decides it. Since 1.11.0, speech recognition is much more accurate, with far fewer missed words in whispered and quiet dialogue, and a **local network interface** lets other software, and Navo Player on another PC, translate video subtitles with this computer. Finished subtitles can be generated or translated again from the button at the bottom right. Since 1.10.0, there is a private mode for shared computers: turn it on at the right of the title bar (Ctrl+Shift+N) and the videos you watch do not enter the play history, the playlist or the resume positions; subtitles generated meanwhile are deleted when the video closes. **Clear history** (Ctrl+Shift+Delete) lists what the player has recorded on the computer and clears what you tick. Since 1.9.2, pressing play after a video has ended plays it again from the start. Since 1.9.1, the seek bar is quicker: a click jumps as soon as the mouse button goes down, the knob and the time go to the new place at once, and dragging shows the picture as you go. Since 1.9.0, subtitles can be translated into 11 languages: Japanese, Korean, French, German, Spanish, Italian, Portuguese and Russian join Simplified Chinese, Traditional Chinese and English. Choose the language under **Translate to** in the main menu, in **Subtitle rules** in the settings, or in the first-start wizard. The subtitle rules follow the chosen language. Settings no longer need a Save button: they are saved when the settings window is closed. Subtitle files in the new languages next to a video (for example `.ja.srt`, `.fra.srt`) are recognised as existing subtitles.

## Highlights

### 1. AI subtitle translation while the video plays

Open a video that has no subtitles and start watching. The first subtitles appear within seconds, and about three minutes stay buffered ahead of the playhead, so seeking does not mean waiting. A whole film, or a whole folder of videos, can also be done in advance.

- **Recognises nearly 100 languages.** Whisper speech recognition detects the language from the audio by itself: English, Japanese, Korean, French, German, Spanish, Russian, Thai, Vietnamese and more. The translation goes into one of 11 languages: Simplified Chinese, Traditional Chinese, English, Japanese, Korean, French, German, Spanish, Italian, Portuguese or Russian.
- **Accurate, also when people whisper.** Since 1.11, far fewer words are missed in whispered and quiet dialogue.
- **Fast.** Since 1.12, a graphics card with enough memory works on several parts of the video at once: up to 2.7 times as fast on our NVIDIA test PC, with the same accuracy.
- **Runs locally, with no online service.** Recognition and translation both happen on your PC. Nothing is uploaded, and it works offline.
- **Subtitles are built into the video file.** The translation and the original are written into the `.mkv` / `.mp4` / `.mov` as subtitle tracks that can be switched on and off. Picture and sound are left exactly as they were.
- **Copy the file anywhere and the subtitles still work.** Because the subtitles are inside the video file, PotPlayer, VLC, Emby or Plex show them on another computer, an external drive or a NAS. Other formats get a `name.language.srt` file next to the video.
- **Dual, translated or original in one click.** A small line of the original under each translation is useful for language learners.
- **Subtitles you make are kept.** Stop halfway and the work is saved; next time it continues from where you were. Move or rename the video on the same PC and its subtitles are still recognised.

### 2. Private mode for shared computers

Flip the switch at the right of the title bar (Ctrl+Shift+N) and the videos you watch do not show up in the play history, the playlist, the resume positions or Windows' recent files.

![Navo Player with private mode on: the title bar is violet and the switch is at its right](img/private-mode-en.jpg)

- **No subtitles left behind.** Generated subtitles are deleted when the video closes, and the activity log does not name the video.
- **Works halfway through, too.** What this viewing has already recorded is taken back.
- **What you do on purpose is kept:** favourites, screenshots, batch jobs and subtitles written into a video.
- **Clear earlier records in one go.** "Clear history…" (Ctrl+Shift+Delete) lists what is recorded and how much of it; tick what to clear. Your video files are never touched.

![The "Clear playback history" window over the player](img/clear-history-en.jpg)

*Picture in the screenshots: Sintel, © Blender Foundation, CC BY 3.0.*

### 3. Picture enhancement

- **Smart HD:** adaptive sharpening on the graphics card, high-quality scaling and debanding in Low / Medium / High. It also works with hardware decoding.
- **AI HD for NVIDIA RTX graphics cards:** the "AI" level of Smart HD enlarges the picture with the card's own RTX Video Super Resolution, with nothing to download and also while subtitles are being generated. Super Resolution has to be on in the NVIDIA App (System > Video); the player reminds you when it is off. An "AI HD" mark in the control bar shows when it is at work. Not used for HDR videos or when the picture is not enlarged.
- **Picture presets:** Normal / Vivid / Cinema / Game, with brightness, contrast, saturation and hue to fine-tune.
- **Black bars and aspect ratio:** automatic letterbox cropping, common ratios, zoom and flip.

<p align="center"><img src="img/nvidia-vsr-compare.jpg" width="800" alt="The same picture enlarged the ordinary way and with AI HD: more detail in the hair, eyes and skin"></p>

<p align="center"><sub>From a 360p video, enlarged about three times during playback. Picture: Tears of Steel © Blender Foundation, mango.blender.org, CC BY 3.0.</sub></p>

### 4. Audio enhancement

- **Dialogue boost / night mode:** quiet lines become clear and explosions stop being harsh.
- **Voice boost, deep bass and surround:** a wider sound on headphones and ordinary speakers.
- **Volume up to 200%**, and an audio delay setting to fix sound that is out of sync.

### 5. Video editing: merge, split, compress, convert

**Video tools** in the main menu take care of everyday trimming and tidying. The original video is never changed.

- **Merge:** join several videos into one.
- **Split:** by length, by size, or into equal parts.
- **Compress:** re-encode to H.265 or AV1 for a much smaller file at the same clarity.
- **Convert:** changing only the container needs no re-encoding and is quick.
- **Fast with NVIDIA graphics cards:** hardware decoding and encoding work together. Since 1.12, this takes up to 77% less time on our test PC, at the same quality.

### 6. Repair broken video files

For videos from an interrupted download or recording that will not open, freeze halfway or show a garbled picture.

- **Check first:** finds the parts that cannot be played. This only reads the file.
- **Live repair:** playback skips the damaged parts by itself and writes nothing.
- **Repair and save:** the playable content is saved next to the video as a new `_fixed` file, without re-encoding.
- **Deep repair:** an MP4 / MOV that lost its index and will not open at all is rebuilt with the help of a healthy video from the same source.

Parts whose data is really gone cannot be brought back.

### 7. Dolby Vision, played in the right colours

Dolby Vision Profile 5 videos (common in streaming sources) store colour in their own way (IPT-PQ-C2). A player that does not support it shows the numbers as ordinary HDR, so the whole picture turns green and purple. Navo Player restores the colours from the Dolby Vision data in the file.

| A player without Dolby Vision | Navo Player |
|---|---|
| <img src="img/dolby-vision-unsupported.jpg" width="400" alt="The same picture in a player without Dolby Vision support: a green sky and pink trees"> | <img src="img/dolby-vision-correct.jpg" width="400" alt="A Dolby Vision Profile 5 video in Navo Player: correct colours"> |

*Illustration: the left picture is computed from the photo on the right the way Dolby Vision Profile 5 encodes colour. It is not a frame from a film. Photo: Alexandr Nadtoka / Unsplash.*

- **Just play:** the colours are right as soon as the video opens, with no plugin to install.
- **Compressing keeps the colours:** Video tools convert these videos to HDR10 first, so the result also looks right in other players and on TVs (needs a graphics card with Vulkan).
- **Video information on right-click:** codec, resolution, frame rate, bitrate and colour at a glance.

### 8. Local network interface: other software translates subtitles with this PC

Turn on **Share translation** under **Settings → LAN service**. Other software and other PCs on the same network can then have this computer translate video subtitles.

![The LAN service page: sharing is on, with the address for other software](img/lan-service-en.jpg)

*The address in the picture is an example; the page shows your own.*

- **OpenAI-compatible:** subtitle software that accepts its own API address uses `http://<this PC>:8765/v1` with any model name.
- **Simpler for your own programs:** send the text and the target language, get the translation back.

  ```bash
  curl http://192.168.1.20:8765/v1/translate -H "Content-Type: application/json" -d '{"text":"Hello","target":"ja"}'
  ```

- **Navo Player on another PC** can translate with this computer's graphics card: choose **Navo Player on another PC** as its translation method.
- **Speech recognition** can be shared the same way (`/v1/audio/transcriptions`).
- **Translated on this PC** with the built-in offline model, never an online service. Sharing is off by default, and an access key can be set.

## More features

- **Instant play.** Videos start immediately. The AI engines load in the background and recognise a short piece around the playhead first.
- **Progress you can see.** The progress bar shows which parts are recognised (blue) and translated (green).
- **Subtitle styling.** Font, size, colours, outline, shadow and a translucent box, with four one-click templates. Subtitles can be moved up or down to avoid subtitles burned into the picture (Ctrl+↑ / ↓).
- **Folder batch.** Tick, sort, pause and resume, even after a restart. Right-click any folder in Explorer to start.
- **Playlists, history and favourites.** Drop a folder in to make a playlist that plays on automatically. History remembers where you stopped.
- **Player basics.** 0.5× to 3× speed, A-B loop, screenshots, frame step, always on top, drag the window from anywhere, double-click to pause, mouse wheel for volume.
- **Interface languages:** English, Simplified Chinese, Traditional Chinese and Japanese.
- **One-click updates.** The installer is checked against the SHA-256 published with the release, the player reopens afterwards, and your settings and subtitles stay.

## How the live translation works

1. **Read ahead.** FFmpeg decodes only the audio, 40 seconds at a time, ahead of the playhead.
2. **Find the speech.** Silero VAD skips music and silence and cuts at natural pauses, which reduces made-up text.
3. **Recognise and translate.** Whisper transcribes. Tencent Hunyuan Hy-MT2 (built in, offline) or DeepSeek (optional, online) translates with context, so names stay consistent.
4. **Show.** Subtitles refresh on screen as they arrive. After a seek, the new position is filled in within seconds.

Reading a local file ahead of time is why the result is more accurate than live captions, and faster than generating a whole file before watching.

### Speed

| Hardware | Recognition speed | A whole 2-hour film |
|---|---|---|
| High-end NVIDIA graphics card (our test PC), large-v3-turbo model | over 100× real time (measured with 1.12) | about 1–2 min |
| 8 GB-class graphics card | 8–15× | about 10–15 min |
| CPU with 8 or more cores, small model | 4–10× | about 20–40 min |
| Low-power CPU | 1–3× | 1 hour or more (generate ahead) |

Only the first row was measured; treat the others as a rough guide. The app checks your hardware on first start and picks suitable settings.

### Translation engines

| Engine | Where it runs | Notes |
|---|---|---|
| Tencent Hunyuan Hy-MT2 | On your PC | Built in. A dedicated translation model that handles everyday dialogue well. |
| Hunyuan 7B | On your PC | Optional. Better with names, slang and long sentences. |
| DeepSeek API | Online | Optional. Only the subtitle text is sent, never video or audio. Costs a few cents per film. |

## Emby plugin

The plugin adds subtitles to new items in an Emby library automatically. It works on a NAS without a graphics card: recognition runs on the CPU, translation uses the built-in offline model or DeepSeek, or it can borrow the graphics card of a PC on your network that runs Navo Player.

It only works when needed, and every rule can be changed on the settings page:

- **English films:** skipped if English subtitles exist; otherwise English subtitles are created.
- **Foreign films:** Chinese subtitles are created when missing; an existing English subtitle is simply translated.
- **Chinese films:** skipped.

## Privacy

- Speech recognition and the built-in translation run on your PC. Your videos and audio are never uploaded.
- Only if you choose an online translation service such as DeepSeek is the subtitle text sent to that service.
- There is no account and no sign-in.

## FAQ

**Is it really free?**
Yes, for personal use: no ads, no account, no time limits. Commercial use is not allowed (see [License](#license)).

**Do I need a graphics card?**
No. A CPU with 8 or more cores handles live translation. On weaker CPUs, generate the subtitles for the whole film ahead of time.

**Can other players use the subtitles?**
Yes. By default they go inside `.mkv` / `.mp4` videos as switchable subtitle tracks (translation and original), which PotPlayer, VLC, mpv, Emby and Plex show directly.

**How do I update?**
Main menu → **About / Check for updates…** → **Check for updates**, then **Download and install**. You can also download the latest installer and install over the top. The Microsoft Store version is updated by the Store automatically.

**Why do Dolby Vision videos look green and purple in other players?**
See [Dolby Vision, played in the right colours](#6-dolby-vision-played-in-the-right-colours) above.

**The app used to have another name?**
Its Chinese name changed from 边播边译 to 快译全能播放器 in 1.5.2; the English name is still Navo Player. When upgrading from 1.5.1, install the new version (settings, history and models move over automatically), then uninstall the old "边播边译 Navo Player" entry in Windows Settings → Apps.

## Support the author

Navo Player is built in my spare time. If it saves you time, you can [buy me a coffee](https://buymeacoffee.com/navoplayer). It helps pay for the domain and keeps the updates coming.

## About this repository

This repository holds the website ([navoplayer.com](https://navoplayer.com/)), the releases and the issue tracker. The source code of the application is not published here. The "Source code" archives that GitHub attaches to each release contain the website files only.

Bug reports and suggestions are welcome in [Issues](https://github.com/thundom/navo-player/issues).

## License

**Free for personal use; commercial use is prohibited.** The full terms are in [LICENSE.md](LICENSE.md).

You may:

- install and use it free of charge on your own computers
- create and keep subtitles for personal viewing
- use the Emby plugin on your home media server

You may not:

- use it commercially, including inside a company or organisation
- sell, rent, distribute it for a fee or bundle it with a commercial product
- redistribute it with the copyright notices removed

For commercial licensing, contact the author through [Issues](https://github.com/thundom/navo-player/issues).

### Third-party components

Navo Player is built on open-source software. Each component stays under its own licence, and the limits above do not apply to the components themselves.

| Component | Used for | Licence |
|---|---|---|
| [whisper.cpp](https://github.com/ggml-org/whisper.cpp) | Speech recognition engine | MIT |
| [Whisper.net](https://github.com/sandrohanea/whisper.net) | .NET wrapper for whisper.cpp | MIT |
| OpenAI Whisper models | Speech recognition models (downloaded on first use) | MIT |
| Silero VAD | Speech detection | MIT |
| [llama.cpp](https://github.com/ggml-org/llama.cpp) | Engine for the built-in translation | MIT |
| [Tencent Hunyuan Hy-MT2](https://github.com/Tencent-Hunyuan/Hy-MT2) | Built-in offline translation model | Apache-2.0 |
| [mpv](https://github.com/mpv-player/mpv) | Video playback | GPL-2.0-or-later |
| [FFmpeg](https://ffmpeg.org/download.html) | Audio decoding and video tools | GPL-3.0-or-later (this build) |
| [untrunc](https://github.com/anthwlock/untrunc) | Rebuilding the index of broken MP4 / MOV files | GPL-2.0 |

mpv, FFmpeg and untrunc are shipped unmodified as separate programs in the `tools` folder of the installation; their source code is available at the links above. The complete list is in `THIRD-PARTY-NOTICES.txt` in the installation folder.

### Trademarks

Dolby and Dolby Vision are trademarks of Dolby Laboratories. NVIDIA and RTX are trademarks of NVIDIA Corporation. Navo Player is not affiliated with, certified by or endorsed by either company.
