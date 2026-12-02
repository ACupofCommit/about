// /ads.txt — Google AdSense 게시자 인증 파일.
// 1round.commit2.app 과 같은 환경 변수 NEXT_PUBLIC_ADSENSE_CLIENT(`ca-pub-…`)에서 게시자 ID를 읽는다.
// 빌드 시점에 정적 파일로 만들어지므로, 값을 바꾸면 다시 배포해야 반영된다.
export const dynamic = "force-static"

// AdSense 의 Google 인증 기관 ID(TAG-ID). 모든 AdSense 게시자에게 같은 값이다.
const GOOGLE_TAG_ID = "f08c47fec0942fa0"

export function GET() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim()
  const publisherId = client?.match(/^(?:ca-)?(pub-\d{16})$/i)?.[1].toLowerCase()

  // 값을 넣었는데 형식이 틀리면 빌드 로그에 남긴다. (안내 주석만 배포되는 것을 알아채기 위해)
  if (client && !publisherId) {
    console.warn(`[ads.txt] NEXT_PUBLIC_ADSENSE_CLIENT 형식이 올바르지 않습니다: "${client}" (예: ca-pub-0000000000000000)`)
  }

  const body = publisherId
    ? `google.com, ${publisherId}, DIRECT, ${GOOGLE_TAG_ID}\n`
    : "# 광고 퍼블리셔 id가 아직 설정되지 않았습니다 (NEXT_PUBLIC_ADSENSE_CLIENT)\n"

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
