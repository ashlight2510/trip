// 방문 통계. funnyfunny.cloud 와 같은 Amplitude 프로젝트를 쓴다.
// 화면 녹화와 클릭 자동수집은 켜지 않고, 주소의 ? 뒤(검색어)와 긴 글자는 보내지 않는다.
(function () {
  if (window.__ffStats || !/(^|\.)funnyfunny\.cloud$/.test(location.hostname)) return;
  window.__ffStats = true;
  var queue = [], send = null, last = "";
  function track(name, props) {
    var p = { tool: "trip" };
    Object.keys(props || {}).forEach(function (k) { var v = props[k]; if (/^(q|query|text|name|nickname|email|url)$/i.test(k)) return; if (typeof v === "number" || typeof v === "boolean" || (typeof v === "string" && v.length < 60)) p[k] = v; });
    send ? send(name, p) : queue.push([name, p]);
  }
  window.amplitude = { track: track };
  function view() { if (location.pathname === last) return; last = location.pathname; track("[Amplitude] Page Viewed", { "[Amplitude] Page Domain": location.hostname, "[Amplitude] Page Path": location.pathname, "[Amplitude] Page Title": document.title.slice(0, 59) }); }
  ["pushState", "replaceState"].forEach(function (k) { var f = history[k]; history[k] = function () { var r = f.apply(this, arguments); setTimeout(view, 300); return r; }; });
  addEventListener("popstate", function () { setTimeout(view, 300); });
  view();
  var s = document.createElement("script"); s.async = true; s.src = "https://cdn.amplitude.com/libs/analytics-browser-2.11.1-min.js.gz";
  s.onload = function () {
    var a = window.amplitude; if (!a || !a.init) return; var raw = a.track;
    a.init("e26892cbcb10d35acb0486cf0d0e9c55", undefined, { autocapture: { attribution: true, sessions: true, pageViews: false, formInteractions: false, fileDownloads: false, elementInteractions: false } });
    send = function (n, p) { raw(n, p); }; window.amplitude = { track: track }; queue.splice(0).forEach(function (q) { send(q[0], q[1]); });
  };
  document.head.appendChild(s);
})();
