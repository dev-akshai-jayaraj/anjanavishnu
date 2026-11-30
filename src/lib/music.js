/**
 * Background music controller (module singleton).
 * Plays a local audio file if one of `wedding.music.files` exists, otherwise the
 * YouTube video through the official IFrame Player API — from `start`
 * seconds, fading in, and looping back to `start` when it ends.
 */
import { wedding } from "../data/wedding";

const cfg = wedding.music;
const listeners = new Set();
let playing = false;
let initialized = false;
let wantPlay = false;
let resumeOnVisible = false;

const el = new Audio(); // created up front so a tap can unlock it before the song is ready
let audio = null; // file mode (set to `el` once the song is ready)
let player = null; // YouTube mode
let ytReady = false;
let fadeTimer = null;

const emit = () => listeners.forEach((fn) => fn(playing));
const setPlaying = (v) => {
  if (playing !== v) {
    playing = v;
    emit();
  }
};

export const subscribe = (fn) => {
  listeners.add(fn);
  fn(playing);
  return () => listeners.delete(fn);
};

function fadeIn(setVol, target) {
  clearInterval(fadeTimer);
  let v = 0;
  setVol(0);
  fadeTimer = setInterval(() => {
    v = Math.min(target, v + target / 20);
    setVol(v);
    if (v >= target) clearInterval(fadeTimer);
  }, 100);
}

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve();
  return new Promise((resolve) => {
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      resolve();
    };
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    document.head.appendChild(s);
  });
}

// Returns the URL of the first configured audio file that actually exists.
// (Checks the content type, since dev servers answer unknown paths with index.html.)
async function findAudioFile() {
  for (const f of cfg.files || []) {
    const url = `${import.meta.env.BASE_URL}${f}`;
    try {
      const res = await fetch(url, { method: "HEAD" });
      const type = res.headers.get("content-type") || "";
      if (res.ok && /^(audio|video)\//.test(type)) return url;
    } catch {
      /* try next */
    }
  }
  return null;
}

// Browsers can only jump to `start` if the host answers Range requests (206).
// Some hosts (e.g. Cloudflare Pages) send the whole file (200) instead, so the
// song would begin at 0:00. In that case keep the full file in memory, where
// seeking always works. "no-store" stops a cached copy from faking a 206.
async function seekableUrl(url) {
  try {
    const res = await fetch(url, { headers: { Range: "bytes=0-1" }, cache: "no-store" });
    if (res.status === 200) return URL.createObjectURL(await res.blob());
  } catch {
    /* fall back to streaming */
  }
  return url;
}

function setupFile(url) {
  audio = el;
  audio.preload = "metadata"; // when streaming, don't pull the whole track until the guest taps
  audio.src = url;
  audio.addEventListener("loadedmetadata", () => {
    if (audio.currentTime < cfg.start) audio.currentTime = cfg.start;
  });
  audio.addEventListener("play", () => setPlaying(true));
  audio.addEventListener("pause", () => setPlaying(false));
  audio.addEventListener("ended", () => {
    audio.currentTime = cfg.start;
    audio.play().catch(() => {});
  });
}

export async function initMusic(hostEl) {
  if (initialized) return;
  initialized = true;

  const fileUrl = await findAudioFile();
  if (fileUrl) {
    setupFile(await seekableUrl(fileUrl));
    if (wantPlay) {
      // guest tapped before the song was ready
      if (document.hidden) resumeOnVisible = true;
      else play();
    }
  } else if (cfg.youtubeId && hostEl) {
    loadYouTubeApi().then(() => {
      player = new window.YT.Player(hostEl, {
        width: 200,
        height: 200,
        videoId: cfg.youtubeId,
        playerVars: { start: cfg.start, autoplay: 0, controls: 0, playsinline: 1, rel: 0, disablekb: 1 },
        events: {
          onReady: () => {
            ytReady = true;
            if (wantPlay) startYouTube();
          },
          onStateChange: (e) => {
            const S = window.YT.PlayerState;
            if (e.data === S.PLAYING) setPlaying(true);
            else if (e.data === S.PAUSED) setPlaying(false);
            else if (e.data === S.ENDED) {
              player.seekTo(cfg.start, true);
              player.playVideo();
            }
          },
        },
      });
    });
  }

  // Be polite: pause when the guest switches away, resume when they return.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && playing) {
      resumeOnVisible = true;
      pause();
    } else if (!document.hidden && resumeOnVisible) {
      resumeOnVisible = false;
      play();
    }
  });
}

function startYouTube() {
  if (player.getCurrentTime?.() < cfg.start) player.seekTo(cfg.start, true);
  fadeIn((v) => player.setVolume(v), cfg.volume);
  player.playVideo();
}

// Call from a click/tap handler so the browser allows sound.
export function play() {
  wantPlay = true;
  if (audio) {
    if (audio.currentTime < cfg.start) audio.currentTime = cfg.start;
    fadeIn((v) => (audio.volume = v / 100), cfg.volume);
    audio.play().catch(() => setPlaying(false));
  } else if (ytReady) {
    startYouTube();
  } else {
    el.load(); // still loading: lets iPhones start the song later without another tap
  }
}

export function pause() {
  wantPlay = false;
  clearInterval(fadeTimer);
  if (audio) audio.pause();
  else if (ytReady) player.pauseVideo();
}

export const toggle = () => (playing ? pause() : play());
export const hasMusic = Boolean(cfg.files?.length || cfg.youtubeId);
export const musicSource = () => (audio ? "file" : player ? "youtube" : "none");

// Dev-only inspection hook (stripped from production builds).
if (import.meta.env.DEV) {
  window.__music = () => ({
    source: musicSource(),
    playing,
    time: audio ? +audio.currentTime.toFixed(1) : player?.getCurrentTime?.(),
    duration: audio ? +audio.duration.toFixed(1) : undefined,
  });
}
