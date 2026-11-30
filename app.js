/* ==========================================================================
   Planning Pet — Interactive Hook, OS-Smart Downloads & Bilingual Controller
   ========================================================================== */

(function () {
  "use strict";

  const REPO = "2026-2-software-system-design-11/planning-pet-app";
  const RELEASE_API = `https://api.github.com/repos/${REPO}/releases/latest`;

  // Verified fallback release metadata (v1.0.1) so page works instantly offline
  const releaseState = {
    version: "v1.0.1",
    assets: {
      mac: {
        name: "PlanningPet-1.0.1.dmg",
        size: 80075450,
        url: `https://github.com/${REPO}/releases/download/v1.0.1/PlanningPet-1.0.1.dmg`,
      },
      win: {
        name: "PlanningPet-1.0.1.msi",
        size: 77116606,
        url: `https://github.com/${REPO}/releases/download/v1.0.1/PlanningPet-1.0.1.msi`,
      },
      jar: {
        name: "planning-pet-app.jar",
        size: 20444511,
        url: `https://github.com/${REPO}/releases/download/v1.0.1/planning-pet-app.jar`,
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
      navHow: "성장 방식",
      navDownload: "설치 파일",
      headerCta: "무료 다운로드",
      heroBadge: "100% 무료 · Java 내장 · 로그인 없음",
      heroTitleLine1: "할 일 하나 끝낼 때마다,",
      heroTitleLine2: "책상 위 펫이 자란다.",
      heroDesc:
        "작심삼일로 끝나는 체크리스트는 이제 그만. 일정을 끝내면 <strong>경험치와 포인트</strong>가 쌓이고, 나만의 <strong>강아지·고양이</strong>와 <strong>방</strong>이 매일 채워지는 데스크톱 플래너예요.",
      otherOsLabel: "다른 OS:",
      trust1: "Java 내장 (별도 설치 X)",
      trust2: "회원가입·광고 없음",
      trust3: "오프라인 로컬 저장",
      petDogTab: "콩이 (강아지)",
      petCatTab: "나비 (고양이)",
      xpLabel: "경험치",
      tryBadge: "⚡ 지금 바로 체험해 보세요",
      tryHint: "2개 체크하면 레벨업!",
      tryHintDone: "🎉 레벨업 완료! 진짜 앱에서 계속 키워요",
      demoTask1: "오늘 할 일 하나 끝내기",
      demoTask2: "출석 체크하고 보너스 받기",
      demoTask3: "25분 집중 공부 완료하기",
      adoptTitle: "🎉 Lv.2 달성! 왕관 & 방 아이템 획득!",
      adoptSub: "브라우저를 닫으면 사라져요 — 지금 내 컴퓨터로 데려가세요.",
      adoptBtn: "지금 데려가기 ↓",
      previewEyebrow: "실제 데스크톱 앱 화면",
      previewTitle: "사진 한 장으로 확인하는 플래닝펫의 하루",
      previewDesc: "복잡한 설정 없이 켜자마자 10초 만에 일정을 적고, 펫과 함께 성장하는 다섯 가지 화면.",
      tabHome: "홈 대시보드",
      tabSchedule: "주간 시간표 & 자동배치",
      tabRoom: "나의 방 & 꾸미기",
      tabStats: "실천 통계",
      tabPick: "반려동물 선택",
      captionCta: "이 화면 직접 써보기 →",
      loopEyebrow: "왜 끝까지 쓰게 될까요?",
      loopTitle: "체크하고, 보상받고, 꾸미는 3단계 루프",
      loop1Title: "3초 입력 & 빈 시간 자동 배치",
      loop1Desc:
        "제목만 쓰고 Enter로 끝. 시간이 애매한 할 일은 <strong>‘자동 배치’</strong> 버튼 한 번으로 수업·고정 일정 사이 빈 시간표에 딱 맞게 꽂아줘요.",
      loop2Title: "할 일마다 +10 EXP · +10P",
      loop2Desc:
        "일정을 완료할 때마다 경험치와 포인트가 즉시 쌓이고, 매일 첫 접속 시 <strong>출석 +20P</strong>와 연속 접속 기록이 유지돼요.",
      loop3Title: "내 방 꾸미기 & 펫 꾸미기",
      loop3Desc:
        "모은 포인트로 털실 공, 쿠션, 화분, 러그부터 목걸이·모자·옷까지 <strong>실시간 미리보기</strong> 후 배치하며 나만의 방을 완성하세요.",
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
      finalTitle: "오늘 끝낼 첫 일정을 콩이가 기다리고 있어요.",
      finalDesc: "10초 만에 설치하고, 지금 바로 나만의 반려동물을 만나보세요.",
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
      speeches: {
        dog: {
          idle: "아래 할 일을 하나만 체크해 볼래? 내가 크는 걸 보여줄게!",
          one: "와아! +10 EXP 받았어! 화분도 생겼어 — 하나만 더 체크해 봐!",
          lvl2: "우와 Lv.2 왕관 썼다!! 나 진짜 앱에서 계속 키워줄 거지?",
          all: "오늘 할 일 올클리어!! 지금 다운로드해서 내 방도 꾸며줘!",
          petted: "헤헤 간지러워~ 나랑 같이 오늘 계획 세우자! 🐾",
        },
        cat: {
          idle: "할 일 하나만 체크해 봐... 내가 자라는 거 구경시켜 줄게.",
          one: "오, +10 EXP! 화분 꽤 마음에 드는데? 하나만 더 해볼래?",
          lvl2: "Lv.2 왕관이라니... 꽤 잘하는데? 지금 내 방으로 데려가!",
          all: "전부 끝냈네! 진짜 앱 설치하면 매일 옆에서 응원해 줄게.",
          petted: "골골골... 쓰다듬는 거 나쁘지 않네. 다운로드도 눌러줘 🐾",
        },
      },
      screens: {
        home: {
          title: "플래닝펫 — 홈 대시보드",
          caption: "오늘의 할 일, 월간 달력, 연속 출석 보너스(+20P), 펫의 말풍선까지 한눈에 보고 Enter 하나로 바로 추가하세요.",
        },
        schedule: {
          title: "플래닝펫 — 주간 시간표 & 자동 배치",
          caption: "시간이 정해지지 않은 할 일들을 ‘자동 배치’ 버튼 한 번으로 고정 일정 사이 빈 시간에 깔끔하게 채워줍니다.",
        },
        room: {
          title: "플래닝펫 — 나의 방 & 꾸미기 상점",
          caption: "할 일로 모은 포인트로 털실 공, 쿠션, 화분, 러그와 펫 액세서리를 실시간 미리보기 후 배치할 수 있어요.",
        },
        stats: {
          title: "플래닝펫 — 실천 통계",
          caption: "주간·월간 계획 달성률 도넛 차트와 날짜별 완료 추이 그래프로 내가 얼마나 꾸준했는지 한눈에 확인하세요.",
        },
        pick: {
          title: "플래닝펫 — 첫 반려동물 선택",
          caption: "앱을 처음 열면 조용한 고양이와 활발한 강아지 중 함께할 친구를 고르고, 직접 이름을 지어 바로 시작합니다.",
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
          "데이터는 내 컴퓨터 로컬 폴더에 안전하게 저장됩니다.",
        ],
      },
    },
    en: {
      brandName: "Planning Pet",
      navPreview: "Screenshots",
      navHow: "How It Works",
      navDownload: "Downloads",
      headerCta: "Free Download",
      heroBadge: "100% Free · Java Bundled · No Account",
      heroTitleLine1: "Check off one task.",
      heroTitleLine2: "Watch your desk pet grow.",
      heroDesc:
        "Stop abandoning boring to-do lists. Every finished task earns <strong>EXP & points</strong> to level up your own <strong>puppy or kitten</strong> and decorate their cozy desktop room.",
      otherOsLabel: "Other OS:",
      trust1: "Java bundled (zero setup)",
      trust2: "No login, no ads",
      trust3: "100% local & offline",
      petDogTab: "Kong (Puppy)",
      petCatTab: "Nabi (Kitten)",
      xpLabel: "EXP",
      tryBadge: "⚡ Try it right now",
      tryHint: "Check 2 tasks to level up!",
      tryHintDone: "🎉 Level up! Keep your pet in the real app",
      demoTask1: "Finish one task today",
      demoTask2: "Claim daily check-in bonus",
      demoTask3: "Complete a 25-min focus session",
      adoptTitle: "🎉 Lv.2 Unlocked! Crown & Room Plant!",
      adoptSub: "Your pet resets when you close this tab — bring them home now.",
      adoptBtn: "Adopt Now ↓",
      previewEyebrow: "Real Desktop App",
      previewTitle: "See your daily flow inside Planning Pet",
      previewDesc: "Open it, type a task, press Enter, and watch five clean screens turn daily plans into joy.",
      tabHome: "Home Dashboard",
      tabSchedule: "Weekly Auto-Schedule",
      tabRoom: "My Room & Shop",
      tabStats: "Progress Stats",
      tabPick: "Pick Your Pet",
      captionCta: "Try it on your desktop →",
      loopEyebrow: "Why you’ll actually stick with it",
      loopTitle: "Plan, check off, and decorate — in 3 steps",
      loop1Title: "3-second entry & 1-click Auto-Place",
      loop1Desc:
        "Type a task and hit Enter. Tap <strong>Auto-Place</strong> to drop unscheduled tasks straight into open slots around your fixed classes or meetings.",
      loop2Title: "+10 EXP & +10P for every task",
      loop2Desc:
        "Every completed task feeds your pet instantly, plus <strong>+20P daily check-in</strong> rewards keep your streak alive.",
      loop3Title: "Decorate your room & dress your pet",
      loop3Desc:
        "Spend points on plants, rugs, cushions, yarn balls, collars, and hats with <strong>live preview</strong> before placing.",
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
      finalTitle: "Your new desk buddy is waiting for today’s first task.",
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
      speeches: {
        dog: {
          idle: "Check off just one task below — watch how fast I grow!",
          one: "Woof! +10 EXP and a new plant! Check one more to level me up!",
          lvl2: "WHOA Lv.2 crown!! Download me so we can decorate my real room!",
          all: "All tasks crushed!! Take me to your desktop right now!",
          petted: "Hehe that tickles! Let’s crush today’s goals together! 🐾",
        },
        cat: {
          idle: "Try checking off one task... I’ll show you a neat trick.",
          one: "Ooh, +10 EXP and a plant! Check one more — I’m almost Lv.2.",
          lvl2: "Lv.2 crown looks good on me, right? Bring me to your desktop!",
          all: "Purr-fect clear! Install the app and I’ll cheer you on daily.",
          petted: "Purrrr... okay I like you. Hit that download button 🐾",
        },
      },
      screens: {
        home: {
          title: "Planning Pet — Home Dashboard",
          caption: "See your pet’s growth, monthly calendar, daily check-in bonus (+20P), and today’s tasks in one cozy view.",
        },
        schedule: {
          title: "Planning Pet — Weekly Timetable & Auto-Place",
          caption: "Drop unscheduled tasks into open slots around fixed classes and meetings with a single Auto-Place click.",
        },
        room: {
          title: "Planning Pet — My Room & Decor Shop",
          caption: "Turn completed-task points into yarn balls, cushions, plants, rugs, and pet outfits with live room previews.",
        },
        stats: {
          title: "Planning Pet — Progress Statistics",
          caption: "Track weekly and monthly completion rates and daily streaks with crisp donut and trend charts.",
        },
        pick: {
          title: "Planning Pet — Choose Your Companion",
          caption: "Pick between a calm kitten or a cheerful puppy, give them a name, and start planning in seconds.",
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
          "All your plans and pet progress stay saved locally on your machine.",
        ],
      },
    },
  };

  // App UI State
  let currentLang = "ko";
  let currentOS = detectOS();
  let currentPet = "dog";
  let currentScreen = "home";
  const petState = {
    baseXp: 30,
    basePoints: 30,
    completedIds: new Set(),
    hasLeveledUp: false,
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
      // Silently stay on verified v1.0.1 fallback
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
  // 3. Interactive Hero Pet Playground (Instant Dopamine Loop)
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
  const tryHintEl = document.getElementById("pg-try-hint");
  const adoptNudge = document.getElementById("adopt-nudge");
  const propPlant = document.getElementById("prop-plant");
  const propToy = document.getElementById("prop-toy");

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
    if (!fxLayer) return;
    const colors = ["#29c79b", "#f9c836", "#ff7a7a", "#5ca8f6", "#a78bfa"];
    for (let i = 0; i < count; i++) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.background = colors[i % colors.length];
      piece.style.left = `${originX}%`;
      piece.style.top = `${originY}%`;
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const dist = 48 + Math.random() * 95;
      piece.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
      piece.style.setProperty("--dy", `${Math.sin(angle) * dist - 28}px`);
      piece.style.setProperty("--rot", `${Math.round(Math.random() * 540 - 270)}deg`);
      fxLayer.appendChild(piece);
      setTimeout(() => piece.remove(), 1150);
    }
  }

  function triggerPetHappy() {
    if (!petAvatarBtn) return;
    petAvatarBtn.classList.remove("is-happy");
    // Force reflow so rapid clicks re-trigger jump
    void petAvatarBtn.offsetWidth;
    petAvatarBtn.classList.add("is-happy");
    clearTimeout(triggerPetHappy._t);
    triggerPetHappy._t = setTimeout(() => {
      petAvatarBtn.classList.remove("is-happy");
    }, 760);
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
    };
  }

  function renderPetPlayground(speechOverride) {
    const dict = I18N[currentLang];
    const progress = computePetProgress();

    if (petNameEl) petNameEl.textContent = dict.petNames[currentPet];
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

    // Visual unlocks inside the pet stage
    if (playgroundCard) {
      playgroundCard.classList.toggle("is-leveled-up", progress.level >= 2);
    }
    if (propPlant) propPlant.classList.toggle("is-unlocked", progress.doneCount >= 1);
    if (propToy) propToy.classList.toggle("is-unlocked", progress.doneCount >= 2);

    // Level-up adopt nudge banner
    if (adoptNudge) {
      adoptNudge.hidden = progress.level < 2;
    }
    if (tryHintEl) {
      tryHintEl.textContent = progress.level >= 2 ? dict.tryHintDone : dict.tryHint;
    }

    // Speech bubble
    if (speechTextEl) {
      if (speechOverride) {
        speechTextEl.textContent = speechOverride;
      } else {
        const lines = dict.speeches[currentPet];
        if (progress.doneCount >= 3) speechTextEl.textContent = lines.all;
        else if (progress.level >= 2) speechTextEl.textContent = lines.lvl2;
        else if (progress.doneCount === 1) speechTextEl.textContent = lines.one;
        else speechTextEl.textContent = lines.idle;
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
      document.querySelector(".pet-svg-dog")?.classList.toggle("is-visible", pet === "dog");
      document.querySelector(".pet-svg-cat")?.classList.toggle("is-visible", pet === "cat");
      triggerPetHappy();
      spawnFloatText("♥", "#ff7a7a", 28, 34);
      renderPetPlayground();
    });
  });

  // Petting the pet avatar directly
  if (petAvatarBtn) {
    petAvatarBtn.addEventListener("click", () => {
      triggerPetHappy();
      spawnFloatText("♥", "#ff7a7a", 24 + Math.random() * 14, 30);
      spawnFloatText("♥", "#ff9e9e", 34 + Math.random() * 10, 38);
      renderPetPlayground(I18N[currentLang].speeches[currentPet].petted);
    });
  }

  // Interactive demo task checkboxes
  document.querySelectorAll(".demo-task").forEach((label) => {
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
        spawnFloatText(`+${exp} EXP`, "#15926f", 30, 38);
        spawnFloatText(`+${pts}P`, "#c48400", 72, 22);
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

      // Celebrate Level-Up moment and pulse the main Download CTA!
      if (prevLevel < 2 && nextProgress.level >= 2) {
        spawnConfetti(22, 30, 36);
        spawnFloatText("LEVEL UP! 🎉", "#ea580c", 48, 28);
        const heroBtn = document.getElementById("hero-download-btn");
        if (heroBtn) {
          heroBtn.classList.remove("is-celebrating");
          void heroBtn.offsetWidth;
          heroBtn.classList.add("is-celebrating");
          setTimeout(() => heroBtn.classList.remove("is-celebrating"), 1700);
        }
      }
    });
  });

  // ========================================================================
  // 4. Real App Screenshot Showcase Tabs
  // ========================================================================
  const SCREEN_ASSETS = {
    home: "assets/home.webp",
    schedule: "assets/schedule.webp",
    room: "assets/room.webp",
    stats: "assets/stats.webp",
    pick: "assets/pick.webp",
  };

  // Preload screenshots gently so tab clicks feel instant
  Object.values(SCREEN_ASSETS).forEach((src) => {
    const img = new Image();
    img.src = src;
  });

  const showcaseImg = document.getElementById("showcase-img");
  const windowTitle = document.getElementById("window-title");
  const showcaseCaption = document.getElementById("showcase-caption");

  function setScreen(screenKey, animate = true) {
    currentScreen = screenKey;
    const screenCopy = I18N[currentLang].screens[screenKey];
    const src = SCREEN_ASSETS[screenKey];

    document.querySelectorAll(".screen-tab").forEach((tab) => {
      const active = tab.dataset.screen === screenKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (windowTitle) windowTitle.textContent = screenCopy.title;
    if (showcaseCaption) showcaseCaption.textContent = screenCopy.caption;

    if (showcaseImg && showcaseImg.getAttribute("src") !== src) {
      if (animate) {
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
      // Let browser start the native file download, then pop the helpful guide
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
        el.innerHTML = dict[key];
      }
    });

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
        entries.forEach((entry) => {
          const show = !entry.isIntersecting;
          stickyBar.classList.toggle("is-visible", show);
          stickyBar.setAttribute("aria-hidden", String(!show));
        });
      },
      { threshold: 0.08 }
    );
    observer.observe(heroSection);
  }

  // Initial render + async GitHub Releases check
  applyLanguage(currentLang);
  syncLatestRelease();
})();
