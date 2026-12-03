/* ==========================================================================
   Planning Pet — Living Watercolor Pet Hook, Natural-Language Quick-Add,
   OS-Smart Downloads & Bilingual Controller
   ========================================================================== */

(function () {
  "use strict";

  const REPO = "2026-2-software-system-design-11/planning-pet-app";
  const RELEASE_API = `https://api.github.com/repos/${REPO}/releases/latest`;
  const REDUCE_MOTION =
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Verified fallback release metadata (auto-upgrades via GitHub Releases API)
  const ASSET_VER = "1.0.2";
  const releaseState = {
    version: "v1.0.2",
    assets: {
      mac: {
        name: "PlanningPet-1.0.2.dmg",
        size: 89568376,
        url: `https://github.com/${REPO}/releases/download/v1.0.2/PlanningPet-1.0.2.dmg`,
      },
      win: {
        name: "PlanningPet-1.0.2.msi",
        size: 84583614,
        url: `https://github.com/${REPO}/releases/download/v1.0.2/PlanningPet-1.0.2.msi`,
      },
      jar: {
        name: "planning-pet-app.jar",
        size: 27975280,
        url: `https://github.com/${REPO}/releases/download/v1.0.2/planning-pet-app.jar`,
      },
    },
  };

  const OS_ICONS = {
    mac: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83ZM15.96 6.33c.68-.83 1.14-1.99 1.01-3.15-.98.04-2.17.65-2.87 1.48-.63.73-1.18 1.91-1.03 3.04 1.09.08 2.21-.55 2.89-1.37Z"/></svg>`,
    win: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M3 5.55 10.35 4.5v7.1H3V5.55Zm0 12.9 7.35 1.05v-7.05H3v6Zm8.25 1.18L21 21v-8.55h-9.75v7.18Zm0-15.26v7.23H21V3l-9.75 1.37Z"/></svg>`,
    jar: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
  };

  // Full Bilingual Dictionary (Korean default, instant switch to English)
  const I18N = {
    ko: {
      brandName: "플래닝펫",
      navPreview: "실제 화면",
      navHow: "핵심 기능",
      navDownload: "설치 파일",
      headerCta: "무료 다운로드",
      heroBadge: "100% 무료 · Java 내장 · 로그인 없음",
      heroTitleLine1: "할 일 하나 끝낼 때마다,",
      heroTitleLine2: "책상 위 펫이 자란다.",
      heroDesc:
        "눈이 편안한 <strong>웜 미니멀 데스크</strong> 플래너. <em>“내일 오후 3시 회의”</em>처럼 적어 바로 등록하고, 할 일을 끝낼 때마다 살아 움직이는 <strong>수채화 강아지·고양이</strong>와 <strong>나만의 방</strong>을 키워보세요.",
      otherOsLabel: "다른 OS:",
      trust1: "Java 내장 (별도 설치 X)",
      trust2: "회원가입·광고 없음",
      trust3: "오프라인 SQLite 로컬 저장",
      petDogTab: "콩이 (강아지)",
      petCatTab: "나비 (고양이)",
      xpLabel: "경험치",
      tryBadge: "⚡ 지금 바로 체험해 보세요",
      tryHint: "2개 체크하면 레벨업!",
      tryHintDone: "🎉 레벨업 완료! 진짜 앱에서 계속 키워요",
      demoTask1: "오늘 할 일 하나 끝내기",
      demoTask2: "출석 체크하고 보너스 받기",
      demoTask3: "25분 집중 공부 완료하기",
      quickPlaceholder: "예: 내일 오후 3시 팀 회의 (Enter)",
      quickAddBtn: "추가",
      quickParsedPrefix: "자연어 인식:",
      adoptTitle: "🎉 Lv.2 달성! 수채화 왕관 & 방 아이템 획득!",
      adoptSub: "브라우저를 닫으면 사라져요 — 지금 내 컴퓨터로 데려가세요.",
      adoptBtn: "지금 데려가기 ↓",
      previewEyebrow: "실제 데스크톱 앱 화면",
      previewTitle: "웜 미니멀 데스크로 새로워진 플래닝펫",
      previewDesc:
        "눈이 편안한 아이보리 종이 톤, 단축키({mod}K · {mod}N · {mod}1–5), 살아 움직이는 수채화 펫까지 다섯 가지 실제 화면으로 확인하세요.",
      tabHome: "홈 대시보드",
      tabSchedule: "주간 시간표 & 자동배치",
      tabRoom: "나의 방 & 꾸미기",
      tabStats: "실천 통계",
      tabPick: "반려동물 선택",
      captionCta: "이 화면 직접 써보기 →",
      loopEyebrow: "왜 매일 켜게 될까요?",
      loopTitle: "자연어로 적고, 자동 배치하고, 수채화 펫과 자라는 3단계",
      loop1Title: "자연어 빠른 추가 & 자동 배치",
      loop1Desc:
        "<strong>“내일 오후 3시 팀 회의”</strong>처럼 적고 Enter만 누르면 날짜와 시각을 자동으로 읽어요. 시각 없는 할 일은 <strong>‘자동 배치’</strong>로 펫이 고민한 뒤 빈 시간표에 딱 맞게 꽂아줘요.",
      loop2Title: "살아 움직이는 수채화 펫 성장",
      loop2Desc:
        "할 일 완료마다 <strong>+10 EXP · +10P</strong>, 매일 첫 출석 <strong>+20P</strong>. 숨쉬고 마우스를 따라보며 상황에 따라 표정이 바뀌는 수채화 펫이 단계 업 순간 반짝이며 자라요.",
      loop3Title: "수채화 가구 & 장신구 꾸미기",
      loop3Desc:
        "모은 포인트로 우드 침대, 캣타워, 화분, 러그부터 왕관·베레모·스카프까지 <strong>실시간 미리보기</strong>로 확인하고 배치해 나만의 아늑한 방을 완성하세요.",
      dlEyebrow: "지금 바로 시작하기",
      dlTitle: "내 컴퓨터에 맞는 설치 파일 받기",
      dlDesc: "macOS·Windows 설치 파일에는 Java가 포함되어 있어 클릭 한 번으로 바로 실행됩니다.",
      recommendedBadge: "내 OS 추천",
      macReq: "Apple Silicon (M1 · M2 · M3 · M4) · Java 내장",
      winReq: "Windows 10 / 11 (64-bit) · Java 내장",
      jarTitle: "Linux / Intel Mac",
      jarReq: "JDK 21 환경 · java -jar로 어디서나 실행",
      btnMacDl: "macOS 다운로드 (.dmg)",
      btnWinDl: "Windows 다운로드 (.msi)",
      btnJarDl: "JAR 파일 다운로드",
      guideTitle: "처음 실행할 때 보안 경고가 뜨나요? (10초 해결)",
      guideSub:
        "대학교 팀 프로젝트 오픈소스 앱이라 유료 코드 서명이 없어서 첫 실행 시 한 번만 확인이 필요해요. 전체 소스 코드는 GitHub에 100% 공개되어 있습니다.",
      guideMac:
        "<code>시스템 설정</code> → <code>개인정보 보호 및 보안</code> 맨 아래에서 <strong>‘그래도 열기’</strong>를 한 번만 눌러주세요.",
      guideWin:
        "‘Windows의 PC 보호’ 창이 뜨면 <strong>‘추가 정보’</strong> → <strong>‘실행’</strong>을 누르면 바로 설치됩니다.",
      finalTitle: "오늘 끝낼 첫 일정을 나비와 콩이가 기다리고 있어요.",
      finalDesc: "10초 만에 설치하고, 차분한 내 책상 위 반려동물을 만나보세요.",
      footerReleases: "릴리스 노트",
      footerIssues: "버그 제보",
      stickyTitle: "플래닝펫",
      stickySub: "무료 · Java 내장 · 바로 실행",
      modalTitle: "다운로드가 시작되었어요!",
      modalRetry: "자동으로 시작되지 않으면 여기를 클릭",
      modalOk: "확인했어요!",
      osButton: {
        mac: { main: "macOS용 무료 다운로드", sticky: "macOS 무료 다운로드 ↓", instant: "바로 실행" },
        win: { main: "Windows용 무료 다운로드", sticky: "Windows 무료 다운로드 ↓", instant: "바로 설치" },
        jar: { main: "무료 다운로드 (JAR)", sticky: "JAR 무료 다운로드 ↓", instant: "JDK 21 실행" },
      },
      petNames: { dog: "콩이", cat: "나비" },
      petSpecies: { dog: "강아지", cat: "고양이" },
      speeches: {
        dog: {
          idle: "아래 할 일을 체크하거나 직접 적어 볼래? 내가 크는 걸 보여줄게!",
          one: "와아! +10 EXP 받았어! 수채화 화분도 생겼어 — 하나만 더 체크해 봐!",
          lvl2: "우와 Lv.2 왕관 썼다!! 나 진짜 앱에서 계속 키워줄 거지?",
          all: "오늘 할 일 올클리어!! 지금 다운로드해서 내 방도 꾸며줘!",
          petted: "헤헤 간지러워~ 마우스 따라 보고 있었어! 같이 계획 세우자 🐾",
          added: "새 일정 바로 등록 완료! 완료 체크하면 경험치도 바로 올라가!",
        },
        cat: {
          idle: "할 일 하나만 체크하거나 적어 봐... 내가 자라는 거 구경시켜 줄게.",
          one: "오, +10 EXP! 화분 꽤 마음에 드는데? 하나만 더 해볼래?",
          lvl2: "Lv.2 수채화 왕관이라니... 꽤 잘하는데? 지금 내 방으로 데려가!",
          all: "전부 끝냈네! 진짜 앱 설치하면 매일 책상 위에서 응원해 줄게.",
          petted: "골골골... 쓰다듬는 거 나쁘지 않네. 다운로드도 눌러줘 🐾",
          added: "오, 날짜랑 시간까지 깔끔하게 들어갔네! 끝내면 체크해 줘.",
        },
      },
      screens: {
        home: {
          title: "플래닝펫 — 홈 대시보드",
          caption:
            "남은 할 일 요약, 원클릭 필터(전체·미완료·마감 임박), 15/30/60분 시간 칩과 자연어 빠른 추가({mod}K)로 오늘 계획을 3초 만에 정리하세요.",
        },
        schedule: {
          title: "플래닝펫 — 주간 시간표 & 자동 배치",
          caption:
            "주간 시간표와 시각 없는 할 일을 한눈에 보고, ‘자동 배치’를 누르면 펫이 고민한 뒤 고정 일정 사이 빈 시간에 깔끔하게 채워줍니다.",
        },
        room: {
          title: "플래닝펫 — 나의 방 & 수채화 꾸미기 상점",
          caption:
            "할 일로 모은 포인트로 우드 침대·캣타워·화분·러그와 수채화 펫 장신구를 실시간 미리보기 후 배치해 나만의 방을 꾸밀 수 있어요.",
        },
        stats: {
          title: "플래닝펫 — 실천 통계",
          caption:
            "주간·월간 계획 달성률 도넛 차트, 날짜별 완료 추이, 유형별 달성률(학업·운동·프로젝트·개인)로 꾸준한 성장 흐름을 확인하세요.",
        },
        pick: {
          title: "플래닝펫 — 첫 반려동물 선택",
          caption:
            "앱을 처음 열면 수채화로 그려진 고양이와 강아지 중 함께할 친구를 고르고, 직접 이름을 지어 예시로 둘러보거나 바로 시작합니다.",
        },
      },
      modalSteps: {
        mac: [
          "다운로드된 <strong>.dmg 파일</strong>을 열어 플래닝펫을 <strong>응용 프로그램(Applications)</strong> 폴더로 끌어다 놓으세요.",
          "처음 열 때 보안 경고가 뜨면 <strong>시스템 설정 → 개인정보 보호 및 보안</strong>에서 <strong>‘그래도 열기’</strong>를 한 번만 누르면 끝!",
          "Java가 내장되어 있어 따로 설치할 프로그램이 전혀 없어요.",
        ],
        win: [
          "다운로드된 <strong>.msi 설치 파일</strong>을 더블 클릭하세요.",
          "‘Windows의 PC 보호’ 창이 뜨면 <strong>‘추가 정보’ → ‘실행’</strong>을 눌러 설치를 마쳐주세요.",
          "Java가 내장되어 있어 설치 직후 바로 콩이·나비를 만날 수 있어요.",
        ],
        jar: [
          "JDK 21이 설치된 터미널에서 아래 명령으로 바로 실행할 수 있어요:",
          "<code>java -jar planning-pet-app.jar</code>",
          "데이터는 내 컴퓨터 로컬 SQLite 파일에 안전하게 저장됩니다.",
        ],
      },
    },
    en: {
      brandName: "Planning Pet",
      navPreview: "Screenshots",
      navHow: "Features",
      navDownload: "Downloads",
      headerCta: "Free Download",
      heroBadge: "100% Free · Java Bundled · No Account",
      heroTitleLine1: "Check off one task.",
      heroTitleLine2: "Watch your desk pet grow.",
      heroDesc:
        "A calm <strong>Warm Minimal Desk</strong> planner. Type naturally like <em>“Tomorrow 3pm team sync”</em>, auto-place tasks into open slots, and raise a living <strong>watercolor puppy or kitten</strong> in your own room.",
      otherOsLabel: "Other OS:",
      trust1: "Java bundled (zero setup)",
      trust2: "No login, no ads",
      trust3: "100% local SQLite storage",
      petDogTab: "Kong (Puppy)",
      petCatTab: "Nabi (Kitten)",
      xpLabel: "EXP",
      tryBadge: "⚡ Try it right now",
      tryHint: "Check 2 tasks to level up!",
      tryHintDone: "🎉 Level up! Keep your pet in the real app",
      demoTask1: "Finish one task today",
      demoTask2: "Claim daily check-in bonus",
      demoTask3: "Complete a 25-min focus session",
      quickPlaceholder: "Try: Tomorrow 3pm team sync (Enter)",
      quickAddBtn: "Add",
      quickParsedPrefix: "Detected:",
      adoptTitle: "🎉 Lv.2 Unlocked! Watercolor Crown & Room Plant!",
      adoptSub: "Your pet resets when you close this tab — bring them home now.",
      adoptBtn: "Adopt Now ↓",
      previewEyebrow: "Real Desktop App",
      previewTitle: "Redesigned as a Warm Minimal Desk workspace",
      previewDesc:
        "Soft ivory paper cards, global shortcuts ({mod}K · {mod}N · {mod}1–5), and living watercolor pets across five real desktop screens.",
      tabHome: "Home Dashboard",
      tabSchedule: "Weekly Auto-Schedule",
      tabRoom: "My Room & Shop",
      tabStats: "Progress Stats",
      tabPick: "Pick Your Pet",
      captionCta: "Try it on your desktop →",
      loopEyebrow: "Why you’ll actually stick with it",
      loopTitle: "Type naturally, auto-schedule, and grow your watercolor pet",
      loop1Title: "Natural-language quick add & Auto-Place",
      loop1Desc:
        "Type <strong>“Tomorrow 3pm team sync”</strong> and hit Enter — dates and times parse automatically. Tap <strong>Auto-Place</strong> to let your pet tuck untimed tasks into open timetable slots.",
      loop2Title: "Living watercolor pet growth",
      loop2Desc:
        "Earn <strong>+10 EXP · +10P</strong> per task and <strong>+20P daily check-in</strong>. Your watercolor companion breathes, follows your cursor, changes expressions, and sparkles on stage-up.",
      loop3Title: "Watercolor room & outfit studio",
      loop3Desc:
        "Spend points on wooden beds, cat towers, plants, rugs, crowns, berets, and scarves with <strong>live preview</strong> before placing them in your cozy room.",
      dlEyebrow: "Start in 10 seconds",
      dlTitle: "Download for your desktop",
      dlDesc: "macOS and Windows installers bundle Java inside — download, open, and meet your pet.",
      recommendedBadge: "Recommended",
      macReq: "Apple Silicon (M1–M4) · Java bundled",
      winReq: "Windows 10 / 11 (64-bit) · Java bundled",
      jarTitle: "Linux / Intel Mac",
      jarReq: "Requires JDK 21 · Run anywhere via java -jar",
      btnMacDl: "Download for macOS (.dmg)",
      btnWinDl: "Download for Windows (.msi)",
      btnJarDl: "Download JAR",
      guideTitle: "See a security prompt on first launch? (10-sec fix)",
      guideSub:
        "Planning Pet is a free open-source university project without paid code-signing yet. The entire source code is 100% public on GitHub.",
      guideMac:
        "Open <code>System Settings</code> → <code>Privacy &amp; Security</code>, scroll down, and click <strong>“Open Anyway”</strong> once.",
      guideWin:
        "If Windows SmartScreen appears, click <strong>“More info”</strong> → <strong>“Run anyway”</strong> to install.",
      finalTitle: "Nabi & Kong are waiting on your desk for today’s first task.",
      finalDesc: "Install in 10 seconds — free forever, no account required.",
      footerReleases: "Releases",
      footerIssues: "Report Issue",
      stickyTitle: "Planning Pet",
      stickySub: "Free · Java bundled · Ready to run",
      modalTitle: "Your download has started!",
      modalRetry: "Click here if download didn’t start automatically",
      modalOk: "Got it!",
      osButton: {
        mac: { main: "Free Download for macOS", sticky: "Download for macOS ↓", instant: "Ready to run" },
        win: { main: "Free Download for Windows", sticky: "Download for Windows ↓", instant: "Instant installer" },
        jar: { main: "Free Download (JAR)", sticky: "Download JAR ↓", instant: "JDK 21 runnable" },
      },
      petNames: { dog: "Kong", cat: "Nabi" },
      petSpecies: { dog: "Puppy", cat: "Kitten" },
      speeches: {
        dog: {
          idle: "Check off a task or type your own below — watch me grow!",
          one: "Woof! +10 EXP and a watercolor plant! Check one more to level me up!",
          lvl2: "WHOA Lv.2 watercolor crown!! Download me so we can decorate my real room!",
          all: "All tasks crushed!! Take me to your desktop right now!",
          petted: "Hehe that tickles! I was watching your cursor — let’s plan today! 🐾",
          added: "Added! Check it off to feed me +10 EXP right away!",
        },
        cat: {
          idle: "Check off one task or type a quick note... I’ll show you a trick.",
          one: "Ooh, +10 EXP and a plant! Check one more — I’m almost Lv.2.",
          lvl2: "Lv.2 watercolor crown looks sharp, right? Bring me to your desktop!",
          all: "Purr-fect clear! Install the app and I’ll cheer you on every day.",
          petted: "Purrrr... okay I like you. Hit that download button 🐾",
          added: "Nice, parsed and added cleanly! Check it off when you’re done.",
        },
      },
      screens: {
        home: {
          title: "Planning Pet — Home Dashboard",
          caption:
            "Warm Minimal Desk home with remaining task summary, quick filters (All / Active / Due Soon), 15/30/60m chips, and natural-language quick add ({mod}K).",
        },
        schedule: {
          title: "Planning Pet — Weekly Timetable & Auto-Place",
          caption:
            "See your weekly timetable alongside untimed tasks — tap Auto-Place and watch your pet neatly fit tasks into open slots.",
        },
        room: {
          title: "Planning Pet — My Room & Watercolor Decor Shop",
          caption:
            "Spend points on wooden beds, cat towers, plants, rugs, and watercolor pet accessories with live room previews.",
        },
        stats: {
          title: "Planning Pet — Progress Statistics",
          caption:
            "Track weekly and monthly completion rates, daily trend bars, and category breakdowns (Study, Exercise, Project, Personal).",
        },
        pick: {
          title: "Planning Pet — Choose Your Companion",
          caption:
            "Pick between a watercolor kitten or puppy, give them a name, and explore with sample plans or start fresh right away.",
        },
      },
      modalSteps: {
        mac: [
          "Open the downloaded <strong>.dmg</strong> file and drag Planning Pet into <strong>Applications</strong>.",
          "On first launch, go to <strong>System Settings → Privacy &amp; Security</strong> and click <strong>“Open Anyway”</strong> once.",
          "Java is bundled inside — nothing else to install.",
        ],
        win: [
          "Double-click the downloaded <strong>.msi</strong> installer.",
          "If SmartScreen pops up, click <strong>“More info” → “Run anyway”</strong> to finish installing.",
          "Java is bundled inside — open and meet your pet immediately.",
        ],
        jar: [
          "Make sure JDK 21 is installed, then run in your terminal:",
          "<code>java -jar planning-pet-app.jar</code>",
          "All your plans and pet progress stay saved locally in SQLite.",
        ],
      },
    },
  };

  // App UI State
  let currentLang = "ko";
  let currentOS = detectOS();
  let currentPet = "dog";
  let currentScreen = "home";
  let isPetHappy = false;
  let customTaskSeq = 10;
  const petState = {
    baseXp: 30,
    basePoints: 30,
    completedIds: new Set(),
  };

  function detectOS() {
    const platform =
      (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform ||
      navigator.userAgent ||
      "";
    const p = platform.toLowerCase();
    if (p.includes("win")) return "win";
    if (p.includes("mac") || p.includes("iphone") || p.includes("ipad")) return "mac";
    return "jar";
  }

  function formatBytes(bytes) {
    if (!bytes) return "";
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function shortcutMod() {
    return currentOS === "mac" ? "⌘" : "Ctrl+";
  }

  function formatCopy(str) {
    return typeof str === "string" ? str.replace(/\{mod\}/g, shortcutMod()) : str;
  }

  // ========================================================================
  // 1. Live GitHub Releases Loader (Upgrades fallback automatically)
  // ========================================================================
  async function syncLatestRelease() {
    try {
      const res = await fetch(RELEASE_API, { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) return;
      const data = await res.json();
      if (data.tag_name) {
        releaseState.version = data.tag_name;
      }
      if (Array.isArray(data.assets)) {
        for (const asset of data.assets) {
          const lower = (asset.name || "").toLowerCase();
          if (lower.endsWith(".dmg")) {
            releaseState.assets.mac = {
              name: asset.name,
              size: asset.size,
              url: asset.browser_download_url,
            };
          } else if (lower.endsWith(".msi") || lower.endsWith(".exe")) {
            releaseState.assets.win = {
              name: asset.name,
              size: asset.size,
              url: asset.browser_download_url,
            };
          } else if (lower.endsWith(".jar")) {
            releaseState.assets.jar = {
              name: asset.name,
              size: asset.size,
              url: asset.browser_download_url,
            };
          }
        }
      }
      updateDownloadUI();
    } catch (_err) {
      // Silently stay on verified fallback
    }
  }

  // ========================================================================
  // 2. Update OS-Aware Download Buttons & Cards
  // ========================================================================
  function updateDownloadUI() {
    const dict = I18N[currentLang];
    const primaryAsset = releaseState.assets[currentOS];
    const osCopy = dict.osButton[currentOS];

    // Version badges
    document.querySelectorAll("[data-version-badge]").forEach((el) => {
      el.textContent = releaseState.version;
    });

    // Hero primary CTA
    const heroBtn = document.getElementById("hero-download-btn");
    const heroIcon = document.getElementById("hero-os-icon");
    const heroLabel = document.getElementById("hero-download-label");
    const heroMeta = document.getElementById("hero-download-meta");
    if (heroBtn) heroBtn.href = primaryAsset.url;
    if (heroIcon) heroIcon.innerHTML = OS_ICONS[currentOS];
    if (heroLabel) heroLabel.textContent = osCopy.main;
    if (heroMeta) {
      heroMeta.textContent = `${primaryAsset.name} · ${formatBytes(primaryAsset.size)} · ${osCopy.instant}`;
    }

    // Header / Final / Sticky auto triggers
    document.querySelectorAll('[data-download-trigger="auto"]').forEach((el) => {
      el.setAttribute("href", primaryAsset.url);
    });

    const stickyLabel = document.getElementById("sticky-download-label");
    if (stickyLabel) stickyLabel.textContent = osCopy.sticky;
    const stickyTitle = document.querySelector('[data-i18n="stickyTitle"]');
    if (stickyTitle) stickyTitle.textContent = `${dict.stickyTitle} ${releaseState.version}`;
    const finalLabel = document.getElementById("final-download-label");
    if (finalLabel) finalLabel.textContent = osCopy.main;

    // Individual OS links, file names, file sizes, and highlight state
    ["mac", "win", "jar"].forEach((osKey) => {
      const asset = releaseState.assets[osKey];
      document.querySelectorAll(`[data-os-link="${osKey}"]`).forEach((link) => {
        link.setAttribute("href", asset.url);
        link.classList.toggle("is-current-os", osKey === currentOS);
      });
      document.querySelectorAll(`[data-file-name="${osKey}"]`).forEach((el) => {
        el.textContent = asset.name;
      });
      document.querySelectorAll(`[data-file-size="${osKey}"]`).forEach((el) => {
        el.textContent = formatBytes(asset.size);
      });
      document.querySelectorAll(`[data-os-card="${osKey}"]`).forEach((card) => {
        card.classList.toggle("is-recommended", osKey === currentOS);
      });
    });
  }

  // ========================================================================
  // 3. Interactive Living Watercolor Pet Playground
  // ========================================================================
  const playgroundCard = document.getElementById("pet-playground");
  const fxLayer = document.getElementById("fx-layer");
  const petAvatarBtn = document.getElementById("pet-avatar-btn");
  const xpFill = document.getElementById("pg-xp-fill");
  const xpEl = document.getElementById("pg-xp");
  const xpMaxEl = document.getElementById("pg-xp-max");
  const xpWrap = document.getElementById("pg-xp-bar-wrap");
  const levelBadge = document.getElementById("pg-level-badge");
  const pointsEl = document.getElementById("pg-points");
  const coinPill = pointsEl ? pointsEl.closest(".coin-pill") : null;
  const speechTextEl = document.getElementById("pg-speech-text");
  const petNameEl = document.getElementById("pg-pet-name");
  const petSpeciesEl = document.getElementById("pg-pet-species");
  const tryHintEl = document.getElementById("pg-try-hint");
  const adoptNudge = document.getElementById("adopt-nudge");
  const propPlant = document.getElementById("prop-plant");
  const propToy = document.getElementById("prop-toy");
  const taskListEl = document.getElementById("pg-task-list");

  function spawnFloatText(text, color, xPct, yPct) {
    if (!fxLayer) return;
    const node = document.createElement("span");
    node.className = "float-pop";
    node.textContent = text;
    node.style.color = color;
    node.style.left = `${xPct}%`;
    node.style.top = `${yPct}%`;
    fxLayer.appendChild(node);
    setTimeout(() => node.remove(), 1200);
  }

  function spawnConfetti(count, originX = 32, originY = 40) {
    if (!fxLayer || REDUCE_MOTION) return;
    const colors = ["#3b8266", "#52b788", "#d99b26", "#d95f59", "#6c8ebf"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.background = colors[i % colors.length];
      piece.style.left = `${originX}%`;
      piece.style.top = `${originY}%`;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = 48 + Math.random() * 92;
      piece.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      piece.style.setProperty("--dy", `${Math.sin(angle) * dist - 28}px`);
      piece.style.setProperty("--rot", `${Math.round(Math.random() * 540 - 270)}deg`);
      fxLayer.appendChild(piece);
      setTimeout(() => piece.remove(), 1150);
    }
  }

  function updatePetSprite(level) {
    let variant = "idle";
    if (level >= 2) {
      variant = "lv2";
    } else if (isPetHappy) {
      variant = "happy";
    }
    const target = `${currentPet}-${variant}`;
    document.querySelectorAll(".pet-rig-img").forEach((img) => {
      img.classList.toggle("is-active", img.dataset.sprite === target);
    });
  }

  function triggerPetHappy() {
    if (!petAvatarBtn) return;
    isPetHappy = true;
    updatePetSprite(computePetProgress().level);
    petAvatarBtn.classList.remove("is-happy");
    void petAvatarBtn.offsetWidth;
    petAvatarBtn.classList.add("is-happy");
    clearTimeout(triggerPetHappy._t);
    triggerPetHappy._t = setTimeout(() => {
      isPetHappy = false;
      petAvatarBtn.classList.remove("is-happy");
      updatePetSprite(computePetProgress().level);
    }, 820);
  }

  function triggerStageSparkle() {
    if (!playgroundCard || REDUCE_MOTION) return;
    playgroundCard.classList.remove("is-sparkling");
    void playgroundCard.offsetWidth;
    playgroundCard.classList.add("is-sparkling");
    setTimeout(() => playgroundCard.classList.remove("is-sparkling"), 950);
  }

  // Subtle cursor-following gaze (mirrors PetGaze.java in planning-pet-app!)
  if (playgroundCard && petAvatarBtn && !REDUCE_MOTION) {
    playgroundCard.addEventListener("mousemove", (e) => {
      const rect = petAvatarBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = Math.max(-1, Math.min(1, (e.clientX - cx) / 220));
      const dy = Math.max(-1, Math.min(1, (e.clientY - cy) / 220));
      petAvatarBtn.style.setProperty("--gaze-x", `${(dx * 4.5).toFixed(1)}px`);
      petAvatarBtn.style.setProperty("--gaze-y", `${(dy * 2.5).toFixed(1)}px`);
      petAvatarBtn.style.setProperty("--gaze-rot", `${(dx * 3.2).toFixed(2)}deg`);
    });
    playgroundCard.addEventListener("mouseleave", () => {
      petAvatarBtn.style.setProperty("--gaze-x", "0px");
      petAvatarBtn.style.setProperty("--gaze-y", "0px");
      petAvatarBtn.style.setProperty("--gaze-rot", "0deg");
    });
  }

  function computePetProgress() {
    let earnedXp = 0;
    let earnedPts = 0;
    document.querySelectorAll(".demo-task").forEach((task) => {
      const id = task.dataset.taskId;
      if (petState.completedIds.has(id)) {
        earnedXp += Number(task.dataset.exp || 10);
        earnedPts += Number(task.dataset.pts || 10);
      }
    });
    const totalXp = petState.baseXp + earnedXp;
    const totalPts = petState.basePoints + earnedPts;
    const level = totalXp >= 50 ? 2 : 1;
    const displayXp = level === 1 ? totalXp : totalXp - 50;
    const maxXp = level === 1 ? 50 : 80;
    return {
      totalXp,
      totalPts,
      level,
      displayXp,
      maxXp,
      doneCount: petState.completedIds.size,
      totalCount: document.querySelectorAll(".demo-task").length,
    };
  }

  function renderPetPlayground(speechOverride) {
    const dict = I18N[currentLang];
    const progress = computePetProgress();

    if (petNameEl) petNameEl.textContent = dict.petNames[currentPet];
    if (petSpeciesEl) petSpeciesEl.textContent = dict.petSpecies[currentPet];
    if (xpEl) xpEl.textContent = String(progress.displayXp);
    if (xpMaxEl) xpMaxEl.textContent = String(progress.maxXp);
    if (xpFill) {
      const pct = Math.min(100, Math.round((progress.displayXp / progress.maxXp) * 100));
      xpFill.style.width = `${pct}%`;
    }
    if (xpWrap) {
      xpWrap.setAttribute("aria-valuenow", String(progress.displayXp));
      xpWrap.setAttribute("aria-valuemax", String(progress.maxXp));
    }

    if (pointsEl) pointsEl.textContent = String(progress.totalPts);
    if (levelBadge) {
      levelBadge.textContent = `Lv. ${progress.level}`;
      levelBadge.classList.toggle("is-lvl2", progress.level >= 2);
    }

    updatePetSprite(progress.level);

    if (playgroundCard) {
      playgroundCard.classList.toggle("is-leveled-up", progress.level >= 2);
    }
    if (propPlant) propPlant.classList.toggle("is-unlocked", progress.doneCount >= 1);
    if (propToy) propToy.classList.toggle("is-unlocked", progress.doneCount >= 2);

    if (adoptNudge) {
      adoptNudge.hidden = progress.level < 2;
    }
    if (tryHintEl) {
      tryHintEl.textContent = progress.level >= 2 ? dict.tryHintDone : dict.tryHint;
    }

    if (speechTextEl) {
      if (speechOverride) {
        speechTextEl.textContent = speechOverride;
      } else {
        const lines = dict.speeches[currentPet];
        if (progress.doneCount >= progress.totalCount && progress.totalCount > 0) {
          speechTextEl.textContent = lines.all;
        } else if (progress.level >= 2) {
          speechTextEl.textContent = lines.lvl2;
        } else if (progress.doneCount === 1) {
          speechTextEl.textContent = lines.one;
        } else {
          speechTextEl.textContent = lines.idle;
        }
      }
    }
  }

  // Pet switcher tabs (Dog / Cat)
  document.querySelectorAll(".pet-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pet = btn.dataset.pet;
      if (!pet || pet === currentPet) return;
      currentPet = pet;
      document.querySelectorAll(".pet-tab").forEach((t) => {
        const active = t.dataset.pet === pet;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      triggerPetHappy();
      spawnFloatText("♥", "#d95f59", 28, 34);
      renderPetPlayground();
    });
  });

  // Petting the pet avatar directly
  if (petAvatarBtn) {
    petAvatarBtn.addEventListener("click", () => {
      triggerPetHappy();
      spawnFloatText("♥", "#d95f59", 24 + Math.random() * 14, 30);
      spawnFloatText("♥", "#e58984", 34 + Math.random() * 10, 38);
      renderPetPlayground(I18N[currentLang].speeches[currentPet].petted);
    });
  }

  function bindDemoTask(label) {
    const input = label.querySelector(".demo-checkbox");
    if (!input) return;

    input.addEventListener("change", () => {
      const id = label.dataset.taskId;
      const exp = Number(label.dataset.exp || 10);
      const pts = Number(label.dataset.pts || 10);
      const prevLevel = computePetProgress().level;

      if (input.checked) {
        petState.completedIds.add(id);
        label.classList.add("is-done");
        triggerPetHappy();
        spawnFloatText(`+${exp} EXP`, "#2d6a4f", 30, 38);
        spawnFloatText(`+${pts}P`, "#9f6a0f", 72, 22);
        if (coinPill) {
          coinPill.classList.remove("pop");
          void coinPill.offsetWidth;
          coinPill.classList.add("pop");
          setTimeout(() => coinPill.classList.remove("pop"), 260);
        }
      } else {
        petState.completedIds.delete(id);
        label.classList.remove("is-done");
      }

      const nextProgress = computePetProgress();
      renderPetPlayground();

      if (prevLevel < 2 && nextProgress.level >= 2) {
        triggerStageSparkle();
        spawnConfetti(22, 30, 36);
        spawnFloatText("LEVEL UP! ✨", "#b67b14", 48, 28);
        const heroBtn = document.getElementById("hero-download-btn");
        if (heroBtn) {
          heroBtn.classList.remove("is-celebrating");
          void heroBtn.offsetWidth;
          heroBtn.classList.add("is-celebrating");
          setTimeout(() => heroBtn.classList.remove("is-celebrating"), 1700);
        }
      }
    });
  }

  document.querySelectorAll(".demo-task").forEach(bindDemoTask);

  // ========================================================================
  // 3B. Live Natural-Language Quick-Add Preview (Mirrors ko-chrono-java!)
  // ========================================================================
  const quickForm = document.getElementById("pg-quick-form");
  const quickInput = document.getElementById("pg-quick-input");
  const quickPreview = document.getElementById("pg-quick-preview");

  function parseNaturalQuickAdd(raw) {
    let text = (raw || "").trim();
    if (!text) return null;

    let dayLabel = "";
    let timeLabel = "";

    // Korean & English day keywords
    const dayPatterns = [
      { re: /(오늘|today)/i, ko: "오늘", en: "Today" },
      { re: /(내일|tomorrow)/i, ko: "내일", en: "Tomorrow" },
      { re: /(모레)/i, ko: "모레", en: "In 2 days" },
      { re: /(요번\s*주|이번\s*주|this\s+week)/i, ko: "이번 주", en: "This week" },
      { re: /(다음\s*주|next\s+week)/i, ko: "다음 주", en: "Next week" },
      { re: /([월화수목금토일]요일)/, ko: null, en: null },
    ];
    for (const pat of dayPatterns) {
      const m = text.match(pat.re);
      if (m) {
        dayLabel = pat.ko ? (currentLang === "ko" ? pat.ko : pat.en) : m[1];
        text = text.replace(m[0], " ").trim();
        break;
      }
    }

    // Time patterns: "오후 3시 30분", "오전 9시", "15:30", "3pm"
    const koTime = text.match(/(오전|오후|아침|저녁|밤)?\s*(\d{1,2})\s*시(?:\s*(\d{1,2})\s*분|(\s*반))?/);
    const enTime = text.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i);
    const colonTime = text.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/);

    if (koTime) {
      const mer = koTime[1] || "";
      let h = Number(koTime[2]);
      const min = koTime[4] ? 30 : koTime[3] ? Number(koTime[3]) : 0;
      if ((mer === "오후" || mer === "저녁" || mer === "밤") && h < 12) h += 12;
      if (mer === "오전" && h === 12) h = 0;
      if (h >= 0 && h <= 23 && min >= 0 && min <= 59) {
        timeLabel = `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
        text = text.replace(koTime[0], " ").trim();
      }
    } else if (enTime) {
      let h = Number(enTime[1]);
      const min = enTime[2] ? Number(enTime[2]) : 0;
      const mer = enTime[3].toLowerCase();
      if (mer === "pm" && h < 12) h += 12;
      if (mer === "am" && h === 12) h = 0;
      timeLabel = `${String(h).padStart(2, "0")}:${String(min).padStart(2, "0")}`;
      text = text.replace(enTime[0], " ").trim();
    } else if (colonTime) {
      timeLabel = `${String(Number(colonTime[1])).padStart(2, "0")}:${colonTime[2]}`;
      text = text.replace(colonTime[0], " ").trim();
    }

    const cleanTitle = text.replace(/\s+/g, " ").trim() || raw.trim();
    const chip = [dayLabel, timeLabel].filter(Boolean).join(" ");
    return { title: cleanTitle, chip };
  }

  if (quickInput && quickPreview) {
    quickInput.addEventListener("input", () => {
      const parsed = parseNaturalQuickAdd(quickInput.value);
      if (parsed && parsed.chip) {
        const prefix = I18N[currentLang].quickParsedPrefix;
        quickPreview.textContent = `✨ ${prefix} ${parsed.chip} · “${parsed.title}”`;
      } else {
        quickPreview.textContent = "";
      }
    });
  }

  if (quickForm && quickInput && taskListEl) {
    quickForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const parsed = parseNaturalQuickAdd(quickInput.value);
      if (!parsed || !parsed.title) return;

      // Keep demo list concise (at most 5 rows)
      const existingCustom = taskListEl.querySelectorAll(".demo-task[data-custom='true']");
      if (existingCustom.length >= 2) {
        const oldest = existingCustom[0];
        petState.completedIds.delete(oldest.dataset.taskId);
        oldest.remove();
      }

      const id = `custom-${++customTaskSeq}`;
      const label = document.createElement("label");
      label.className = "demo-task";
      label.dataset.exp = "10";
      label.dataset.pts = "10";
      label.dataset.taskId = id;
      label.dataset.custom = "true";

      const chipHtml = parsed.chip ? `<span class="task-time-chip"></span>` : "";
      label.innerHTML = `
        <input type="checkbox" class="demo-checkbox" />
        <span class="check-box" aria-hidden="true">
          <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8.5 6.5 12 13 4.5" /></svg>
        </span>
        <span class="task-text"></span>
        ${chipHtml}
        <span class="task-reward">+10 EXP · +10P</span>
      `;
      label.querySelector(".task-text").textContent = parsed.title;
      if (parsed.chip) {
        label.querySelector(".task-time-chip").textContent = parsed.chip;
      }

      taskListEl.appendChild(label);
      bindDemoTask(label);
      quickInput.value = "";
      if (quickPreview) quickPreview.textContent = "";

      triggerPetHappy();
      renderPetPlayground(I18N[currentLang].speeches[currentPet].added);
    });
  }

  // ========================================================================
  // 4. Real App Screenshot Showcase Tabs (OS-Aware Shortcuts Inside Shots)
  // ========================================================================
  function screenAsset(screenKey) {
    if (screenKey === "pick") return `assets/pick.webp?v=${ASSET_VER}`;
    const file = currentOS === "mac" ? `${screenKey}.webp` : `${screenKey}-win.webp`;
    return `assets/${file}?v=${ASSET_VER}`;
  }

  ["home", "schedule", "room", "stats", "pick"].forEach((key) => {
    const img = new Image();
    img.src = screenAsset(key);
  });

  const showcaseImg = document.getElementById("showcase-img");
  const windowTitle = document.getElementById("window-title");
  const showcaseCaption = document.getElementById("showcase-caption");

  function setScreen(screenKey, animate = true) {
    currentScreen = screenKey;
    const screenCopy = I18N[currentLang].screens[screenKey];
    const src = screenAsset(screenKey);

    document.querySelectorAll(".screen-tab").forEach((tab) => {
      const active = tab.dataset.screen === screenKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (windowTitle) windowTitle.textContent = formatCopy(screenCopy.title);
    if (showcaseCaption) showcaseCaption.textContent = formatCopy(screenCopy.caption);

    if (showcaseImg && showcaseImg.getAttribute("src") !== src) {
      if (animate && !REDUCE_MOTION) {
        showcaseImg.classList.add("is-fading");
        setTimeout(() => {
          showcaseImg.src = src;
          showcaseImg.alt = screenCopy.title;
          showcaseImg.classList.remove("is-fading");
        }, 160);
      } else {
        showcaseImg.src = src;
        showcaseImg.alt = screenCopy.title;
      }
    }
  }

  document.querySelectorAll(".screen-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.screen) setScreen(tab.dataset.screen, true);
    });
  });

  // ========================================================================
  // 5. Post-Click Download Celebration & 10-Second Launch Guide Modal
  // ========================================================================
  const modal = document.getElementById("download-modal");
  const modalFileLine = document.getElementById("modal-file-line");
  const modalSteps = document.getElementById("modal-steps");
  const modalRetryLink = document.getElementById("modal-retry-link");
  const modalClose = document.getElementById("modal-close");
  const modalOk = document.getElementById("modal-ok-btn");

  function openDownloadModal(osKey) {
    if (!modal) return;
    const resolvedOS = osKey === "auto" ? currentOS : osKey;
    const asset = releaseState.assets[resolvedOS];
    const dict = I18N[currentLang];
    const steps = dict.modalSteps[resolvedOS];

    if (modalFileLine) {
      modalFileLine.textContent = `${asset.name} (${formatBytes(asset.size)})`;
    }
    if (modalSteps) {
      modalSteps.innerHTML = `<ol>${steps.map((s) => `<li>${s}</li>`).join("")}</ol>`;
    }
    if (modalRetryLink) {
      modalRetryLink.href = asset.url;
    }

    modal.hidden = false;
    modalOk?.focus();
  }

  function closeDownloadModal() {
    if (modal) modal.hidden = true;
  }

  document.querySelectorAll("[data-download-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetOS = trigger.getAttribute("data-download-trigger") || "auto";
      setTimeout(() => openDownloadModal(targetOS), 180);
    });
  });

  modalClose?.addEventListener("click", closeDownloadModal);
  modalOk?.addEventListener("click", closeDownloadModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeDownloadModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeDownloadModal();
  });

  // ========================================================================
  // 6. Bilingual Language Toggle (KR / EN)
  // ========================================================================
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = I18N[lang];

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.innerHTML = formatCopy(dict[key]);
      }
    });

    if (quickInput) {
      quickInput.placeholder = dict.quickPlaceholder;
    }

    updateDownloadUI();
    renderPetPlayground();
    setScreen(currentScreen, false);
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.dataset.lang;
      if (lang && lang !== currentLang) applyLanguage(lang);
    });
  });

  // ========================================================================
  // 7. Floating Sticky Bottom Bar (Shows once Hero scrolls out of view)
  // ========================================================================
  const stickyBar = document.getElementById("sticky-bar");
  const heroSection = document.querySelector(".hero");
  if (stickyBar && heroSection && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const heroVisible = entries[0]?.isIntersecting ?? true;
        stickyBar.classList.toggle("is-visible", !heroVisible);
        stickyBar.setAttribute("aria-hidden", String(heroVisible));
      },
      { threshold: 0.08 }
    );
    observer.observe(heroSection);
  }

  // Initial Boot
  applyLanguage(currentLang);
  syncLatestRelease();
})();
