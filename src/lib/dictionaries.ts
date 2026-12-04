export type Locale = "ko" | "en"

export const LOCALE_COOKIE = "lang"

const ko = {
  siteName: "커밋한잔",
  logoAlt: "커밋한잔 로고",
  meta: {
    homeTitle: "커밋한잔 - 평생 쓸 반려 앱을 만듭니다 | 1Bookmark",
    homeDescription:
      "인생 북마크 시스템 1Bookmark를 만드는 커밋한잔입니다. 웹·데스크톱·모바일 어디서나 쓰는 북마크 관리 앱 1Bookmark와 Raycast Pro 10% 할인 링크를 만나보세요.",
    raycastTitle: "Raycast Pro 10% 할인 (매 결제 적용) | 커밋한잔",
    raycastDescription:
      "Raycast Pro, Teams Pro 등 Raycast 모든 유료 플랜을 10% 할인 가격에 이용하세요. 첫 결제뿐 아니라 매 반복 결제마다 할인이 적용되는 Raycast 할인 링크와 적용 화면을 확인할 수 있습니다.",
  },
  hero: {
    title: "커밋한잔은 평생 쓸 반려 앱을 만듭니다",
    subtitle: "생산성 도구 · 웹 서비스 · 개발 콘텐츠",
    description:
      "유행 따라 바꾸는 도구가 아니라, 한 번 익히면 오래도록 곁에 두는 앱을 만듭니다. 인생 북마크 시스템 1Bookmark처럼 매일 쓰고, 평생 함께할 수 있는 서비스를 개발하고 있습니다.",
  },
  social: {
    blog: "블로그",
    x: "X (트위터)",
  },
  affiliate: {
    title: "제휴 프로그램",
  },
  raycast: {
    title: "Raycast Pro, Teams Pro 10% 할인",
    description:
      "Raycast Pro 또는 Teams Pro와 같은 Raycast 모든 유료 플랜을 10% 할인 가격에 이용하세요. 첫 결제는 물론 매 반복 결제마다 계속 10% 할인된 가격이 적용됩니다. 아래 버튼을 눌러 Raycast로 이동하여 로그인하고 결제하면 됩니다.",
    checkBefore: "- 결제 전 ",
    checkScreenshot: "스크린샷",
    checkAfter: "과 같이 10% 할인 적용을 꼭 확인하세요.",
    checkBelow: "- 결제 전 아래 스크린샷과 같이 10% 할인 적용을 꼭 확인하세요.",
    existingSubscribers: "- 기존 구독자는 기존 결제가 끝나고 새 결제를 시작할 때 적용할 수 있습니다.",
    screenshotAlt: "Raycast 10% 할인 적용 스크린샷",
    button: "Raycast Pro 10% 할인 받기",
    proPlan: "Raycast Pro 플랜 결제 시",
    proAiPlan: "Pro + Advanced AI 플랜 결제 시",
    detailLink: "할인 적용 화면 자세히 보기 →",
  },
  oneBookmark: {
    title: "1Bookmark - 인생 북마크 시스템",
    description:
      "당신의 모든 북마크를 한 곳에서 관리하고, 팀 스페이스를 만들어 팀에서 공유하는 북마크도 관리하세요. 웹, 데스크톱(macOS·Windows·Linux), 모바일(iOS·Android) 어디서든 같은 북마크를 쓰고, 고도화된 검색으로 원하는 웹 페이지와 슬랙 채널까지 빠르게 열 수 있습니다.",
    button: "시작하기",
  },
  oneRound: {
    title: "1Round - 오목, 포커부터 서바이벌 프로에서 나온 다양한 보드 게임을 바로 한 판!",
    description:
      "친구에게 링크나 QR만 보내면 설치나 회원가입 없이 바로 함께할 수 있습니다. 클로드, 코덱스 같은 AI를 연결해 같이 둘 수도 있고, 상대가 없으면 컴퓨터와 둘 수 있습니다.",
    button: "게임 하러 가기",
  },
  upcoming: {
    description: "AI 동료와 함께하는 복식부기 가계부, 라이프 트래킹 앱",
    button: "Coming soon",
  },
  playlistMaker: {
    title: "YouTube Playlist Maker",
    description:
      "여러 개의 유튜브 영상 링크를 붙여넣으면, 순서대로 이어서 재생되는 플레이리스트 링크 하나로 만들어 줍니다. 로그인 없이 바로 쓸 수 있습니다.",
    button: "플레이리스트 만들기",
  },
  threadsFollowChecker: {
    title: "스레드 맞팔 확인",
    description:
      "스레드에서 내가 팔로우하지만 나를 팔로우하지 않는 계정을 찾아 줍니다. 브라우저 콘솔에 붙여 넣어 쓰는 스크립트라 로그인 정보를 받지 않고, 어떤 데이터도 밖으로 보내지 않습니다.",
    button: "맞팔 확인하기",
    url: "https://threads-follow-checker.commit2.app/ko",
  },
  typeless: {
    title: "Typeless - AI 음성 받아쓰기",
    description:
      "말하듯 편하게 이야기하면 직접 공들여 타이핑한 것 같은 메시지, 이메일, 문서로 다듬어 주는 AI 음성 받아쓰기 앱입니다.",
    disclosure: "- 이 링크로 진입하여 결제하면 커밋한잔이 제휴 수수료를 받습니다.",
    button: "Typeless 시작하기",
  },
  footer: {
    copyright: "© 2026 A Cup of Commit (커밋한잔) All rights reserved.",
    businessNumber: "사업자등록번호 735-38-01340",
    privacy: "개인정보처리방침",
  },
}

export type Dictionary = typeof ko

const en: Dictionary = {
  siteName: "A Cup of Commit",
  logoAlt: "A Cup of Commit logo",
  meta: {
    homeTitle: "A Cup of Commit - Companion apps you'll use for life | 1Bookmark",
    homeDescription:
      "A Cup of Commit builds 1Bookmark, a lifelong bookmark system for web, desktop, and mobile. Discover 1Bookmark and get 10% off Raycast Pro.",
    raycastTitle: "Raycast Pro Discount - 10% Off Every Payment | A Cup of Commit",
    raycastDescription:
      "Get 10% off Raycast Pro, Teams Pro, and every paid Raycast plan. The Raycast discount applies not only to your first payment but to every renewal. See screenshots to verify the discount.",
  },
  hero: {
    title: "A Cup of Commit builds companion apps you'll use for life",
    subtitle: "Productivity tools · Web services · Developer content",
    description:
      "Not tools you swap out with every trend, but apps that stay by your side once you've learned them. Like 1Bookmark, our lifelong bookmark system, we build services you'll use every day and keep for a lifetime.",
  },
  social: {
    blog: "Blog",
    x: "X (Twitter)",
  },
  affiliate: {
    title: "Affiliate programs",
  },
  raycast: {
    title: "10% off Raycast Pro and Teams Pro",
    description:
      "Get 10% off every paid Raycast plan, including Pro and Teams Pro. The discount applies not only to your first payment but to every renewal. Click the button below to go to Raycast, sign in, and check out.",
    checkBefore: "- Before checkout, make sure the 10% discount is applied as shown in this ",
    checkScreenshot: "screenshot",
    checkAfter: ".",
    checkBelow: "- Before checkout, make sure the 10% discount is applied as shown in the screenshots below.",
    existingSubscribers: "- Existing subscribers can apply it when starting a new subscription after the current one ends.",
    screenshotAlt: "Raycast 10% discount applied screenshot",
    button: "Get 10% off Raycast Pro",
    proPlan: "Checking out Raycast Pro",
    proAiPlan: "Checking out Pro + Advanced AI",
    detailLink: "See how the discount looks at checkout →",
  },
  oneBookmark: {
    title: "1Bookmark - Your lifelong bookmark system",
    description:
      "Manage all your bookmarks in one place, and create team spaces to manage bookmarks shared with your team. Use the same bookmarks everywhere — web, desktop (macOS·Windows·Linux), and mobile (iOS·Android) — and open the web pages and Slack channels you need in an instant with powerful search.",
    button: "Get started",
  },
  oneRound: {
    title: "1Round - From Gomoku and poker to games from survival shows, jump right in!",
    description:
      "Send a friend a link or QR code and start playing in the browser with no install or sign-up. You can also connect an AI like Claude or Codex and play with it, or play against the computer. The game is in Korean.",
    button: "Play now",
  },
  upcoming: {
    description: "A double-entry budgeting and life-tracking app with an AI teammate",
    button: "Coming soon",
  },
  playlistMaker: {
    title: "YouTube Playlist Maker",
    description:
      "Paste several YouTube video links and get a single playlist link that plays them in order. No sign-in needed.",
    button: "Make a playlist",
  },
  threadsFollowChecker: {
    title: "Threads Follow Checker",
    description:
      "Find Threads accounts you follow that don't follow you back. It's a script you paste into your browser console, so it never asks for your login and sends no data anywhere.",
    button: "Check follow-backs",
    url: "https://threads-follow-checker.commit2.app/en",
  },
  typeless: {
    title: "Typeless - AI voice dictation",
    description:
      "An AI voice dictation app: speak naturally, and Typeless turns your words into polished messages, emails, and documents that read like you carefully typed them.",
    disclosure: "- A Cup of Commit earns an affiliate commission if you subscribe through this link.",
    button: "Get started with Typeless",
  },
  footer: {
    copyright: "© 2026 A Cup of Commit. All rights reserved.",
    businessNumber: "Business Registration No. 735-38-01340",
    privacy: "Privacy Policy",
  },
}

export const dictionaries: Record<Locale, Dictionary> = { ko, en }
