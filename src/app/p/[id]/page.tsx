import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlaceSeoView } from "@/components/place-seo-view";
import { getAllSeoPlaceIds, getNearbySeoPlaces, placeSeoPath } from "@/lib/indexed-places";
import { CATEGORY_KO, regionLabel } from "@/lib/place-quality";
import { getStaticPlaceById } from "@/lib/static-places-file";
import { SEO_LANDINGS, seoLandingPath } from "@/lib/seo-landings";

export function generateStaticParams() {
  return getAllSeoPlaceIds().map((id) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const place = getStaticPlaceById(id);
  if (!place) return { title: "풍경너머" };
  const region = regionLabel(place), kind = CATEGORY_KO[place.category] ?? "여행지";
  const title = `${place.name} 후기 모음 — ${region} ${kind}`;
  const description = `${region} ${kind} ${place.name}의 ${place.sources.length ? `블로그·유튜브 후기 ${place.sources.length}개와 ` : ""}위치, 가까운 가볼 만한 곳을 한 페이지에서 보세요.${place.address ? ` 주소: ${place.address}` : ""}`;
  const url = `https://trip.funnyfunny.cloud${placeSeoPath(place.id)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      locale: "ko_KR",
      siteName: "풍경너머",
      images: [{ url: "/logo-brand.png", width: 512, height: 512, alt: place.name }],
    },
  };
}

export default async function PlaceSeoPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const place = getStaticPlaceById(id);
  if (!place) notFound();

  const relatedTheme = SEO_LANDINGS.find(
    (l) => l.cityId && l.cityId === place.city_id && l.category === place.category,
  ) ?? SEO_LANDINGS.find((l) => l.cityId === place.city_id && !l.category);

  const url = `https://trip.funnyfunny.cloud${placeSeoPath(place.id)}`;
  const ld = {
    "@context": "https://schema.org",
    "@type": place.category === "cafe" ? "CafeOrCoffeeShop" : place.category === "restaurant" ? "Restaurant" : place.category === "beach" ? "Beach" : "TouristAttraction",
    name: place.name,
    description: `${place.name} 후기·지도 — 풍경너머`,
    url,
    address: place.address
      ? { "@type": "PostalAddress", streetAddress: place.address, addressCountry: "KR" }
      : undefined,
    geo: {
      "@type": "GeoCoordinates",
      latitude: place.lat,
      longitude: place.lng,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
      <PlaceSeoView
        place={place}
        region={regionLabel(place)}
        kind={CATEGORY_KO[place.category] ?? "여행지"}
        nearby={getNearbySeoPlaces(place)}
        themeHref={relatedTheme ? seoLandingPath(relatedTheme.slug) : "/explore/"}
        themeLabel={relatedTheme?.keywords[0] ?? "여행 테마"}
      />
      <div className="mx-auto max-w-3xl px-5 pb-16">
        <p className="text-xs text-stone-400">
          <Link href="/explore/" className="underline-offset-2 hover:underline">
            여행 테마
          </Link>
          {" · "}
          <Link href="/p/" className="underline-offset-2 hover:underline">
            후기 많은 장소
          </Link>
        </p>
      </div>
    </>
  );
}
