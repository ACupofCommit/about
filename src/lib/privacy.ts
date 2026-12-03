import type { Locale } from "./dictionaries"

type Item = { text: string; link?: { href: string; label: string } }
type Privacy = { title: string; intro: string; sections: { title: string; items: Item[] }[]; effective: string }

const EMAIL = { href: "mailto:help@commit2.app", label: "help@commit2.app" }

// 수집 항목(분석 도구, 광고 등)이 바뀌면 내용과 시행일을 두 언어 모두 고친다.
export const privacy: Record<Locale, Privacy> = {
  ko: {
    title: "개인정보처리방침",
    intro: "커밋한잔 홈페이지(commit2.app)가 방문자의 정보를 어떻게 다루는지 설명합니다.",
    sections: [
      {
        title: "1. 수집하는 정보",
        items: [
          { text: "이 홈페이지에는 회원가입, 로그인, 입력 양식이 없습니다. 이름이나 이메일을 받지 않습니다." },
          { text: "방문 통계: Vercel Web Analytics로 방문한 페이지, 유입 경로, 국가, 기기·브라우저 종류를 집계합니다. 이 통계에는 쿠키를 쓰지 않습니다." },
          { text: "접속 기록: 호스팅 과정에서 IP 주소, 브라우저 정보, 접속 시각이 Vercel의 로그에 남을 수 있습니다." },
          { text: "메일로 문의하면 답변을 위해 보낸 사람의 이메일 주소와 내용을 확인합니다." },
        ],
      },
      {
        title: "2. 쿠키와 브라우저 저장소",
        items: [
          { text: "고른 언어를 기억하는 쿠키와, 화면 테마를 기억하는 브라우저 저장소를 씁니다. 브라우저 설정에서 지울 수 있습니다." },
        ],
      },
      {
        title: "3. 광고와 제휴 링크",
        items: [
          { text: "commit2.app의 하위 서비스(예: 1Round)는 Google AdSense 등의 광고를 표시할 수 있습니다." },
          { text: "Google을 포함한 제3자 광고 사업자는 쿠키를 사용해 이 사이트나 다른 사이트의 이전 방문 기록을 바탕으로 광고를 게재할 수 있습니다.", link: { href: "https://policies.google.com/technologies/ads?hl=ko", label: "Google 광고 정책" } },
          { text: "맞춤 광고는 Google 광고 설정에서 끌 수 있습니다.", link: { href: "https://adssettings.google.com", label: "광고 설정" } },
          { text: "일부 링크는 제휴 링크입니다. 링크로 이동하면 해당 서비스가 자체 쿠키로 유입 경로를 확인할 수 있습니다." },
        ],
      },
      {
        title: "4. 하위 서비스",
        items: [
          { text: "1Round에서 처리하는 개인정보는 1Round의 처리방침을 따릅니다.", link: { href: "https://1round.commit2.app/privacy", label: "1Round 개인정보처리방침" } },
        ],
      },
      {
        title: "5. 문의",
        items: [{ text: "개인정보 담당: 커밋한잔 ·", link: EMAIL }],
      },
    ],
    effective: "시행일: 2026년 12월 4일",
  },
  en: {
    title: "Privacy Policy",
    intro: "How the A Cup of Commit website (commit2.app) handles visitor information.",
    sections: [
      {
        title: "1. Information we collect",
        items: [
          { text: "This website has no sign-up, login, or forms. We do not ask for your name or email." },
          { text: "Visit statistics: Vercel Web Analytics counts pages viewed, referrers, countries, and device and browser types. It does not use cookies." },
          { text: "Access logs: your IP address, browser information, and access time may be kept in Vercel's hosting logs." },
          { text: "If you email us, we see your email address and message so that we can reply." },
        ],
      },
      {
        title: "2. Cookies and browser storage",
        items: [
          { text: "We use a cookie to remember your language and browser storage to remember your theme. You can clear both in your browser settings." },
        ],
      },
      {
        title: "3. Ads and affiliate links",
        items: [
          { text: "Services under commit2.app, such as 1Round, may show ads from Google AdSense and other networks." },
          { text: "Third-party vendors, including Google, may use cookies to serve ads based on your prior visits to this website or other websites.", link: { href: "https://policies.google.com/technologies/ads?hl=en", label: "Google advertising policies" } },
          { text: "You can turn off personalized ads in Google's ad settings.", link: { href: "https://adssettings.google.com", label: "Ads Settings" } },
          { text: "Some links are affiliate links. When you follow one, that service may use its own cookies to identify the referral." },
        ],
      },
      {
        title: "4. Other services",
        items: [
          { text: "Personal information handled by 1Round is covered by its own policy.", link: { href: "https://1round.commit2.app/privacy", label: "1Round Privacy Policy (Korean)" } },
        ],
      },
      {
        title: "5. Contact",
        items: [{ text: "Privacy contact: A Cup of Commit ·", link: EMAIL }],
      },
    ],
    effective: "Effective date: December 4, 2026",
  },
}
