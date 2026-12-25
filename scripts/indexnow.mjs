// 배포가 끝난 뒤 사이트맵의 주소를 네이버와 빙에 알린다(IndexNow). --dry 는 보내지 않고 개수만 보여 준다.
// KEY 는 비밀이 아니다. public/ 에 같은 이름의 파일로 공개한다.
const HOST = "trip.funnyfunny.cloud", KEY = "32a933a3d7e39510a435725f8a1a2b51";
const TO = { 네이버: "https://searchadvisor.naver.com/indexnow", 빙: "https://www.bing.com/indexnow" };
const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text(), urlList = [...xml.matchAll(/<loc>([^<]+)/g)].map((m) => m[1]);
console.log("주소", urlList.length);
if (!process.argv.includes("--dry")) {
  if ((await (await fetch(`https://${HOST}/${KEY}.txt`)).text()).trim() !== KEY) throw Error("키 파일이 아직 배포되지 않았어요");
  for (const [name, url] of Object.entries(TO)) try { const r = await fetch(url, { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }), signal: AbortSignal.timeout(20000) }); console.log(name, r.status, r.ok ? "받음" : (await r.text()).slice(0, 200)); } catch (e) { console.log(name, "실패", e.message); }
}
