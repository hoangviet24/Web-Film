export const PRODUCT = {
  name: "Fluent Media Player",
  subtitle: "Your Personal Cinema. Completely Local.",
  tagline:
    "A lightweight, local-first Windows movie library and video player built entirely with Rust.",
  platform: "Windows 10 (1809+) / Windows 11 x64",
  platformShort: "Windows 10/11 x64",
  repoOwner: "hoangviet24",
  repoName: "Fim-library-rust",
  repoUrl: "https://github.com/hoangviet24/Fim-library-rust",
  releasesUrl: "https://github.com/hoangviet24/Fim-library-rust/releases",
  authorUrl: "https://github.com/hoangviet24",
  authorHandle: "hoangviet24",
  cargoTomlUrl:
    "https://github.com/hoangviet24/Fim-library-rust/blob/main/Cargo.toml",
  installerFilename: "FluentMediaPlayer-Setup-x64.exe",
  portableFilename: "FluentMediaPlayer-Portable-x64.zip",
} as const;

export const GITHUB_API = {
  baseUrl: "https://api.github.com",
  repo: "https://api.github.com/repos/hoangviet24/Fim-library-rust",
  latestRelease:
    "https://api.github.com/repos/hoangviet24/Fim-library-rust/releases/latest",
  releases:
    "https://api.github.com/repos/hoangviet24/Fim-library-rust/releases",
  revalidateSeconds: 300,
} as const;

export const NAV_LINKS = [
  { label: "Overview", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Changelog", href: "/changelog" },
  { label: "About", href: "/about" },
] as const;

export const FOOTER_LINKS = {
  product: [
    { label: "Overview", href: "/" },
    { label: "Features", href: "/features" },
    { label: "Download", href: "/download" },
    { label: "Changelog", href: "/changelog" },
  ],
  project: [
    { label: "About", href: "/about" },
    { label: "Privacy", href: "/privacy" },
    { label: "GitHub Repository", href: PRODUCT.repoUrl, external: true },
    { label: "All Releases", href: PRODUCT.releasesUrl, external: true },
  ],
} as const;

export const SUPPORTED_VIDEO_FORMATS = [
  ".mp4",
  ".mkv",
  ".avi",
  ".mov",
  ".flv",
  ".wmv",
  ".webm",
  ".m4v",
  ".ts",
] as const;

export const SUPPORTED_SUBTITLE_FORMATS = [
  ".srt",
  ".ass",
  ".ssa",
  ".vtt",
] as const;

export interface ShortcutEntry {
  keys: string;
  action: string;
  category: "Playback" | "Navigation" | "Video & Audio" | "App";
}

export const KEYBOARD_SHORTCUTS: readonly ShortcutEntry[] = [
  { keys: "Space / Click video", action: "Play or pause playback", category: "Playback" },
  { keys: "Left / Right", action: "Seek backward or forward 5 seconds", category: "Playback" },
  { keys: "J / L", action: "Seek backward or forward 10 seconds", category: "Playback" },
  { keys: "0 – 9", action: "Jump to 0% – 90% of video duration", category: "Playback" },
  { keys: "[ / ]", action: "Adjust playback speed ±0.25x (0.25x – 4.0x)", category: "Playback" },
  { keys: "R", action: "Toggle single-episode loop", category: "Playback" },
  { keys: "P / Ctrl + Left", action: "Previous episode", category: "Navigation" },
  { keys: "N / Ctrl + Right", action: "Next episode", category: "Navigation" },
  { keys: "B", action: "Toggle playlist sidebar", category: "Navigation" },
  { keys: "F / F11 / Double-click", action: "Video Fullscreen (borderless cinema)", category: "Navigation" },
  { keys: "Shift + F", action: "Player Fullscreen (keeps playlist & controls)", category: "Navigation" },
  { keys: "Esc", action: "Exit fullscreen or close active dialog", category: "Navigation" },
  { keys: "Up / Down / Scroll", action: "Adjust volume ±5%", category: "Video & Audio" },
  { keys: "M", action: "Mute or unmute audio", category: "Video & Audio" },
  { keys: "S", action: "Cycle subtitle track", category: "Video & Audio" },
  { keys: "G / H", action: "Subtitle delay -100ms / +100ms", category: "Video & Audio" },
  { keys: "C", action: "Toggle aspect ratio mode (Fit / Fill)", category: "Video & Audio" },
  { keys: "F12", action: "Capture clean PNG screenshot", category: "Video & Audio" },
  { keys: "F1", action: "Open Settings & Shortcuts modal", category: "App" },
  { keys: "Ctrl + O", action: "Add movie folder to library", category: "App" },
  { keys: "O", action: "Open single video file", category: "App" },
];
