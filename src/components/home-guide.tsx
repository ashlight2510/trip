import Link from "next/link";
import { getIndexedPlaces, placeSeoPath } from "@/lib/indexed-places";
import { CATEGORY_KO, regionLabel } from "@/lib/place-quality";
import { SEO_LANDINGS, seoLandingPath } from "@/lib/seo-landings";

/** Server-rendered guide under the map: the map itself is empty HTML to crawlers and slow phones. */
export function HomeGuide() {
  const places = getIndexedPlaces(18);
  return (
    <section className="border-t border-stone-200 bg-[var(--background)] text-[var(--foreground)]">
      <div className="mx-auto max-w-4xl px-5 pb-20 pt-10">
        <h1 className="font-display text-3xl text-stone-900 md:text-4xl">풍경너머, 여행 후기를 지도에서 미리 보기</h1>
        <p className="mt-3 text-base leading-relaxed text-stone-600">
          가고 싶은 곳을 지도에서 고르면 블로그와 유튜브 후기를 한곳에 모아 보여 드려요. 거리뷰로 그 자리에 먼저 서 보고, 마음에 드는 곳을 이어 하루 일정까지 짤 수 있습니다. 가입 없이 무료로 쓸 수 있어요.
        </p>
        <h2 className="mt-9 text-xl font-bold text-stone-900">어디로 갈까요</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {SEO_LANDINGS.map((l) => (
            <li key={l.slug}>
              <Link href={seoLandingPath(l.slug)} className="block rounded-2xl bg-white/80 p-3.5 ring-1 ring-stone-200/80 hover:bg-white">
                <span className="font-semibold text-stone-900">{l.keywords[0]}</span>
                <span className="mt-1 block text-sm text-stone-600">{l.description.split(". ")[0].replace(/\.$/, "")}.</span>
              </Link>
            </li>
          ))}
        </ul>
        <h2 className="mt-9 text-xl font-bold text-stone-900">후기가 많은 곳</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {places.map((p) => (
            <li key={p.id}>
              <Link href={placeSeoPath(p.id)} className="inline-block rounded-full bg-white px-3.5 py-2 text-sm text-stone-800 ring-1 ring-stone-200 hover:bg-stone-50">
                {p.name} <span className="text-stone-500">{regionLabel(p)} {CATEGORY_KO[p.category]}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-8 flex flex-wrap gap-x-4 gap-y-2 text-sm text-[#1b4965]">
          <Link href="/explore/" className="underline underline-offset-2">여행 테마 모두 보기</Link>
          <Link href="/p/" className="underline underline-offset-2">후기 많은 장소</Link>
          <Link href="/picks/" className="underline underline-offset-2">풍경너머 픽</Link>
          <Link href="/vlog/" className="underline underline-offset-2">가상 브이로그</Link>
          <Link href="/christmas/" className="underline underline-offset-2">전 세계 크리스마스</Link>
          <a href="https://funnyfunny.cloud/" className="underline underline-offset-2">FunnyFunny 놀이터</a>
        </p>
      </div>
    </section>
  );
}
