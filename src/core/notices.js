/* ═══════════════════════════════════════════════════ MELDUNGEN ═══
   say():  Antwort auf etwas, das man gerade getan hat – erscheint sofort.
   news(): Neuigkeit nebenbei – wartet, bis man in Ruhe auf einer Karte steht,
           und kommt nur einzeln mit Pause dazwischen. */
const NEWS_CALM = 2500, NEWS_GAP = 25000;
function makeNotices(show) {
  const n = {
    queue: [], cur: null, calmSince: 0, nextNews: 0,
    put(m, now) {
      n.cur = { ...m, until: now + m.ms };
      show(m.txt);
      if (m.start) m.start();
    },
    say(txt, ms = 2600, now = Date.now()) {
      // Unterbrochene Neuigkeit später noch einmal zeigen, wenn sie kaum zu lesen war
      if (n.cur && n.cur.news && now < n.cur.until - n.cur.ms * .5) n.queue.unshift({ txt: n.cur.txt, ms: n.cur.ms, news: true });
      n.put({ txt, ms }, now);
      n.nextNews = Math.max(n.nextNews, now + ms + 1500);
    },
    news(txt, ms = 4200, start) {
      if (!n.queue.some(m => m.txt === txt)) n.queue.push({ txt, ms, start, news: true });
    },
    clear() {
      n.queue = [];
      n.cur = null;
      show("");
    },
    /* calm: Karte ist zu sehen und nichts liegt darüber */
    tick(calm, now = Date.now()) {
      if (n.cur && (now >= n.cur.until || n.cur.news && !calm)) {
        if (n.cur.news) n.nextNews = Math.max(n.nextNews, now + NEWS_GAP);
        n.cur = null;
        show("");
      }
      if (!calm) { n.calmSince = 0; return; }
      if (!n.calmSince) n.calmSince = now;
      if (!n.cur && n.queue.length && now - n.calmSince >= NEWS_CALM && now >= n.nextNews) n.put(n.queue.shift(), now);
    }
  };
  return n;
}
