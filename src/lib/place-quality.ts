import type { StaticPlaceRow } from "@/lib/static-places-file";

/** Name looks like a shop next to the sight (안경점, 빨래방, 치킨집 …), not the sight itself. */
const SHOP = /(점|본점|직영점)$|안경|포토|스튜디오|호텔|모텔|펜션|빨래방|마트|치킨|막국수|식당|골프|커피|농협|약국|부동산|노래|카센터|교차로|주차장|편의점/;
const BEACH = /해변|해수욕장|비치|해안|바다|모래|포구|항$|섬|beach|리티디안/i;
const SIGHTS = new Set(["beach", "heritage", "landmark", "park", "forest", "viewpoint", "street"]);

const shortCity = (s: string) => s.replace(/(특별자치시|특별시|광역시|시|군)$/, "");

/** Address and assigned city must agree — a wrong city also means a wrong pin. */
export function regionMatches(p: StaticPlaceRow): boolean {
  if (!p.address || !p.city_name) return true;
  if (!/^(서울|부산|대구|인천|광주|대전|울산|세종|경기|강원|충청|충북|충남|전북|전남|전라|경북|경남|경상|제주)/.test(p.address)) return true;
  return p.address.includes(shortCity(p.city_name));
}

/** Good enough to recommend on theme pages and to offer to search engines. */
export function isRecommendable(p: StaticPlaceRow): boolean {
  if (!regionMatches(p)) return false;
  if (SIGHTS.has(p.category) && SHOP.test(p.name)) return false;
  if (p.category === "beach" && !BEACH.test(p.name)) return false;
  return true;
}

/** "서울 중구", "강릉시", "제주시 조천읍" — read from the address, not the guessed district. */
export function regionLabel(p: Pick<StaticPlaceRow, "address" | "city_name">): string {
  const t = (p.address ?? "").split(/\s+/).filter(Boolean);
  const metro = /^(서울|부산|대구|인천|광주|대전|울산|세종)/.exec(t[0] ?? "")?.[1];
  const parts = t.slice(1, 4).filter((x) => /(시|군|구|읍|면)$/.test(x)).slice(0, metro ? 1 : 2);
  return [metro, ...parts].filter(Boolean).join(" ") || p.city_name || "";
}

export const CATEGORY_KO: Record<string, string> = {
  beach: "해변", cafe: "카페", forest: "숲", market: "시장", heritage: "문화유산",
  landmark: "명소", restaurant: "맛집", park: "공원", street: "거리", viewpoint: "전망 명소",
};

export function distanceKm(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}
