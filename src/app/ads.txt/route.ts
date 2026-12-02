// /ads.txt — Google AdSense 게시자 인증 파일.
// 게시자 ID는 공개 식별자라 기본값으로 코드에 둔다.
// 1round.commit2.app 과 같은 환경 변수 NEXT_PUBLIC_ADSENSE_CLIENT(`ca-pub-…`)가 있으면 그 값을 쓴다.
// 빌드 시점에 정적 파일로 만들어지므로, 값을 바꾸면 다시 배포해야 반영된다.
export const dynamic = "force-static"

// AdSense 의 Google 인증 기관 ID(TAG-ID). 모든 AdSense 게시자에게 같은 값이다.
const GOOGLE_TAG_ID = "f08c47fec0942fa0"
const DEFAULT_ADSENSE_CLIENT = "ca-pub-1938780051115964"

export function GET() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT?.trim() || DEFAULT_ADSENSE_CLIENT
  const publisherId = client?.match(/^(?:ca-)?(pub-\d{16})$/)?.[1]

  const body = publisherId
    ? `google.com, ${publisherId}, DIRECT, ${GOOGLE_TAG_ID}\n`
    : "# 광고 퍼블리셔 id가 아직 설정되지 않았습니다 (NEXT_PUBLIC_ADSENSE_CLIENT)\n"

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
