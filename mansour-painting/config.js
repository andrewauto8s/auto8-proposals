// ============================================================
//  Mansour proposal settings — edit this file, nothing else.
//
//  PAYMENT_URL: paste your checkout / invoice link between the quotes.
//  While it is empty, the "Get started" pay buttons stay hidden.
//
//  OPEN_WEBHOOK: inbound webhook (GoHighLevel workflow). The page POSTs
//  a small JSON event when a visitor opens it or taps the pay button:
//    { "client": "mansour", "page": "summary",
//      "event": "opened" | "pay_click", "when": ISO time,
//      "device": "phone" | "desktop", "referrer": "...", "url": "..." }
//
//  Open the page once with ?me=1 on each of your own devices so your
//  visits don't ping you.
// ============================================================
window.AUTO8_PAYMENT_URL = "";
window.AUTO8_OPEN_WEBHOOK = "https://services.leadconnectorhq.com/hooks/bgJlG66yBBWsAdgtyFep/webhook-trigger/602ee0b7-84e8-46b0-b8cc-d30a608c2678";
