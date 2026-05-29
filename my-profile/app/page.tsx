import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black text-black dark:text-zinc-50 px-6">
      <main className="flex flex-col items-center max-w-2xl w-full gap-12 py-20 text-center">
        {/* Profile Header */}
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-zinc-800 shadow-xl">
            <Image
              src="/globe.svg" // Placeholder, in a real scenario this might be a profile pic
              alt="Kim Yu-hyeon"
              fill
              className="object-cover p-4 bg-zinc-100 dark:bg-zinc-900"
            />
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight">김유현</h1>
            <p className="text-xl text-zinc-600 dark:text-zinc-400 font-medium">
              몽대지 | 몽커
            </p>
          </div>
        </div>

        {/* Introduction */}
        <div className="space-y-4 max-w-md">
          <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
            안녕하세요! 리그 오브 레전드 렝가 장인으로 활동하고 있는 
            <span className="font-bold text-black dark:text-white"> 몽대지</span> 김유현입니다.
          </p>
          <p className="text-md text-zinc-500 dark:text-zinc-400">
            유튜브 채널 <span className="font-semibold text-red-600 dark:text-red-500">몽커</span>를 통해 
            다양한 게임 콘텐츠를 공유하고 있습니다.
          </p>
        </div>

        {/* Links / CTA */}
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <a
            href="https://www.youtube.com/@monker_lo" 
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-red-600 text-white font-bold transition-transform hover:scale-105 active:scale-95 shadow-lg"
          >
            YouTube 구독하기
          </a>
          <a
            href="https://www.op.gg/summoners/kr/몽대지-KR1"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-black font-bold transition-transform hover:scale-105 active:scale-95 shadow-lg"
          >
            OP.GG 전적 확인
          </a>
        </div>

        {/* Tags/Skills */}
        <div className="flex flex-wrap justify-center gap-2 pt-4">
          {["렝가 장인", "그랜드마스터", "콘텐츠 크리에이터", "League of Legends"].map((tag) => (
            <span 
              key={tag}
              className="px-4 py-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              #{tag}
            </span>
          ))}
        </div>
      </main>

      <footer className="mt-auto py-8 text-zinc-400 dark:text-zinc-600 text-sm">
        © {new Date().getFullYear()} Kim Yu-hyeon. All rights reserved.
      </footer>
    </div>
  );
}
