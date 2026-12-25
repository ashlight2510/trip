"use client";

import Link from "next/link";
import { AdSenseUnit } from "@/components/adsense-unit";
import { AffiliateCta } from "@/components/affiliate-cta";
import { ShareButton } from "@/components/share-button";
import { TravelKit } from "@/components/travel-kit";
import { categoryColor } from "@/lib/categories";
import { placeSeoPath } from "@/lib/seo-paths";
import { absoluteUrl } from "@/lib/site";
import { track } from "@/lib/track";
import { useEffect } from "react";

const formatKm = (km: number) => (km < 1 ? `약 ${Math.max(50, Math.round(km * 20) * 50)}m` : `약 ${km.toFixed(1)}km`);

export type PlaceSeoCard = {
  id: string;
  name: string;
  category: string;
  city_name: string | null;
  district_name: string | null;
  address: string | null;
  source_count: number;
  is_pick: boolean;
  sources: { id: string; type: string; title: string; url: string }[];
};

export function PlaceSeoView({
  place,
  themeHref,
  themeLabel,
  region,
  kind,
  nearby,
}: {
  place: PlaceSeoCard;
  themeHref: string;
  themeLabel: string;
  region: string;
  kind: string;
  nearby: { id: string; name: string; category: string; km: number }[];
}) {
  useEffect(() => {
    track("place_seo_view", { place_id: place.id });
  }, [place.id]);

  const videos = place.sources.filter((s) => /video|youtube/i.test(s.type)).length;
  const blogs = place.sources.length - videos;
  const summary = [
    `${place.name}, ${region}에 있는 ${kind}${(kind.charCodeAt(kind.length - 1) - 0xac00) % 28 ? "이에요" : "예요"}.`,
    place.sources.length ? `먼저 다녀온 사람들의 ${[blogs && `블로그 후기 ${blogs}개`, videos && `영상 ${videos}개`].filter(Boolean).join("와 ")}를 모아 두었습니다.` : "",
    nearby[0] ? `가장 가까운 추천 장소는 ${nearby[0].name}(${formatKm(nearby[0].km)})입니다.` : "",
    "후기는 원문 링크로 연결됩니다.",
  ].filter(Boolean).join(" ");
  const pageUrl = absoluteUrl(placeSeoPath(place.id));
  const mapHref = `/?q=${encodeURIComponent(place.name)}`;
  const color = categoryColor[place.category as keyof typeof categoryColor] ?? "#78716c";

  return (
    <main className="min-h-dvh bg-[var(--background)] text-[var(--foreground)]">
      <div className="mx-auto max-w-3xl px-5 pb-8 pt-10">
        <p className="text-xs tracking-[0.28em] text-stone-500">풍경너머 · PLACE</p>
        <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] text-stone-500">
              {region}
            </p>
            <h1 className="font-display mt-1 text-3xl leading-tight text-stone-900 md:text-4xl">
              {place.name}
            </h1>
            {place.address ? (
              <p className="mt-1 text-xs text-stone-500">{place.address}</p>
            ) : null}
          </div>
          <ShareButton
            compact
            label="공유"
            copiedLabel="복사됨"
            title={`${place.name} · 풍경너머`}
            text={`${place.name} — 후기 지도로 미리 보기`}
            url={pageUrl}
            event="share_place"
            eventProps={{ place_id: place.id, from: "seo" }}
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span
            className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-white"
            style={{ background: color }}
          >
            {kind}
          </span>
          {place.is_pick ? (
            <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800 ring-1 ring-amber-200">
              픽
            </span>
          ) : null}
          {place.source_count > 0 ? (
            <span className="text-[11px] text-stone-500">후기 {place.source_count}</span>
          ) : null}
        </div>

        <p className="mt-4 text-sm leading-relaxed text-stone-600">
          {summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            href={mapHref}
            onClick={() => track("place_seo_open_map", { place_id: place.id })}
            className="rounded-full bg-stone-900 px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-stone-800"
          >
            지도에서 보기
          </Link>
          <Link
            href={`/trip/place/?id=${encodeURIComponent(place.id)}`}
            onClick={() => track("place_seo_solo", { place_id: place.id })}
            className="rounded-full bg-[#1b4965] px-3.5 py-1.5 text-[12px] font-semibold text-white hover:bg-[#163a52]"
          >
            나홀로 거리뷰
          </Link>
          <Link
            href={themeHref}
            className="rounded-full px-3.5 py-1.5 text-[12px] font-semibold text-[#1b4965] ring-1 ring-sky-200 hover:bg-sky-50"
          >
            {themeLabel}
          </Link>
        </div>

        <AffiliateCta className="mt-3" placeName={place.name} cityName={place.city_name} />
        <TravelKit className="mt-4" />
        <AdSenseUnit className="mt-6 rounded-2xl bg-white/60 py-2 ring-1 ring-stone-200/70" slotKey={`place-mid-${place.id}`} />

        <section className="mt-10">
          <h2 className="text-lg font-bold text-stone-900">연결된 후기</h2>
          {place.sources.length === 0 ? (
            <p className="mt-3 text-sm text-stone-500">아직 등록된 링크가 없어요.</p>
          ) : (
            <ul className="mt-3 space-y-2">
              {place.sources.map((src, i) => (
                <li key={src.id} className="rounded-xl border border-stone-200/90 bg-white px-3 py-2.5 shadow-sm">
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="block hover:opacity-85"
                    onClick={() =>
                      track("open_review", {
                        place_id: place.id,
                        source_id: src.id,
                        type: src.type,
                        from: "seo",
                      })
                    }
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold tabular-nums text-stone-400">
                        {i + 1}
                      </span>
                      <span className="rounded-full bg-stone-100 px-2 py-0.5 text-[10px] font-semibold text-stone-600">
                        {src.type}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-sm font-semibold text-stone-900">
                      {src.title}
                    </p>
                    <p className="mt-1 text-[11px] font-semibold text-[#1b4965]">원문 보기 →</p>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
        {nearby.length > 0 ? (
          <section className="mt-10">
            <h2 className="text-lg font-bold text-stone-900">{place.name} 근처 가볼 만한 곳</h2>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {nearby.map((n) => (
                <li key={n.id}>
                  <Link href={placeSeoPath(n.id)} className="flex items-baseline justify-between gap-3 rounded-xl bg-white px-3.5 py-3 ring-1 ring-stone-200/90 hover:bg-stone-50">
                    <span className="font-semibold text-stone-900">{n.name}</span>
                    <span className="shrink-0 text-xs text-stone-500">직선 {formatKm(n.km)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <AdSenseUnit className="mt-10 rounded-2xl bg-white/60 py-2 ring-1 ring-stone-200/70" slotKey={`place-bottom-${place.id}`} />
      </div>
    </main>
  );
}
