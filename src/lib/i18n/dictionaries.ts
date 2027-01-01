import type { Locale } from "./types";

export const UI_COPY = {
  en: {
    skipToMain: "Skip to main content",
    nav: {
      overview: "Overview",
      features: "Features",
      changelog: "Changelog",
      about: "About",
      github: "GitHub",
      download: "Download",
      downloadWindows: "Download for Windows",
      viewGithub: "View on GitHub",
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      language: "Language",
      theme: "Appearance",
    },
    footer: {
      tagline:
        "Your Personal Cinema. Completely Local. An independent, local-first Windows x64 movie library and video player written in Rust with libVLC and SQLite.",
      licenseNote:
        "Declared under the MIT License in source metadata. UI icons by Heroicons (MIT). Media decoding powered by libVLC (LGPL).",
      productHeading: "Product",
      projectHeading: "Project",
      links: {
        overview: "Overview",
        features: "Features",
        download: "Download",
        changelog: "Changelog",
        about: "About",
        privacy: "Privacy",
        repo: "GitHub Repository",
        releases: "All Releases",
      },
      creditPrefix: "Open-source desktop software by",
    },
    hero: {
      latestPrefix: "Latest",
      fallbackRelease: "Windows Desktop Release",
      rustPowered: "Rust-powered",
      offlineFirst: "Offline-first",
      headlineLine1: "Your Personal Cinema.",
      headlineLine2: "Without Compromise.",
      subtext:
        "Fluent Media Player is a free, lightweight local movie library manager and offline video player for Windows 10/11 built entirely with Rust. Your movies, your data, your control — available in Installer and Portable editions.",
      ctaPrimary: "Download for Windows",
      ctaSecondary: "Explore Features",
      chipRust: "Built with Rust & libVLC",
      chipSqlite: "Local SQLite database",
      screenshotCaption:
        "Actual application screenshot — playback view with live seekbar thumbnail preview and episode playlist sidebar.",
      screenshotAlt:
        "Fluent Media Player video playback window with episode playlist sidebar and seekbar hover thumbnail preview",
    },
    philosophy: {
      eyebrow: "Product Philosophy",
      title: "Desktop software that respects your files and attention.",
      items: [
        {
          label: "LOCAL FIRST",
          title: "Your library stays on your machine",
          description:
            "Movies, series groupings, watch history, favorites, and cached thumbnails are stored locally on your Windows drive — ready to open offline.",
        },
        {
          label: "LIGHTWEIGHT",
          title: "Native speed, built in Rust",
          description:
            "Engineered with Rust, egui/eframe, and embedded libVLC. No Chromium runtime, no background web server, and minimal overhead while watching.",
        },
        {
          label: "YOUR CONTROL",
          title: "No accounts or subscriptions",
          description:
            "No mandatory sign-in, no cloud library dependency, and no subscription tier. Choose between a standard Windows Installer or a Portable ZIP.",
        },
      ],
    },
    showcase: {
      eyebrow: "Feature Showcase",
      title: "Thoughtfully engineered from library scan to final credits.",
      viewAll: "View all features",
      rows: [
        {
          eyebrow: "Library Management",
          title: "Built for local movie and series collections",
          description:
            "Add one or more folders on your PC and Fluent Media Player organizes standalone films and multi-season series automatically. Drop a folder directly onto the welcome screen to get started immediately.",
          imageAlt:
            "Fluent Media Player welcome screen showing drag-and-drop folder selection and recently watched resume card",
          caption: "Actual application screenshot — Welcome & Continue Watching view.",
          features: [
            {
              title: "Smart Movie Library",
              description:
                "Browse local collections in Grid or List views with a 65% cinematic hero slideshow and resume progress bars.",
            },
            {
              title: "Series and Season Grouping",
              description:
                "Parses folder structures (Season 2, SS1, OVA) and filenames (S01E05, EP12, Tập 24) offline into series cards.",
            },
            {
              title: "Advanced Search and Filtering",
              description:
                "Filter by watch status, format, resolution, and file size, or sort by name, duration, date added, and recently watched.",
            },
            {
              title: "Favorites",
              description:
                "Pin favorite movies and episodes from the context menu and access them in the dedicated Favorites tab.",
            },
          ],
        },
        {
          eyebrow: "Playback Engine",
          title: "Smooth native playback with effortless multitasking",
          description:
            "Powered by an embedded libVLC runtime, Fluent Media Player handles common video containers, subtitles, and audio tracks without extra codecs. Pop the video into an always-on-top Mini Player whenever you need to work alongside it.",
          imageAlt:
            "Fluent Media Player floating Mini Player window hovering over the main application interface",
          caption: "Actual application screenshot — Pop-out Mini Player (PiP) mode.",
          features: [
            {
              title: "Native Video Playback",
              description:
                "Direct libVLC decoding with zero-allocation ping-pong RGBA frame buffering and Windows display keep-awake.",
            },
            {
              title: "Subtitle and Audio Track Management",
              description:
                "Cycle embedded tracks, drag-and-drop external subtitles (.srt, .ass, .ssa, .vtt), and fine-tune sync delay.",
            },
            {
              title: "Floating Mini Player",
              description:
                "Always-on-top resizable pop-out viewport with one-click dock-back to return video to the main window.",
            },
            {
              title: "Chapter Markers",
              description:
                "Displays container chapter notches on both windowed and fullscreen seekbars with 168×94 hover thumbnails.",
            },
          ],
        },
        {
          eyebrow: "Automation & Windows Integration",
          title: "Maintains itself quietly on your PC",
          description:
            "Native Win32 folder watching picks up new downloads automatically, Windows Explorer Open With launches videos straight into playback, and offline audio fingerprinting identifies opening and ending segments across episodes.",
          imageAlt:
            "Windows 11 File Explorer Open With context menu displaying Fluent Media Player",
          caption: "Actual screenshot — Windows 11 Open With integration.",
          features: [
            {
              title: "Automatic Folder Monitoring",
              description:
                "Zero-dependency Win32 recursive watcher (FindFirstChangeNotificationW) with 650ms debounce for instant updates.",
            },
            {
              title: "Opening and Ending Detection",
              description:
                "Combines container chapters and parallel cross-episode audio fingerprinting 100% offline, preserving post-credits scenes.",
            },
            {
              title: "Playback History",
              description:
                "Resumes movies and episodes right where you paused with per-item progress tracking stored locally.",
            },
            {
              title: "Automatic Cache Cleanup",
              description:
                "Background housekeeper trims stale temp files, expired thumbnails (60 days / 150 MB cap), and old OP/ED caches.",
            },
            {
              title: "SQLite Persistence",
              description:
                "WAL-mode SQLite stores history, favorites, folders, and settings with SHA-256 verified rolling backups.",
            },
            {
              title: "GitHub-based Self-Updater",
              description:
                "Checks GitHub Releases over native WinHTTP TLS 1.3 and updates both Installer and Portable builds on demand.",
            },
          ],
        },
      ],
    },
    experience: {
      eyebrow: "Player Experience",
      title: "Designed for quiet, distraction-free viewing.",
      description:
        "Every control stays consistent across windowed mode, Player Fullscreen, and Video Fullscreen — with restrained Fluent surfaces made for comfortable viewing.",
      fullSheet: "Full shortcuts sheet",
      items: [
        {
          title: "Video Fullscreen",
          keys: "F / F11",
          description:
            "Borderless Windows 11 cinema mode (DWMWCP_DONOTROUND) with an auto-hiding HUD covering speed, subtitles, loop, screenshot, and chapter markers.",
        },
        {
          title: "Player Fullscreen",
          keys: "Shift + F",
          description:
            "Expands to a borderless full-screen window while keeping the episode playlist sidebar and playback controls visible.",
        },
        {
          title: "Picture-in-Picture",
          keys: "Mini",
          description:
            "Pop playback into an always-on-top resizable Mini Player window and dock it back anytime with one click.",
        },
        {
          title: "Subtitle Synchronization",
          keys: "G / H",
          description:
            "Shift subtitle timing in ±100ms increments directly from the keyboard or the subtitle popover, plus drag-and-drop external files.",
        },
        {
          title: "Audio Track Selection",
          keys: "Control Bar",
          description:
            "Switch between available embedded audio tracks and cycle embedded subtitle languages with the S key.",
        },
        {
          title: "Playback Speed Control",
          keys: "[ / ]",
          description:
            "Step playback speed by ±0.25x (0.25x – 4.0x) or pick common presets (0.5x – 2.0x) inside both windowed and fullscreen HUDs.",
        },
        {
          title: "Frame Screenshots",
          keys: "F12",
          description:
            "Capture clean, HUD-free native-resolution PNG frames straight into the application's screenshots folder.",
        },
        {
          title: "Keyboard Shortcuts",
          keys: "F1",
          description:
            "Control seeking (J/L, 0–9), volume, loop (R), Fit/Fill aspect ratio (C), and media keys without reaching for the mouse.",
        },
      ],
    },
    perfPrivacy: {
      eyebrow: "Performance & Privacy",
      title: "Native architecture. Transparent data handling.",
      description:
        "Fluent Media Player keeps core playback and library management strictly on your device. Its optional update check connects to GitHub Releases over Windows WinHTTP TLS 1.3.",
      archBtn: "Architecture",
      privacyBtn: "Privacy details",
      pillars: [
        {
          title: "Built entirely in Rust",
          description:
            "Compiled to a native x64 Windows executable (edition 2021) using egui/eframe with glow rendering and embedded libVLC.",
        },
        {
          title: "Local SQLite database",
          description:
            "Stores watch history, favorites, folders, and preferences in WAL-mode SQLite with rolling SHA-256 verified backups.",
        },
        {
          title: "Native Windows APIs",
          description:
            "Uses Win32 APIs via windows-sys for folder watching, Recycle Bin deletion, display keep-awake, single-instance IPC, and Open With.",
        },
        {
          title: "No mandatory cloud account",
          description:
            "Launch and watch immediately after installing or extracting. No registration, login screen, or subscription required.",
        },
        {
          title: "No mandatory online service",
          description:
            "Library scanning, series grouping, OP/ED detection, thumbnails, and playback operate offline without a backend server.",
        },
        {
          title: "Local media management",
          description:
            "Your video files stay in their original folders. App-owned logs redact %USERPROFILE%, and network access is used for GitHub updates.",
        },
      ],
    },
    cta: {
      title: "Your next movie night starts here.",
      description:
        "Download the free Windows Installer or the portable Windows video player ZIP directly from official GitHub Releases — no account or subscription required.",
      button: "Get Fluent Media Player",
      latestRelease: "Latest release:",
      hostedOnGithub: "Releases hosted on GitHub",
    },
    featuresPage: {
      eyebrow: "Features",
      title: "Everything you need for a local movie library.",
      description:
        "Every feature below is documented directly from the official Fluent Media Player Rust repository — no fabricated capabilities or cloud add-ons.",
      shortcutsBtn: "Keyboard Shortcuts",
      galleryTitle: "Real application screenshots",
      galleryHint: "Click any screenshot to inspect it at full size.",
      screenshots: [
        {
          title: "Playback & Episode Playlist",
          description:
            "Windowed playback with live seekbar hover thumbnail preview, playback speed dropdown, and episode sidebar.",
        },
        {
          title: "Floating Mini Player (PiP)",
          description:
            "Always-on-top resizable Mini Player window while the main viewport offers one-click dock-back.",
        },
        {
          title: "Welcome & Continue Watching",
          description:
            "Drag-and-drop folder or video file entry screen with recent playback resume state.",
        },
        {
          title: "Windows 11 Open With Integration",
          description:
            "Standard Installer registration places Fluent Media Player directly in Windows File Explorer context menus.",
        },
      ],
      groups: [
        {
          title: "Local-First Smart Film Library",
          description:
            "Organize movies and multi-season series entirely offline from your existing Windows folders.",
          items: [
            {
              title: "Grid & List Library Views",
              text: "Switch seamlessly between poster cards and compact list rows, topped by a 65% cinematic hero slideshow.",
            },
            {
              title: "Offline Series & Season Grouping",
              text: "Recognizes Show\\SS1, Season 2, OVA folders and S01E05, EP12, Tập 24, Phần 2 filenames automatically.",
            },
            {
              title: "Instant Search & Advanced Filters",
              text: "Filter by watch status, format, resolution, and file size. Sort by name, size, duration, date added, or recently watched.",
            },
            {
              title: "Favorites Collection",
              text: "Mark favorite movies and episodes from the context menu and browse them in the dedicated Favorites tab.",
            },
            {
              title: "Native Win32 Folder Watcher",
              text: "Recursive FindFirstChangeNotificationW monitoring with 650ms debounce reflects added, renamed, or deleted videos.",
            },
            {
              title: "Safe Local File Management",
              text: "Rename on disk, hide from library, send to Windows Recycle Bin, reveal in Explorer, and inspect 4-tab video properties.",
            },
          ],
        },
        {
          title: "Cinema-Grade Video Player",
          description:
            "Responsive playback powered by embedded libVLC with consistent controls across every display mode.",
          items: [
            {
              title: "Dual Fullscreen Modes",
              text: "Video Fullscreen (F / F11) hides everything except the auto-hiding HUD; Player Fullscreen (Shift + F) retains the playlist.",
            },
            {
              title: "Floating Mini Player (PiP)",
              text: "Always-on-top resizable pop-out window with one-click dock-back to the main player viewport.",
            },
            {
              title: "Subtitles & Sync Delay",
              text: "Cycle embedded tracks (S), drag-and-drop external subtitle files, and adjust timing by ±100ms (G / H).",
            },
            {
              title: "Audio Track Selection",
              text: "Pick alternate embedded audio streams directly from the player control bar.",
            },
            {
              title: "Smart Skip OP / ED",
              text: "Detects openings and endings offline via container chapters and 2-thread cross-episode audio fingerprinting, preserving post-credits.",
            },
            {
              title: "Chapter Markers & Preview",
              text: "Renders chapter notches on both windowed and fullscreen seekbars with 168×94 hover scene thumbnails.",
            },
            {
              title: "Speed, Loop & Aspect Ratio",
              text: "Adjust playback speed (0.25x – 4.0x), toggle single-episode loop (R), and switch Fit/Fill aspect modes (C).",
            },
            {
              title: "Clean Screenshots (F12)",
              text: "Saves HUD-free native-resolution PNG captures into the app's screenshots folder with an OSD confirmation toast.",
            },
            {
              title: "Display Keep-Awake & OSD",
              text: "Uses SetThreadExecutionState during active playback and displays a subtle top-center toast for control changes.",
            },
          ],
        },
        {
          title: "Maintenance, Storage & Reliability",
          description:
            "Built for long-term local libraries with predictable disk usage and zero external database servers.",
          items: [
            {
              title: "Playback History & Resume",
              text: "Tracks progress for each movie and episode in SQLite so you pick up right where you left off.",
            },
            {
              title: "WAL-Mode SQLite Persistence",
              text: "Crash-safe database storing library folders, watch history, favorites, and preferences with SHA-256 verified rolling backups.",
            },
            {
              title: "Automatic Cache Cleanup",
              text: "Background housekeeper sweeps stale temp WAVs, orphaned thumbnails (60 days / 150 MB cap), and old OP/ED caches (90 days).",
            },
            {
              title: "Zero-Allocation Buffering",
              text: "Reuses decoded RGBA frame buffers across frames and opportunistically replaces black thumbnails during live playback.",
            },
            {
              title: "Multilingual System Fonts",
              text: "Uses Windows fallback fonts (Segoe UI, Yu Gothic / Meiryo, Malgun Gothic, Microsoft YaHei, Segoe UI Emoji) for CJK & Vietnamese titles.",
            },
            {
              title: "Built-In GitHub Updater",
              text: "Native WinHTTP TLS 1.3 update checker supporting both Installed and Portable builds directly from GitHub Releases.",
            },
          ],
        },
      ],
      videoFormatsTitle: "Supported Video Formats",
      videoFormatsNote: "Configured in src/config/mod.rs and decoded via embedded libVLC.",
      subtitleFormatsTitle: "Supported External Subtitle Formats",
      subtitleFormatsNote: "Load via file picker or drag-and-drop directly onto the video canvas.",
      shortcutsTitle: "Keyboard Shortcuts",
      shortcutsSubtitleBefore: "Press",
      shortcutsSubtitleAfter:
        "inside Fluent Media Player to view this cheat sheet alongside storage and cache settings.",
      tableShortcut: "Shortcut",
      tableAction: "Action",
      tableCategory: "Category",
      categories: {
        Playback: "Playback",
        Navigation: "Navigation",
        "Video & Audio": "Video & Audio",
        App: "App",
      },
    },
    downloadPage: {
      eyebrow: "Download",
      title: "Get Fluent Media Player for Windows.",
      description:
        "Release metadata, file sizes, SHA-256 checksums, and download links are fetched dynamically from the official GitHub Releases API.",
      errorTitle: "Unable to load release assets automatically",
      errorSuffix:
        "Download links are never hardcoded or fabricated. Visit GitHub Releases directly to access verified installers and checksums.",
      viewAllReleases: "View all releases on GitHub",
      published: "Published",
      dateUnavailable: "Date unavailable",
      releasePage: "Release page on GitHub",
      installerTitle: "Installer",
      installerBadge: "Recommended",
      installerDesc:
        "Recommended for most Windows users who want seamless system integration.",
      installerBtn: "Download Installer",
      installerHighlights: [
        "Standard Windows installation via Inno Setup.",
        "Start menu shortcut and uninstaller integration.",
        "Windows Explorer \"Open With\" registration.",
        "Application data stored in %APPDATA%\\FluentMediaPlayer\\.",
      ],
      portableTitle: "Portable",
      portableBadge: "No Install",
      portableDesc:
        "For users who prefer a self-contained folder without modifying the Windows Registry.",
      portableBtn: "Download Portable",
      portableHighlights: [
        "No conventional installation required.",
        "Extract and run FluentMediaPlayer.exe directly.",
        "No Windows Registry writes.",
        "Application data stored in the portable ./data/ directory.",
      ],
      pkgLabel: "Package",
      sizeLabel: "File size",
      statusLabel: "Status",
      unavailable: "Unavailable",
      availableStatus: "Available from GitHub Releases",
      missingStatus: "Not included in this release",
      missingBtn: "Package unavailable in latest release",
      checksumLabel: "SHA-256 Checksum",
      startingDownload: "Starting download...",
      noAssetsNotice:
        "This release currently has no downloadable files attached. Check the GitHub releases page for older or updated builds.",
      extraAssetsTitle: "Additional release assets",
      downloadShort: "Download",
      servedNote: "All downloads are served directly from GitHub Releases over HTTPS.",
      tagLabel: "Tag:",
      reqTitle: "System Requirements",
      reqItems: [
        { label: "Operating System", value: "Windows 10 (1809+) / Windows 11 x64" },
        { label: "Architecture", value: "64-bit (x86_64)" },
        { label: "Runtime Included", value: "Embedded libVLC (no external codecs needed)" },
        { label: "Integrity", value: "Direct HTTPS download from GitHub Releases" },
      ],
      choosingTitle: "Choosing a package",
      tip1Before: "Verify downloads in PowerShell using",
      tip1After: "when checksums are published in the release notes.",
      tip2Before: "Portable mode activates automatically when",
      tip2Mid: "sits beside",
      tip3Before: "Review what changed in the latest version on the",
      tip3Link: "Changelog",
      tip3After: "page.",
    },
    changelogPage: {
      eyebrow: "Changelog",
      title: "Release History",
      description:
        "Official release notes, publication dates, and downloadable assets pulled live from GitHub Releases. Displayed newest first.",
      viewGithub: "View on GitHub",
      sourceNote:
        "Release notes below are pulled verbatim from GitHub Releases and sanitized before rendering.",
      errorTitle: "Unable to load releases from GitHub",
      errorSuffix: "You can browse the complete release history directly on GitHub.",
      openReleases: "Open GitHub Releases",
      emptyTitle: "No published releases found",
      emptyDesc: "No public releases are currently listed for this repository page.",
      checkReleases: "Check GitHub Releases",
      latestBadge: "Latest",
      prereleaseBadge: "Pre-release",
      githubReleaseBtn: "GitHub Release",
      unknownDate: "Unknown date",
      noNotes: "No release notes were provided for this release.",
      assetsLabel: "Release Assets",
      newer: "Newer releases",
      older: "Older releases",
      page: "Page",
    },
    aboutPage: {
      eyebrow: "About",
      title: "An independent Windows media player built for local collections.",
      description:
        "Fluent Media Player is an open-source desktop application created to provide a clean, fast, and completely local movie library and playback experience.",
      viewRepo: "View Repository",
      attributionTitle: "Attribution",
      attributionBody1: "Published on GitHub by",
      attributionBody2: "lists the package author metadata as",
      attributionBody3:
        "This website is strictly informational and does not represent a commercial company.",
      licenseTitle: "License",
      licenseDeclared: "Declared as the",
      licenseIn: "in",
      licenseAfter:
        "and the repository README. UI icons are from Heroicons (MIT); media decoding uses libVLC (LGPL).",
      licenseNoFile:
        "Note: GitHub repository metadata does not currently detect a standalone root LICENSE file.",
      statusTitle: "Repository Status",
      archivedBadge: "Archived on GitHub",
      activeBadge: "Active",
      fallbackBadge: "GitHub Repository",
      archivedNote:
        "The source repository is currently marked as archived on GitHub in read-only state. Existing releases remain accessible.",
      activeNote: "Source code, build scripts, and release packages are hosted on GitHub.",
      stackTitle: "Technology Stack",
      stackSubtitle: "Core runtime and packaging dependencies verified from",
      stackItems: [
        {
          name: "Rust (2021 Edition)",
          role: "Core desktop application binary compiled for x86_64-pc-windows-msvc.",
        },
        {
          name: "egui / eframe (0.31)",
          role: "Immediate-mode native UI rendering with glow backend and SVG icon support.",
        },
        {
          name: "libVLC",
          role: "Embedded 64-bit video/audio decoding engine, subtitles, chapters, and tracks.",
        },
        {
          name: "SQLite (rusqlite bundled)",
          role: "Local WAL-mode persistence for watch history, favorites, folders, and settings.",
        },
        {
          name: "Windows Native APIs (windows-sys)",
          role: "Folder watcher, Recycle Bin, display keep-awake, single-instance IPC, media keys, and WinHTTP.",
        },
        {
          name: "PowerShell",
          role: "Build, Portable ZIP packaging, installer automation, and SHA-256 verification scripts.",
        },
        {
          name: "Inno Setup",
          role: "Standard Windows installer packaging with Start Menu and Open With integration.",
        },
      ],
      archTitle: "Project Architecture",
      archSubtitle: "High-level module layout of the desktop application repository at",
      modules: [
        { path: "src/app/", desc: "Main application state, window orchestration, and event loops" },
        { path: "src/config/", desc: "Execution modes (Installed, Portable, Dev), paths, and supported extensions" },
        { path: "src/database/", desc: "SQLite WAL database schema, queries, and rolling backup logic" },
        { path: "src/filesystem/", desc: "Native Win32 folder watcher and local file operations" },
        { path: "src/history/", desc: "Playback resume history and legacy JSON migration" },
        { path: "src/library/", desc: "Directory scanning and offline series/season parsing" },
        { path: "src/player/", desc: "libVLC wrapper, frame buffering, OP/ED detection, and controls" },
        { path: "src/playlist/", desc: "Episode ordering and active playback queue state" },
        { path: "src/security/", desc: "Path guards, integrity checks, media guards, and privacy redaction" },
        { path: "src/thumbnail/", desc: "Thumbnail extraction, caching, and black-frame self-healing" },
        { path: "src/ui/", desc: "Fluent Dark egui views, hero banner, dialogs, and HUD" },
        { path: "src/updater/", desc: "GitHub Releases update checker and downloader via WinHTTP" },
      ],
    },
    privacyPage: {
      eyebrow: "Privacy",
      title: "Transparent about local storage and network access.",
      description:
        "Fluent Media Player keeps your library and viewing history on your device. Here is an accurate summary of what stays local and when network access occurs.",
      sections: [
        {
          title: "Local-first design",
          paragraphs: [
            "Fluent Media Player is designed to organize and play media files stored locally on your Windows PC. Core workflows — folder scanning, series/season parsing, thumbnail generation, OP/ED audio fingerprinting, and video playback — operate locally without requiring a backend server.",
            "The application does not require creating a user account, signing in, or subscribing to a cloud storage service.",
          ],
        },
        {
          title: "Where your data is stored",
          paragraphs: [
            "Depending on execution mode (verified in src/config/mod.rs), Fluent Media Player stores its SQLite database (library.db), watch history, favorites, settings, thumbnail cache, and backups in a single local directory:",
          ],
          list: [
            "Installed mode: %APPDATA%\\FluentMediaPlayer\\",
            "Portable mode (when portable.mode exists next to FluentMediaPlayer.exe): ./data/",
            "Development mode (cargo run): ./dev_data/",
          ],
        },
        {
          title: "Log sanitization & clearing app data",
          paragraphs: [
            "In src/security/privacy.rs, the sanitize_for_log helper redacts your Windows %USERPROFILE% path from logs and diagnostic strings before output.",
            "The clear_application_data helper restricts deletion strictly to application-owned items (library.db*, video_history.json*, thumb_cache/, optional backups/, and *.tmp files) inside the app's data directory and refuses to follow symlinks or remove user video files.",
          ],
        },
        {
          title: "Network access & the GitHub updater",
          paragraphs: [
            "Fluent Media Player is not strictly offline in every scenario because its built-in update checker (src/updater/mod.rs) makes HTTPS requests via native Windows WinHTTP to the GitHub API and GitHub Releases to check for and download newer versions.",
            "The updater requests api.github.com/repos/hoangviet24/Fim-library-rust/releases and downloads selected packages directly from github.com when you initiate an update.",
          ],
        },
        {
          title: "Scope of this privacy summary",
          paragraphs: [
            "This page summarizes behavior verified directly from the public repository documentation and inspected source modules (src/config/mod.rs, src/security/privacy.rs, and src/updater/mod.rs).",
            "No independent third-party security audit is claimed, and users who want to inspect every line of code or verify network behavior may review the public GitHub repository directly.",
          ],
        },
      ],
      websiteNoteTitle: "Website data note",
      websiteNoteBody:
        "This website fetches public repository and release metadata from GitHub's REST API on the server with caching. Downloading an installer or portable ZIP links directly to GitHub's servers, which are governed by GitHub's own privacy statement.",
      inspectRepo: "Inspect the source repository on GitHub",
    },
    notFound: {
      title: "Page not found",
      description: "The page you requested does not exist or may have moved.",
      backHome: "Back to Overview",
    },
  },
  vi: {
    skipToMain: "Chuyển tới nội dung chính",
    nav: {
      overview: "Tổng quan",
      features: "Tính năng",
      changelog: "Nhật ký",
      about: "Giới thiệu",
      github: "GitHub",
      download: "Tải về",
      downloadWindows: "Tải cho Windows",
      viewGithub: "Xem trên GitHub",
      openMenu: "Mở menu điều hướng",
      closeMenu: "Đóng menu điều hướng",
      language: "Ngôn ngữ",
      theme: "Giao diện",
    },
    footer: {
      tagline:
        "Rạp chiếu phim cá nhân của bạn. Hoàn toàn cục bộ. Ứng dụng quản lý thư viện phim và trình phát video độc lập cho Windows x64, viết bằng Rust cùng libVLC và SQLite.",
      licenseNote:
        "Khai báo theo giấy phép MIT trong mã nguồn. Biểu tượng UI từ Heroicons (MIT). Lõi giải mã đa phương tiện dùng libVLC (LGPL).",
      productHeading: "Sản phẩm",
      projectHeading: "Dự án",
      links: {
        overview: "Tổng quan",
        features: "Tính năng",
        download: "Tải về",
        changelog: "Nhật ký phát hành",
        about: "Giới thiệu",
        privacy: "Quyền riêng tư",
        repo: "Kho mã nguồn GitHub",
        releases: "Tất cả phiên bản",
      },
      creditPrefix: "Phần mềm mã nguồn mở phát triển bởi",
    },
    hero: {
      latestPrefix: "Mới nhất",
      fallbackRelease: "Phiên bản Windows Desktop",
      rustPowered: "Xây dựng bằng Rust",
      offlineFirst: "Ưu tiên ngoại tuyến",
      headlineLine1: "Rạp phim cá nhân.",
      headlineLine2: "Không thỏa hiệp.",
      subtext:
        "Ứng dụng thư viện phim và trình phát video mạnh mẽ, gọn nhẹ, được xây dựng hoàn toàn bằng Rust. Phim của bạn, dữ liệu của bạn, quyền kiểm soát của bạn. Mọi thứ đều lưu cục bộ.",
      ctaPrimary: "Tải cho Windows",
      ctaSecondary: "Khám phá tính năng",
      chipRust: "Rust & lõi libVLC tích hợp",
      chipSqlite: "Cơ sở dữ liệu SQLite cục bộ",
      screenshotCaption:
        "Ảnh chụp ứng dụng thực tế — giao diện phát video với xem trước thumbnail trên thanh tua và danh sách tập phim.",
      screenshotAlt:
        "Cửa sổ phát video Fluent Media Player với danh sách tập phim và xem trước thumbnail khi rê chuột trên thanh tua",
    },
    philosophy: {
      eyebrow: "Triết lý sản phẩm",
      title: "Phần mềm desktop tôn trọng tệp tin và sự tập trung của bạn.",
      items: [
        {
          label: "CỤC BỘ TRƯỚC TIÊN",
          title: "Thư viện nằm ngay trên máy tính",
          description:
            "Phim, nhóm phim bộ, lịch sử xem, mục yêu thích và thumbnail đều lưu trữ cục bộ trên ổ đĩa Windows — sẵn sàng mở ngay cả khi không có mạng.",
        },
        {
          label: "GỌN NHẸ",
          title: "Tốc độ native, viết bằng Rust",
          description:
            "Phát triển bằng Rust, egui/eframe và lõi libVLC tích hợp. Không dùng Chromium, không chạy web server nền, tối ưu tài nguyên khi xem.",
        },
        {
          label: "TOÀN QUYỀN KIỂM SOÁT",
          title: "Không tài khoản, không thuê bao",
          description:
            "Không bắt buộc đăng nhập, không phụ thuộc đám mây, không thu phí định kỳ. Tùy chọn bản cài đặt Windows chuẩn hoặc bản Portable giải nén chạy ngay.",
        },
      ],
    },
    showcase: {
      eyebrow: "Tính năng nổi bật",
      title: "Thiết kế chỉn chu từ lúc quét thư mục đến hết phim.",
      viewAll: "Xem tất cả tính năng",
      rows: [
        {
          eyebrow: "Quản lý thư viện",
          title: "Tối ưu cho bộ sưu tập phim lẻ và phim bộ cục bộ",
          description:
            "Thêm một hoặc nhiều thư mục trên máy tính, Fluent Media Player sẽ tự động sắp xếp phim lẻ và phim nhiều mùa. Kéo thả trực tiếp thư mục vào màn hình chính để bắt đầu ngay.",
          imageAlt:
            "Màn hình chào mừng của Fluent Media Player với khu vực kéo thả thư mục và thẻ tiếp tục xem gần đây",
          caption: "Ảnh chụp ứng dụng thực tế — Màn hình chính & Tiếp tục xem.",
          features: [
            {
              title: "Thư viện phim thông minh",
              description:
                "Duyệt kho phim ở chế độ Lưới hoặc Danh sách, kèm Hero Banner điện ảnh tỷ lệ 65% và thanh tiến độ xem.",
            },
            {
              title: "Tự gom phim bộ & mùa",
              description:
                "Phân tích cấu trúc thư mục (Season 2, SS1, OVA) và tên tệp (S01E05, EP12, Tập 24) hoàn toàn ngoại tuyến.",
            },
            {
              title: "Tìm kiếm & bộ lọc nâng cao",
              description:
                "Lọc theo trạng thái xem, định dạng, độ phân giải, dung lượng; sắp xếp theo tên, thời lượng, ngày thêm hoặc xem gần đây.",
            },
            {
              title: "Yêu thích",
              description:
                "Đánh dấu phim và tập yêu thích từ menu chuột phải và truy cập nhanh trong tab Yêu thích riêng.",
            },
          ],
        },
        {
          eyebrow: "Trình phát video",
          title: "Phát mượt native, đa nhiệm dễ dàng",
          description:
            "Tích hợp sẵn lõi giải mã libVLC nên Fluent Media Player đọc tốt các định dạng phổ biến, phụ đề và kênh âm thanh mà không cần cài thêm codec. Thu nhỏ sang Mini Player luôn nổi khi cần làm việc song song.",
          imageAlt:
            "Cửa sổ Mini Player nổi của Fluent Media Player đang phát video phía trên giao diện chính",
          caption: "Ảnh chụp ứng dụng thực tế — Chế độ Mini Player nổi (PiP).",
          features: [
            {
              title: "Phát video native",
              description:
                "Giải mã trực tiếp qua libVLC với bộ đệm khung hình RGBA ping-pong và tự giữ màn hình sáng khi phát.",
            },
            {
              title: "Quản lý phụ đề & âm thanh",
              description:
                "Chuyển kênh nhúng sẵn, kéo thả phụ đề ngoài (.srt, .ass, .ssa, .vtt) và tinh chỉnh độ trễ đồng bộ.",
            },
            {
              title: "Mini Player nổi (PiP)",
              description:
                "Cửa sổ phát nổi luôn ở trên cùng, tùy ý thay đổi kích thước và thu hồi về khung chính bằng một cú nhấp.",
            },
            {
              title: "Đánh dấu Chapter",
              description:
                "Hiển thị mốc chapter trên thanh tua cả chế độ cửa sổ và toàn màn hình kèm xem trước thumbnail 168×94.",
            },
          ],
        },
        {
          eyebrow: "Tự động hóa & tích hợp Windows",
          title: "Tự chăm sóc kho phim âm thầm trên máy bạn",
          description:
            "Trình theo dõi thư mục Win32 tự nhận video mới tải về, menu Mở bằng (Open With) của Windows Explorer phát trực tiếp video, và công nghệ nhận diện dấu vân tay âm thanh ngoại tuyến giúp tự phát hiện đoạn Opening/Ending.",
          imageAlt:
            "Menu chuột phải Mở bằng (Open With) trên Windows 11 File Explorer hiển thị Fluent Media Player",
          caption: "Ảnh chụp thực tế — Tích hợp Mở bằng (Open With) trên Windows 11.",
          features: [
            {
              title: "Theo dõi thư mục tự động",
              description:
                "Dùng Win32 API đệ quy (FindFirstChangeNotificationW) độ trễ 650ms, tự cập nhật khi thêm, đổi tên hoặc xóa video.",
            },
            {
              title: "Nhận diện Opening & Ending",
              description:
                "Kết hợp chapter nhúng và so chéo dấu vân tay âm thanh giữa các tập hoàn toàn ngoại tuyến, giữ nguyên post-credits.",
            },
            {
              title: "Lịch sử phát",
              description:
                "Ghi nhớ chính xác vị trí tạm dừng cho từng phim và từng tập trong cơ sở dữ liệu cục bộ.",
            },
            {
              title: "Tự dọn rác & cache",
              description:
                "Tiến trình nền dọn tệp tạm, thumbnail hết hạn (60 ngày / giới hạn 150 MB) và cache OP/ED cũ.",
            },
            {
              title: "Lưu trữ SQLite bền vững",
              description:
                "SQLite chế độ WAL lưu lịch sử, yêu thích, thư mục và cài đặt kèm sao lưu xoay vòng kiểm tra SHA-256.",
            },
            {
              title: "Tự cập nhật từ GitHub",
              description:
                "Kiểm tra GitHub Releases qua WinHTTP TLS 1.3 native, hỗ trợ nâng cấp cho cả bản Installer lẫn Portable.",
            },
          ],
        },
      ],
    },
    experience: {
      eyebrow: "Trải nghiệm trình phát",
      title: "Tập trung hoàn toàn vào khung hình phim.",
      description:
        "Hệ thống điều khiển đồng bộ giữa chế độ cửa sổ, Toàn màn hình trình phát và Toàn màn hình video — thiết kế dịu mắt, gọn gàng.",
      fullSheet: "Bảng phím tắt đầy đủ",
      items: [
        {
          title: "Toàn màn hình video",
          keys: "F / F11",
          description:
            "Chế độ không viền Windows 11 (DWMWCP_DONOTROUND) với thanh HUD tự ẩn gồm tốc độ, phụ đề, lặp, chụp ảnh và chapter.",
        },
        {
          title: "Toàn màn hình trình phát",
          keys: "Shift + F",
          description:
            "Mở rộng cửa sổ không viền nhưng vẫn giữ danh sách tập phim và thanh điều khiển đầy đủ.",
        },
        {
          title: "Picture-in-Picture",
          keys: "Mini",
          description:
            "Tách video sang cửa sổ Mini Player nổi luôn ở trên cùng và thu hồi lại cửa sổ chính bất cứ lúc nào.",
        },
        {
          title: "Đồng bộ phụ đề",
          keys: "G / H",
          description:
            "Dịch thời gian phụ đề theo bước ±100ms trực tiếp bằng phím tắt hoặc popover, hỗ trợ kéo thả phụ đề ngoài.",
        },
        {
          title: "Chọn kênh âm thanh",
          keys: "Thanh điều khiển",
          description:
            "Chuyển đổi giữa các luồng âm thanh nhúng và xoay vòng ngôn ngữ phụ đề bằng phím S.",
        },
        {
          title: "Tốc độ phát",
          keys: "[ / ]",
          description:
            "Tăng/giảm theo bước ±0.25x (0.25x – 4.0x) hoặc chọn nhanh mốc 0.5x – 2.0x ngay trong chế độ toàn màn hình.",
        },
        {
          title: "Chụp ảnh khung hình",
          keys: "F12",
          description:
            "Lưu ảnh PNG độ phân giải gốc sạch HUD thẳng vào thư mục screenshots của ứng dụng.",
        },
        {
          title: "Phím tắt đầy đủ",
          keys: "F1",
          description:
            "Tua nhanh (J/L, 0–9), âm lượng, lặp tập (R), chuyển Fit/Fill (C) và hỗ trợ phím Media vật lý.",
        },
      ],
    },
    perfPrivacy: {
      eyebrow: "Hiệu năng & Quyền riêng tư",
      title: "Kiến trúc native. Minh bạch dữ liệu.",
      description:
        "Fluent Media Player giữ toàn bộ thao tác phát và quản lý thư viện trên máy của bạn. Chỉ tính năng kiểm tra cập nhật mới kết nối GitHub Releases qua Windows WinHTTP TLS 1.3.",
      archBtn: "Kiến trúc",
      privacyBtn: "Chi tiết riêng tư",
      pillars: [
        {
          title: "Xây dựng hoàn toàn bằng Rust",
          description:
            "Biên dịch thành tệp thực thi Windows x64 native (edition 2021) với egui/eframe (glow) và lõi libVLC tích hợp.",
        },
        {
          title: "Cơ sở dữ liệu SQLite cục bộ",
          description:
            "Lưu lịch sử xem, yêu thích, thư mục và cài đặt trong SQLite WAL kèm sao lưu xoay vòng xác minh SHA-256.",
        },
        {
          title: "Windows Native APIs",
          description:
            "Dùng Win32 API qua windows-sys cho theo dõi thư mục, Thùng rác, giữ sáng màn hình, single-instance IPC và Open With.",
        },
        {
          title: "Không bắt buộc tài khoản",
          description:
            "Mở lên và xem ngay sau khi cài đặt hoặc giải nén. Không đăng ký, không đăng nhập, không gói thuê bao.",
        },
        {
          title: "Không cần dịch vụ online",
          description:
            "Quét thư viện, gom nhóm phim bộ, nhận diện OP/ED, trích thumbnail và phát video đều chạy ngoại tuyến.",
        },
        {
          title: "Quản lý media cục bộ",
          description:
            "Tệp video giữ nguyên vị trí gốc. Nhật ký ứng dụng tự ẩn %USERPROFILE%; kết nối mạng chỉ phục vụ cập nhật GitHub.",
        },
      ],
    },
    cta: {
      title: "Đêm phim tiếp theo bắt đầu từ đây.",
      description:
        "Chọn bản cài đặt Windows Installer chuẩn hoặc gói Portable giải nén chạy ngay trực tiếp từ GitHub Releases.",
      button: "Tải Fluent Media Player",
      latestRelease: "Phiên bản mới nhất:",
      hostedOnGithub: "Phát hành qua GitHub Releases",
    },
    featuresPage: {
      eyebrow: "Tính năng",
      title: "Mọi thứ bạn cần cho thư viện phim cục bộ.",
      description:
        "Toàn bộ tính năng dưới đây được tổng hợp trực tiếp từ kho mã nguồn Rust chính thức của Fluent Media Player — không thêu dệt hay phụ thuộc đám mây.",
      shortcutsBtn: "Phím tắt",
      galleryTitle: "Ảnh chụp ứng dụng thực tế",
      galleryHint: "Nhấn vào từng ảnh để xem ở kích thước đầy đủ.",
      screenshots: [
        {
          title: "Phát video & Danh sách tập",
          description:
            "Giao diện phát cửa sổ kèm xem trước thumbnail trên thanh tua, menu tốc độ và thanh danh sách tập.",
        },
        {
          title: "Mini Player nổi (PiP)",
          description:
            "Cửa sổ Mini Player luôn ở trên cùng có thể đổi kích thước và nút thu hồi nhanh về cửa sổ chính.",
        },
        {
          title: "Màn hình chính & Tiếp tục xem",
          description:
            "Khu vực kéo thả thư mục hoặc tệp video cùng thẻ tiếp tục xem gần đây.",
        },
        {
          title: "Tích hợp Mở bằng (Open With) Windows 11",
          description:
            "Bản Installer tự đăng ký Fluent Media Player vào menu chuột phải Windows File Explorer.",
        },
      ],
      groups: [
        {
          title: "Thư viện phim thông minh (Cục bộ)",
          description:
            "Tổ chức phim lẻ và phim bộ nhiều mùa hoàn toàn ngoại tuyến từ thư mục có sẵn trên Windows.",
          items: [
            {
              title: "Chế độ Lưới & Danh sách",
              text: "Chuyển đổi mượt mà giữa dạng thẻ poster và dòng gọn gàng, kèm Hero Banner tỷ lệ 65%.",
            },
            {
              title: "Gom nhóm Phim bộ & Mùa ngoại tuyến",
              text: "Nhận diện thư mục Show\\SS1, Season 2, OVA và tên tệp S01E05, EP12, Tập 24, Phần 2 tự động.",
            },
            {
              title: "Tìm kiếm nhanh & Bộ lọc nâng cao",
              text: "Lọc theo trạng thái xem, định dạng, độ phân giải, dung lượng; sắp xếp theo tên, dung lượng, thời lượng hoặc ngày thêm.",
            },
            {
              title: "Bộ sưu tập Yêu thích",
              text: "Đánh dấu phim/tập yêu thích qua menu chuột phải và mở nhanh trong tab Yêu thích riêng.",
            },
            {
              title: "Trình theo dõi thư mục Win32",
              text: "Giám sát đệ quy bằng FindFirstChangeNotificationW (debounce 650ms) để cập nhật video thêm, đổi tên hoặc xóa.",
            },
            {
              title: "Quản lý tệp an toàn",
              text: "Đổi tên trên ổ đĩa, ẩn khỏi thư viện, chuyển vào Thùng rác Windows, mở trong Explorer và xem thuộc tính 4 tab.",
            },
          ],
        },
        {
          title: "Trình phát video chuẩn rạp phim",
          description:
            "Phát mượt nhờ lõi libVLC tích hợp với bộ điều khiển nhất quán ở mọi chế độ hiển thị.",
          items: [
            {
              title: "Hai chế độ Toàn màn hình",
              text: "Video Fullscreen (F / F11) ẩn hết ngoại trừ HUD tự ẩn; Player Fullscreen (Shift + F) giữ nguyên danh sách tập.",
            },
            {
              title: "Mini Player nổi (PiP)",
              text: "Cửa sổ nổi luôn trên cùng, đổi kích thước tự do và nút thu hồi về khung chính.",
            },
            {
              title: "Phụ đề & Đồng bộ độ trễ",
              text: "Xoay vòng phụ đề nhúng (S), kéo thả phụ đề ngoài và tinh chỉnh độ trễ ±100ms (G / H).",
            },
            {
              title: "Chọn kênh âm thanh",
              text: "Chọn luồng âm thanh nhúng khác trực tiếp từ thanh điều khiển trình phát.",
            },
            {
              title: "Tự bỏ qua Opening / Ending",
              text: "Nhận diện ngoại tuyến bằng chapter nhúng và so chéo dấu vân tay âm thanh 2 luồng, giữ nguyên cảnh post-credits.",
            },
            {
              title: "Mốc Chapter & Xem trước",
              text: "Hiển thị vạch chapter trên thanh tua cả chế độ cửa sổ lẫn toàn màn hình kèm thumbnail 168×94.",
            },
            {
              title: "Tốc độ, Lặp & Tỷ lệ khung hình",
              text: "Chỉnh tốc độ (0.25x – 4.0x), bật lặp 1 tập (R) và chuyển nhanh Fit/Fill (C).",
            },
            {
              title: "Chụp ảnh sạch (F12)",
              text: "Lưu ảnh PNG độ phân giải gốc không dính HUD vào thư mục screenshots kèm thông báo OSD.",
            },
            {
              title: "Giữ sáng màn hình & OSD",
              text: "Dùng SetThreadExecutionState khi phát và hiển thị toast mảnh ở giữa trên khi chỉnh thông số.",
            },
          ],
        },
        {
          title: "Bảo trì, Lưu trữ & Độ tin cậy",
          description:
            "Tối ưu cho thư viện lớn dài hạn với dung lượng cache có kiểm soát và không cần database server.",
          items: [
            {
              title: "Lịch sử phát & Tiếp tục xem",
              text: "Lưu tiến độ từng phim và tập trong SQLite để xem tiếp đúng vị trí tạm dừng.",
            },
            {
              title: "SQLite chế độ WAL",
              text: "Lưu trữ an toàn thư mục, lịch sử, yêu thích và tùy chọn kèm sao lưu xoay vòng kiểm tra SHA-256.",
            },
            {
              title: "Tự động dọn cache",
              text: "Tiến trình nền dọn WAV tạm, thumbnail mồ côi (60 ngày / 150 MB) và cache OP/ED quá hạn (90 ngày).",
            },
            {
              title: "Bộ đệm không cấp phát lại",
              text: "Tái sử dụng vùng nhớ khung hình RGBA và tự thay thế thumbnail bị đen ngay khi đang phát.",
            },
            {
              title: "Phông chữ đa ngôn ngữ",
              text: "Tận dụng phông hệ thống Windows (Segoe UI, Yu Gothic, Malgun Gothic, Microsoft YaHei, Emoji) để hiển thị chuẩn tiếng Việt và CJK.",
            },
            {
              title: "Cập nhật GitHub tích hợp",
              text: "Kiểm tra cập nhật qua WinHTTP TLS 1.3 native, hỗ trợ cả bản Installer lẫn Portable từ GitHub Releases.",
            },
          ],
        },
      ],
      videoFormatsTitle: "Định dạng video hỗ trợ",
      videoFormatsNote: "Cấu hình tại src/config/mod.rs và giải mã bằng lõi libVLC tích hợp.",
      subtitleFormatsTitle: "Định dạng phụ đề ngoài hỗ trợ",
      subtitleFormatsNote: "Mở bằng hộp thoại chọn tệp hoặc kéo thả trực tiếp vào khung video.",
      shortcutsTitle: "Bảng phím tắt",
      shortcutsSubtitleBefore: "Nhấn",
      shortcutsSubtitleAfter:
        "bên trong Fluent Media Player để mở bảng phím tắt kèm cài đặt lưu trữ và dọn dẹp cache.",
      tableShortcut: "Phím tắt",
      tableAction: "Thao tác",
      tableCategory: "Nhóm",
      categories: {
        Playback: "Phát lại",
        Navigation: "Điều hướng",
        "Video & Audio": "Video & Âm thanh",
        App: "Ứng dụng",
      },
    },
    downloadPage: {
      eyebrow: "Tải về",
      title: "Tải Fluent Media Player cho Windows.",
      description:
        "Thông tin phiên bản, dung lượng tệp, mã SHA-256 và liên kết tải được lấy trực tiếp từ GitHub Releases API.",
      errorTitle: "Không thể tự động tải danh sách tệp phát hành",
      errorSuffix:
        "Ứng dụng không bao giờ dùng link giả hay hardcode. Hãy mở trực tiếp GitHub Releases để tải bản cài đặt và đối chiếu checksum.",
      viewAllReleases: "Xem tất cả phiên bản trên GitHub",
      published: "Phát hành",
      dateUnavailable: "Chưa rõ ngày",
      releasePage: "Trang phát hành GitHub",
      installerTitle: "Bản cài đặt (Installer)",
      installerBadge: "Khuyên dùng",
      installerDesc:
        "Phù hợp với đa số người dùng Windows muốn tích hợp đầy đủ vào hệ thống.",
      installerBtn: "Tải bản Installer",
      installerHighlights: [
        "Cài đặt chuẩn Windows qua Inno Setup.",
        "Tích hợp Start Menu và trình gỡ cài đặt.",
        "Đăng ký menu chuột phải \"Open With\" trên Windows Explorer.",
        "Dữ liệu ứng dụng lưu tại %APPDATA%\\FluentMediaPlayer\\.",
      ],
      portableTitle: "Bản di động (Portable)",
      portableBadge: "Không cần cài",
      portableDesc:
        "Dành cho người dùng thích thư mục độc lập, không ghi thay đổi vào Windows Registry.",
      portableBtn: "Tải bản Portable",
      portableHighlights: [
        "Không cần cài đặt thông thường.",
        "Giải nén và chạy trực tiếp FluentMediaPlayer.exe.",
        "Không ghi vào Windows Registry.",
        "Dữ liệu ứng dụng lưu trong thư mục ./data/ đi kèm.",
      ],
      pkgLabel: "Tên gói",
      sizeLabel: "Dung lượng",
      statusLabel: "Trạng thái",
      unavailable: "Không khả dụng",
      availableStatus: "Sẵn sàng từ GitHub Releases",
      missingStatus: "Không có trong phiên bản này",
      missingBtn: "Gói chưa có trong bản phát hành mới nhất",
      checksumLabel: "Mã kiểm tra SHA-256",
      startingDownload: "Đang bắt đầu tải...",
      noAssetsNotice:
        "Bản phát hành này hiện chưa đính kèm tệp tải về. Vui lòng kiểm tra trang GitHub Releases để tìm các bản cũ hơn hoặc mới hơn.",
      extraAssetsTitle: "Tài nguyên phát hành bổ sung",
      downloadShort: "Tải về",
      servedNote: "Mọi liên kết tải đều trỏ trực tiếp tới GitHub Releases qua HTTPS.",
      tagLabel: "Tag:",
      reqTitle: "Yêu cầu hệ thống",
      reqItems: [
        { label: "Hệ điều hành", value: "Windows 10 (1809+) / Windows 11 x64" },
        { label: "Kiến trúc", value: "64-bit (x86_64)" },
        { label: "Thư viện đi kèm", value: "Tích hợp sẵn libVLC (không cần cài codec ngoài)" },
        { label: "Toàn vẹn", value: "Tải trực tiếp HTTPS từ GitHub Releases" },
      ],
      choosingTitle: "Lưu ý khi chọn gói",
      tip1Before: "Kiểm tra tệp tải về trong PowerShell bằng lệnh",
      tip1After: "khi bản phát hành có công bố checksum.",
      tip2Before: "Chế độ Portable tự kích hoạt khi tệp",
      tip2Mid: "nằm cạnh",
      tip3Before: "Xem các thay đổi mới nhất tại trang",
      tip3Link: "Nhật ký phát hành",
      tip3After: ".",
    },
    changelogPage: {
      eyebrow: "Nhật ký phát hành",
      title: "Lịch sử phiên bản",
      description:
        "Ghi chú phát hành chính thức, ngày công bố và danh sách tệp tải được lấy trực tiếp từ GitHub Releases. Sắp xếp từ mới nhất.",
      viewGithub: "Xem trên GitHub",
      sourceNote:
        "Nội dung release notes bên dưới được lấy nguyên bản từ GitHub Releases và làm sạch HTML trước khi hiển thị.",
      errorTitle: "Không thể tải danh sách phiên bản từ GitHub",
      errorSuffix: "Bạn có thể xem lịch sử phát hành đầy đủ trực tiếp trên GitHub.",
      openReleases: "Mở GitHub Releases",
      emptyTitle: "Chưa có phiên bản phát hành",
      emptyDesc: "Hiện chưa có bản phát hành công khai nào trên trang này.",
      checkReleases: "Kiểm tra GitHub Releases",
      latestBadge: "Mới nhất",
      prereleaseBadge: "Bản thử nghiệm",
      githubReleaseBtn: "GitHub Release",
      unknownDate: "Không rõ ngày",
      noNotes: "Phiên bản này không có ghi chú phát hành.",
      assetsLabel: "Tệp đính kèm",
      newer: "Phiên bản mới hơn",
      older: "Phiên bản cũ hơn",
      page: "Trang",
    },
    aboutPage: {
      eyebrow: "Giới thiệu",
      title: "Trình phát đa phương tiện Windows độc lập cho bộ sưu tập cục bộ.",
      description:
        "Fluent Media Player là ứng dụng desktop mã nguồn mở giúp quản lý thư viện phim và phát video gọn gàng, nhanh chóng và hoàn toàn cục bộ.",
      viewRepo: "Xem kho mã nguồn",
      attributionTitle: "Tác giả",
      attributionBody1: "Công bố trên GitHub bởi",
      attributionBody2: "ghi thông tin tác giả gói là",
      attributionBody3:
        "Trang web này cung cấp thông tin thuần túy và không đại diện cho một công ty thương mại.",
      licenseTitle: "Giấy phép",
      licenseDeclared: "Khai báo theo",
      licenseIn: "trong",
      licenseAfter:
        "và README của kho mã nguồn. Icon UI từ Heroicons (MIT); giải mã video sử dụng libVLC (LGPL).",
      licenseNoFile:
        "Lưu ý: Metadata trên GitHub hiện không nhận diện tệp LICENSE độc lập ở thư mục gốc.",
      statusTitle: "Trạng thái kho mã nguồn",
      archivedBadge: "Đã lưu trữ trên GitHub",
      activeBadge: "Đang hoạt động",
      fallbackBadge: "Kho mã nguồn GitHub",
      archivedNote:
        "Kho mã nguồn hiện đang ở trạng thái archived (chỉ đọc) trên GitHub. Các bản phát hành vẫn có thể truy cập bình thường.",
      activeNote: "Mã nguồn, script build và các bản phát hành được lưu trữ trên GitHub.",
      stackTitle: "Công nghệ sử dụng",
      stackSubtitle: "Các thư viện lõi và công cụ đóng gói đã xác minh từ",
      stackItems: [
        {
          name: "Rust (2021 Edition)",
          role: "Nhân ứng dụng desktop biên dịch native cho x86_64-pc-windows-msvc.",
        },
        {
          name: "egui / eframe (0.31)",
          role: "Render giao diện immediate-mode native qua backend glow kèm hỗ trợ SVG.",
        },
        {
          name: "libVLC",
          role: "Lõi giải mã video/âm thanh 64-bit tích hợp, phụ đề, chapter và kênh âm thanh.",
        },
        {
          name: "SQLite (rusqlite bundled)",
          role: "Lưu trữ WAL cục bộ cho lịch sử xem, yêu thích, thư mục và cài đặt.",
        },
        {
          name: "Windows Native APIs (windows-sys)",
          role: "Theo dõi thư mục, Thùng rác, giữ sáng màn hình, single-instance IPC, phím Media và WinHTTP.",
        },
        {
          name: "PowerShell",
          role: "Script tự động build, đóng gói Portable ZIP, Installer và kiểm tra SHA-256.",
        },
        {
          name: "Inno Setup",
          role: "Đóng gói bộ cài Windows chuẩn với tích hợp Start Menu và Open With.",
        },
      ],
      archTitle: "Kiến trúc dự án",
      archSubtitle: "Cấu trúc mô-đun tổng quan của ứng dụng desktop tại",
      modules: [
        { path: "src/app/", desc: "Trạng thái chính, điều phối cửa sổ và vòng lặp sự kiện" },
        { path: "src/config/", desc: "Chế độ chạy (Installed, Portable, Dev), đường dẫn và định dạng hỗ trợ" },
        { path: "src/database/", desc: "Lược đồ SQLite WAL, truy vấn và sao lưu xoay vòng" },
        { path: "src/filesystem/", desc: "Theo dõi thư mục Win32 native và thao tác tệp cục bộ" },
        { path: "src/history/", desc: "Lịch sử phát lại và chuyển đổi dữ liệu JSON cũ" },
        { path: "src/library/", desc: "Quét thư mục và phân tích phim bộ/mùa ngoại tuyến" },
        { path: "src/player/", desc: "Wrapper libVLC, bộ đệm khung hình, nhận diện OP/ED và điều khiển" },
        { path: "src/playlist/", desc: "Sắp xếp danh sách tập và hàng đợi phát hiện tại" },
        { path: "src/security/", desc: "Bảo vệ đường dẫn, kiểm tra toàn vẹn, media guard và ẩn dữ liệu nhạy cảm" },
        { path: "src/thumbnail/", desc: "Trích xuất thumbnail, cache và tự khắc phục ảnh đen" },
        { path: "src/ui/", desc: "Giao diện Fluent Dark bằng egui, hero banner, hộp thoại và HUD" },
        { path: "src/updater/", desc: "Kiểm tra và tải cập nhật GitHub Releases qua WinHTTP" },
      ],
    },
    privacyPage: {
      eyebrow: "Quyền riêng tư",
      title: "Minh bạch về lưu trữ cục bộ và truy cập mạng.",
      description:
        "Fluent Media Player giữ thư viện và lịch sử xem ngay trên máy của bạn. Dưới đây là tóm tắt chính xác những gì ở lại cục bộ và khi nào ứng dụng truy cập mạng.",
      sections: [
        {
          title: "Thiết kế ưu tiên cục bộ",
          paragraphs: [
            "Fluent Media Player được thiết kế để sắp xếp và phát tệp đa phương tiện lưu cục bộ trên Windows. Các luồng lõi — quét thư mục, gom nhóm phim bộ, tạo thumbnail, nhận diện OP/ED bằng dấu vân tay âm thanh và phát video — chạy cục bộ không cần backend server.",
            "Ứng dụng không yêu cầu tạo tài khoản, đăng nhập hay đăng ký dịch vụ lưu trữ đám mây.",
          ],
        },
        {
          title: "Vị trí lưu trữ dữ liệu",
          paragraphs: [
            "Tùy chế độ chạy (đã xác minh trong src/config/mod.rs), Fluent Media Player lưu cơ sở dữ liệu SQLite (library.db), lịch sử xem, yêu thích, cài đặt, cache thumbnail và bản sao lưu trong một thư mục cục bộ duy nhất:",
          ],
          list: [
            "Chế độ Installed: %APPDATA%\\FluentMediaPlayer\\",
            "Chế độ Portable (khi có tệp portable.mode cạnh FluentMediaPlayer.exe): ./data/",
            "Chế độ Development (cargo run): ./dev_data/",
          ],
        },
        {
          title: "Ẩn đường dẫn trong log & xóa dữ liệu ứng dụng",
          paragraphs: [
            "Trong src/security/privacy.rs, hàm sanitize_for_log tự động ẩn đường dẫn %USERPROFILE% của Windows khỏi log và chuỗi chẩn đoán trước khi xuất.",
            "Hàm clear_application_data giới hạn thao tác xóa nghiêm ngặt trong các tệp thuộc ứng dụng (library.db*, video_history.json*, thumb_cache/, backups/ tùy chọn và *.tmp) và từ chối đi theo symlink hay chạm vào tệp video của người dùng.",
          ],
        },
        {
          title: "Kết nối mạng & trình cập nhật GitHub",
          paragraphs: [
            "Fluent Media Player không hoàn toàn ngắt mạng trong mọi tình huống vì trình kiểm tra cập nhật tích hợp (src/updater/mod.rs) gửi yêu cầu HTTPS qua Windows WinHTTP tới GitHub API và GitHub Releases để kiểm tra và tải phiên bản mới.",
            "Trình cập nhật gọi api.github.com/repos/hoangviet24/Fim-library-rust/releases và tải gói trực tiếp từ github.com khi bạn chủ động cập nhật.",
          ],
        },
        {
          title: "Phạm vi tóm tắt quyền riêng tư",
          paragraphs: [
            "Trang này tổng hợp hành vi được xác minh trực tiếp từ tài liệu công khai và các mô-đun mã nguồn đã kiểm tra (src/config/mod.rs, src/security/privacy.rs và src/updater/mod.rs).",
            "Trang web không tuyên bố kiểm toán bảo mật độc lập của bên thứ ba; người dùng có thể tự kiểm tra toàn bộ mã nguồn trên kho GitHub công khai.",
          ],
        },
      ],
      websiteNoteTitle: "Lưu ý về trang web",
      websiteNoteBody:
        "Trang web này lấy metadata công khai từ GitHub REST API phía máy chủ có cache. Khi bạn tải Installer hoặc Portable ZIP, liên kết trỏ thẳng tới máy chủ GitHub và chịu chính sách quyền riêng tư của GitHub.",
      inspectRepo: "Kiểm tra kho mã nguồn trên GitHub",
    },
    notFound: {
      title: "Không tìm thấy trang",
      description: "Trang bạn yêu cầu không tồn tại hoặc đã được di chuyển.",
      backHome: "Quay lại Tổng quan",
    },
  },
} as const;

export type UiCopy = (typeof UI_COPY)[Locale];

export const KEYBOARD_SHORTCUTS_VI: Record<string, string> = {
  "Space / Click video": "Phát hoặc tạm dừng video",
  "Left / Right": "Tua lùi hoặc tới 5 giây",
  "J / L": "Tua lùi hoặc tới 10 giây",
  "0 – 9": "Nhảy tới 0% – 90% thời lượng video",
  "[ / ]": "Chỉnh tốc độ phát ±0.25x (0.25x – 4.0x)",
  R: "Bật / tắt lặp lại một tập",
  "P / Ctrl + Left": "Tập trước",
  "N / Ctrl + Right": "Tập tiếp theo",
  B: "Ẩn / hiện thanh danh sách tập",
  "F / F11 / Double-click": "Toàn màn hình video (rạp phim không viền)",
  "Shift + F": "Toàn màn hình trình phát (giữ danh sách & điều khiển)",
  Esc: "Thoát toàn màn hình hoặc đóng hộp thoại",
  "Up / Down / Scroll": "Tăng / giảm âm lượng ±5%",
  M: "Tắt / bật tiếng",
  S: "Chuyển đổi kênh phụ đề",
  "G / H": "Độ trễ phụ đề -100ms / +100ms",
  C: "Chuyển chế độ tỷ lệ khung hình (Fit / Fill)",
  F12: "Chụp ảnh màn hình PNG sạch HUD",
  F1: "Mở cài đặt & bảng phím tắt",
  "Ctrl + O": "Thêm thư mục phim vào thư viện",
  O: "Mở một tệp video lẻ",
};
