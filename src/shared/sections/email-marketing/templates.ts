import {
  ADDRESS, COMPANY, DOMAIN, EMAIL, MONO, SANS, SERIF, SITE,
  button, doc, eyebrow, footer, h1, h2, heroImg, logoRow, para, productGrid, px, row, sp,
  type Theme,
} from "./emailKit";

export type EmailTemplate = {
  id: string;
  name: string;
  category: string;
  description: string;
  subject: string;
  preheader: string;
  bestFor: string;
  tip: string;
  /** `base` is the folder that hosts the hero images, ending with a slash. */
  build: (base: string) => string;
};

// ---------- tiny layout helpers (local to the designs) ----------
const T = (inner: string, extra = "") => `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" ${extra}>${inner}</table>`;
const gap = (h: number) => `<div style="height:${h}px;line-height:${h}px;font-size:0;">&nbsp;</div>`;
const tx = (t: Theme, s: string, o: { size?: number; color?: string; w?: number; align?: string; ls?: string; up?: boolean; font?: string; lh?: number } = {}) =>
  `<div style="font-family:${o.font ?? t.body};font-size:${o.size ?? 15}px;line-height:${o.lh ?? Math.round((o.size ?? 15) * 1.5)}px;color:${o.color ?? t.muted};font-weight:${o.w ?? 400};text-align:${o.align ?? "left"};${o.ls ? `letter-spacing:${o.ls};` : ""}${o.up ? "text-transform:uppercase;" : ""}">${s}</div>`;
const box = (inner: string, bg: string, radius = 16, pad = "20px 22px", border?: string) =>
  T(`<tr><td style="padding:${pad};background:${bg};border-radius:${radius}px;${border ? `border:${border};` : ""}">${inner}</td></tr>`);
const grid = (cells: string[], g = 12) =>
  T(`<tr>${cells.map((c, i) => `<td class="stack" width="${Math.floor(100 / cells.length)}%" valign="top" style="padding:0 ${i < cells.length - 1 ? g / 2 : 0}px 12px ${i > 0 ? g / 2 : 0}px;">${c}</td>`).join("")}</tr>`);
const pill = (text: string, bg: string, color: string) =>
  `<span style="display:inline-block;padding:5px 11px;border-radius:999px;background:${bg};font-family:${SANS};font-size:11px;line-height:14px;letter-spacing:1.2px;text-transform:uppercase;font-weight:700;color:${color};">${text}</span>`;
const art = (base: string, name: string, alt: string) => heroImg(`${base}${name}.jpg`, alt);
const link = (color: string, text: string) => `<a href="${SITE}" target="_blank" style="font-family:${SANS};font-size:14px;line-height:18px;font-weight:700;color:${color};">${text}</a>`;
const mk = (bg: string, card: string, text: string, muted: string, accent: string, accentText: string, btn: string, btnText: string, border: string, soft: string, radius: number, x: Partial<Theme> = {}): Theme =>
  ({ bg, card, text, muted, accent, accentText, btn, btnText, border, soft, radius, head: SANS, body: SANS, ...x });
const codeBox = (t: Theme, c: string, label: string, color = t.accent, bg = "transparent") =>
  T(`<tr><td align="center" style="padding:20px;border:2px dashed ${color};border-radius:14px;background:${bg};">${tx(t, label, { size: 12, ls: "2px", up: true, align: "center", w: 700 })}<div style="font-family:${MONO};font-size:30px;line-height:36px;font-weight:700;letter-spacing:4px;color:${t.text};padding-top:6px;text-align:center;">${c}</div></td></tr>`);
/** numbered rows with a big numeral on the left */
const numRows = (t: Theme, items: [string, string][], numColor: string, line: string) =>
  T(items.map(([a, b], i) => `<tr><td width="58" valign="top" style="padding:14px 0;border-bottom:1px solid ${line};font-family:${t.head};font-size:30px;line-height:32px;font-weight:700;letter-spacing:-1px;color:${numColor};">${String(i + 1).padStart(2, "0")}</td><td valign="top" style="padding:14px 0;border-bottom:1px solid ${line};">${tx(t, a, { size: 17, w: 700, color: t.text, lh: 22 })}${tx(t, b, { size: 14, lh: 21 })}</td></tr>`).join(""));
const avatar = (t: Theme, ini: string, bg: string, color = "#ffffff") =>
  `<table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td width="40" height="40" align="center" valign="middle" style="width:40px;height:40px;border-radius:50%;background:${bg};font-family:${t.head};font-size:14px;line-height:40px;font-weight:700;color:${color};">${ini}</td></tr></table>`;
const stars = `<div style="font-family:${SANS};font-size:16px;letter-spacing:3px;line-height:20px;color:#F5B301;">&#9733;&#9733;&#9733;&#9733;&#9733;</div>`;

// ---------- 24 templates ----------
export const TEMPLATES: EmailTemplate[] = [
  // ===== Promotions =====
  {
    id: "bold-promo", name: "Bold Black Promo", category: "Promotions",
    description: "High-contrast dark layout with a poster hero, three result cards and a services panel.",
    subject: "Your next 90 days of growth, mapped out",
    preheader: "Results-driven marketing for ambitious brands. Free strategy call inside.",
    bestFor: "Agencies, consultants and service businesses selling a call.",
    tip: "Swap the three stats for your own proof. Real numbers outperform adjectives.",
    build: (b) => {
      const t = mk("#0b0b0f", "#0b0b0f", "#ffffff", "#b9b9c2", "#ff3b30", "#ffffff", "#ff3b30", "#ffffff", "#25252d", "#15151b", 14, { weight: 700, spacing: "-2px" });
      const stat = (n: string, l: string) => box(tx(t, n, { size: 34, w: 700, color: "#fff", font: SANS, lh: 38, ls: "-1px" }) + tx(t, l, { size: 13, color: "#ffd9d6", lh: 18 }), "#ff3b30", 16, "18px 16px");
      const svc = (a: string, c: string) => `<tr><td style="padding:11px 0;border-bottom:1px solid #ececec;font-family:${SANS};font-size:15px;line-height:20px;font-weight:700;color:#111;">${a}</td><td align="right" style="padding:11px 0;border-bottom:1px solid #ececec;font-family:${SANS};font-size:13px;line-height:18px;color:#777;">${c}</td></tr>`;
      return doc({ t, title: "Your next 90 days of growth, mapped out", pre: "Results-driven marketing for ambitious brands.", rows: [
        logoRow(t, { right: `<a href="${SITE}" style="color:#b9b9c2;">${DOMAIN}</a>` }),
        art(b, "bold-promo", "Bold poster style headline on a dark background"),
        sp(26),
        row(eyebrow(t, "Marketing that performs") + h1(t, "Grow faster with smarter marketing", 44) + gap(14) + para(t, "We help ambitious brands attract the right customers, increase visibility and turn attention into revenue. No guesswork, just a clear plan.")),
        sp(22),
        row(grid([stat("75%", "More engagement"), stat("80%", "Brand awareness"), stat("3x", "Qualified leads")], 10)),
        sp(6),
        row(box(tx(t, "What we do for you", { size: 18, w: 700, color: "#111", lh: 22 }) + gap(6) + T(svc("Paid &amp; organic social", "Strategy + creative") + svc("Email &amp; automation", "Flows that sell") + svc("Search &amp; content", "Rank and convert")), "#ffffff", 18, "22px 24px")),
        sp(24),
        row(button(t, "Book a free strategy call", { full: true })),
        sp(14),
        row(tx(t, `Or write to <a href="mailto:${EMAIL}" style="color:#ff3b30;">${EMAIL}</a>`, { size: 13, align: "center" })),
        sp(8),
        footer(t, { bg: "#0b0b0f" }),
      ].join("") });
    },
  },
  {
    id: "flash-sale", name: "Flash Sale", category: "Promotions",
    description: "Hazard-tape flash sale with three deal cards, a countdown and a single yellow button.",
    subject: "24 hours only: up to 50% off, ends at midnight",
    preheader: "Prices drop for one day. When the clock hits zero, they are gone.",
    bestFor: "Short, time-boxed sales across ecommerce, apps and courses.",
    tip: "Send it twice: once at launch and once four hours before the deadline.",
    build: (b) => {
      const t = mk("#130a10", "#130a10", "#ffffff", "#d6c7cf", "#ffd21a", "#111111", "#ffd21a", "#111111", "#2b1a22", "#1f121a", 14, { weight: 700, spacing: "-2px" });
      const deal = (off: string, what: string) => box(tx(t, off, { size: 36, w: 700, color: "#ffd21a", lh: 38, ls: "-1px", align: "center" }) + tx(t, what, { size: 13, color: "#fff", align: "center", lh: 18 }), "#1f121a", 16, "18px 10px", "1px solid #3a2330");
      const clock = ["12", "34", "56"].map((n, i) => `<td align="center" style="padding:0 6px;"><div style="background:#ffd21a;border-radius:14px;padding:14px 20px;font-family:${MONO};font-size:28px;line-height:32px;font-weight:700;color:#111;">${n}</div>${tx(t, ["Hours", "Mins", "Secs"][i], { size: 11, ls: "1.5px", up: true, align: "center", color: "#d6c7cf" })}</td>`).join("");
      return doc({ t, title: "Flash sale: up to 50% off", pre: "24 hours only. Prices drop at midnight.", rows: [
        logoRow(t, { align: "center" }),
        art(b, "flash-sale", "Flash sale poster with hazard tape"),
        sp(26),
        row(h1(t, "Everything you want. <span style='color:#ffd21a;'>Half the price.</span>", 38, "#fff", "center"), "0 28px"),
        sp(12),
        row(para(t, "Our biggest discounts of the season are live right now. When the timer ends, so do the deals.", 16, "#d6c7cf", "center"), "0 34px"),
        sp(22),
        row(grid([deal("50%", "Bestsellers"), deal("40%", "New season"), deal("30%", "Everything else")], 10)),
        sp(8),
        row(`<table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0"><tr>${clock}</tr></table>`),
        sp(26),
        row(button(t, "Shop the sale", { full: true, radius: 999 })),
        sp(12),
        row(tx(t, "Free returns on every order.", { size: 13, align: "center" })),
        sp(8),
        footer(t, { bg: "#130a10" }),
      ].join("") });
    },
  },
  {
    id: "black-friday", name: "Black Friday", category: "Promotions",
    description: "Black and electric lime with a coupon ticket and three deal rows with big numerals.",
    subject: "Black Friday is live: extra 30% off, code inside",
    preheader: "Use BLACK30 before midnight Monday. No exclusions.",
    bestFor: "Seasonal sales where one code drives the whole campaign.",
    tip: "Put the code in the preheader too so it is visible before the open.",
    build: (b) => {
      const t = mk("#0a0a0a", "#0a0a0a", "#ffffff", "#a9a9a9", "#c8ff3d", "#0a0a0a", "#c8ff3d", "#0a0a0a", "#222222", "#151515", 6, { weight: 700, spacing: "-2px" });
      const deal = (n: string, a: string, c: string) => `<tr><td width="120" valign="middle" style="padding:16px 0;border-bottom:1px solid #222;font-family:${SANS};font-size:44px;line-height:46px;font-weight:700;letter-spacing:-2px;color:#c8ff3d;">${n}</td><td valign="middle" style="padding:16px 0;border-bottom:1px solid #222;">${tx(t, a, { size: 17, w: 700, color: "#fff", lh: 22 })}${tx(t, c, { size: 14, lh: 20 })}</td></tr>`;
      const ticket = T(`<tr><td style="padding:22px;background:#c8ff3d;border-radius:12px;"><table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td valign="middle">${tx(t, "Your code", { size: 12, ls: "2px", up: true, w: 700, color: "#33400a" })}<div style="font-family:${MONO};font-size:34px;line-height:40px;font-weight:700;letter-spacing:4px;color:#0a0a0a;">BLACK30</div></td><td align="right" valign="middle" style="font-family:${SANS};font-size:13px;line-height:18px;font-weight:700;color:#0a0a0a;">Extra 30% off<br>ends Mon, 11:59 PM</td></tr></table></td></tr>`);
      return doc({ t, title: "Black Friday is live", pre: "Extra 30% off with code BLACK30.", fonts: ["dm", "mono"], rows: [
        logoRow(t, { align: "center" }),
        art(b, "black-friday", "Black Friday poster in black and lime"),
        sp(24),
        row(ticket),
        sp(18),
        row(T(deal("-50%", "Bestsellers", "The top 20 products, all half price.") + deal("-40%", "New season", "Fresh drops, first time on sale.") + deal("-30%", "Everything else", "Stack your code on top at checkout."))),
        sp(24),
        row(button(t, "Start shopping", { full: true })),
        sp(8),
        footer(t, { bg: "#0a0a0a" }),
      ].join("") });
    },
  },
  // ===== Product =====
  {
    id: "product-launch", name: "Product Launch", category: "Product",
    description: "Soft lilac launch announcement with numbered benefits, a review and a launch price strip.",
    subject: "Meet the new essentials collection (launch price inside)",
    preheader: "Four reasons customers are switching, plus 20% off this week.",
    bestFor: "New product or feature announcements to your whole list.",
    tip: "One hero benefit beats ten features. Keep the list to four lines.",
    build: (b) => {
      const t = mk("#f3eeff", "#ffffff", "#17102e", "#5f5878", "#7c4dff", "#ffffff", "#7c4dff", "#ffffff", "#ebe5fb", "#f6f2ff", 18, { spacing: "-1.4px" });
      return doc({ t, title: "Introducing the essentials collection", pre: "Four reasons customers are switching, plus launch pricing.", rows: [
        logoRow(t, { align: "center" }),
        art(b, "product-launch", "New product launch visual in lilac and pink"),
        sp(28),
        row(eyebrow(t, "Now available") + h1(t, "The new standard<br>for everyday care", 40) + gap(12) + para(t, "Thoughtfully made, simple to use and built to last. Here is why it is already our fastest-selling launch.")),
        sp(18),
        row(numRows(t, [["Made with care", "Quality ingredients and materials, tested for 18 months."], ["Works fast", "Visible results in two weeks, or your money back."], ["Easy returns", "30 days, no questions asked."], ["Free shipping", "On every order over $50."]], "#7c4dff", "#ebe5fb")),
        sp(22),
        row(box(stars + gap(6) + tx(t, "&ldquo;I switched the whole routine in a week. Nothing else comes close.&rdquo;", { size: 16, color: "#17102e", lh: 25, w: 500 }) + gap(8) + tx(t, "Maya R. &middot; verified buyer", { size: 13 }), "#f6f2ff", 18, "20px 22px", "1px solid #e4dcfb")),
        sp(18),
        row(box(T(`<tr><td style="font-family:${SANS};font-size:15px;line-height:20px;font-weight:700;color:#fff;">Launch price</td><td align="right" style="font-family:${SANS};font-size:15px;line-height:20px;color:#fff;"><span style="text-decoration:line-through;opacity:.7;">$60</span> &nbsp;<strong style="font-size:22px;">$48</strong></td></tr>`), "#7c4dff", 14, "16px 20px")),
        sp(20),
        row(button(t, "Shop the collection", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "new-arrivals", name: "New Arrivals Grid", category: "Product",
    description: "Store-style layout with a nav strip, a 2x2 product grid with tags and a free shipping banner.",
    subject: "Just landed: 4 new pieces you will want first",
    preheader: "Fresh this week, and free shipping over $50.",
    bestFor: "Weekly ecommerce drops and catalogue refreshes.",
    tip: "Lead with your best seller in the top-left slot. It gets the most clicks.",
    build: () => {
      const t = mk("#f4f4f2", "#ffffff", "#111111", "#5b5b5b", "#111111", "#ffffff", "#111111", "#ffffff", "#e8e8e4", "#f6f6f3", 14, { spacing: "-1.4px" });
      const nav = T(`<tr>${["New", "Women", "Men", "Sale"].map((n, i) => `<td align="center" style="padding:12px 0;font-family:${SANS};font-size:13px;line-height:16px;letter-spacing:1.5px;text-transform:uppercase;font-weight:700;color:${i === 3 ? "#E13A2D" : "#111"};"><a href="${SITE}" style="color:${i === 3 ? "#E13A2D" : "#111"};">${n}</a></td>`).join("")}</tr>`, `style="border-top:1px solid #e8e8e4;border-bottom:1px solid #e8e8e4;"`);
      return doc({ t, title: "New arrivals", pre: "Fresh this week, and free shipping over $50.", rows: [
        logoRow(t, { align: "center", pad: "26px 32px 16px" }),
        row(nav, "0"),
        row(T(`<tr><td style="padding:34px 0 8px;" align="center">${pill("This week", "#111", "#fff")}${gap(12)}${h1(t, "New arrivals", 52, undefined, "center")}${gap(10)}${tx(t, "Four pieces we cannot stop thinking about.", { size: 16, align: "center" })}</td></tr>`), "0 28px"),
        sp(18),
        row(productGrid(t, [
          { img: px(34939732, 520, 600), name: "Hydrating mist", price: "$24.00 · NEW" },
          { img: px(34939742, 520, 600), name: "Face balm + serum", price: "$48.00 · BESTSELLER" },
          { img: px(39281912, 520, 600), name: "Serum trio", price: "$62.00 · NEW" },
          { img: px(31251033, 520, 600), name: "Daily drops", price: "$29.00 · LOW STOCK" },
        ]), "0 24px"),
        sp(8),
        row(box(T(`<tr><td style="font-family:${SANS};font-size:15px;line-height:20px;font-weight:700;color:#fff;">Free shipping over $50</td><td align="right" style="font-family:${SANS};font-size:13px;line-height:18px;color:#cfcfcf;">+ 30-day returns</td></tr>`), "#111", 12, "16px 20px")),
        sp(20),
        row(button(t, "View all new arrivals", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  // ===== Seasonal =====
  {
    id: "holiday-greeting", name: "Holiday Greeting", category: "Seasonal",
    description: "Deep green and gold greeting with a serif letter from the team and a thank-you gift code.",
    subject: "A small thank-you from all of us",
    preheader: "Happy holidays, plus 15% off your next order.",
    bestFor: "End-of-year thank-you notes that also drive a little revenue.",
    tip: "Sign it with a real name. Warmth beats polish in greeting emails.",
    build: (b) => {
      const t = mk("#06261b", "#0a3a2a", "#ffffff", "#cfe3d9", "#f2c14e", "#0a3a2a", "#f2c14e", "#0a3a2a", "#1e5a43", "#0f4a36", 999, { head: SERIF, weight: 700, spacing: "-1px" });
      return doc({ t, title: "Happy holidays from " + COMPANY, pre: "A thank-you and a small gift inside.", fonts: ["playfair", "dm"], rows: [
        logoRow(t, { align: "center" }),
        art(b, "holiday-greeting", "Holiday greeting with gold ornaments on deep green"),
        sp(30),
        row(h1(t, "A year to be thankful for", 40, "#f2c14e", "center"), "0 30px"),
        sp(16),
        row(tx(t, "Dear friend,", { size: 17, color: "#fff", font: SERIF, lh: 26 }) + gap(10) + tx(t, "Thank you for being part of our year. Your trust, feedback and kind words kept us going. We hope the season brings you rest, good food and time with people you love.", { size: 17, color: "#cfe3d9", font: SERIF, lh: 28 }) + gap(10) + tx(t, "With gratitude,<br>The " + COMPANY + " team", { size: 17, color: "#fff", font: SERIF, lh: 26 }), "0 36px"),
        sp(24),
        row(codeBox(t, "THANKS15", "A gift: 15% off your next order", "#f2c14e")),
        sp(24),
        row(button(t, "Redeem my gift", { align: "center" })),
        sp(26),
        footer(t, { color: "#cfe3d9", bg: "#06261b" }),
      ].join("") });
    },
  },
  // ===== Welcome =====
  {
    id: "welcome", name: "Welcome Email", category: "Welcome",
    description: "Sunny yellow welcome with a first-week checklist in cards and a human support note.",
    subject: "Welcome to " + COMPANY + ". Here is your first week.",
    preheader: "Three quick wins to get set up, and a real person to help.",
    bestFor: "The first email after signup or purchase. Highest open rate you will ever get.",
    tip: "Send within 60 seconds of signup and ask one question the reader can reply to.",
    build: (b) => {
      const t = mk("#fff3c4", "#fffaf0", "#1a1400", "#665b3a", "#1a1400", "#ffd84d", "#1a1400", "#ffd84d", "#f1e3a8", "#fff1b8", 16, { spacing: "-1.5px" });
      const day = (d: string, a: string, c: string) => box(pill(d, "#ffd84d", "#1a1400") + gap(8) + tx(t, a, { size: 17, w: 700, color: "#1a1400", lh: 22 }) + tx(t, c, { size: 14, lh: 21 }), "#ffffff", 16, "16px 18px", "1px solid #f1e3a8");
      return doc({ t, title: "Welcome to " + COMPANY, pre: "Three quick wins to get set up.", rows: [
        logoRow(t, { align: "center" }),
        art(b, "welcome", "Welcome illustration on a yellow background"),
        sp(28),
        row(h1(t, "You are in. Let us make<br>your first week count.", 36) + gap(12) + para(t, "Your account is ready. These three small steps take about ten minutes and set you up for the best results.")),
        sp(20),
        row(T([day("Day 1", "Complete your profile", "Two minutes. It personalizes everything you see."), day("Day 2", "Explore your dashboard", "Your key numbers, all in one place."), day("Day 3", "Invite your team", "Work together from the very start.")].map((c) => `<tr><td style="padding-bottom:10px;">${c}</td></tr>`).join(""))),
        sp(10),
        row(button(t, "Open my account", { full: true })),
        sp(22),
        row(box(tx(t, "A real person is here.", { size: 16, w: 700, color: "#1a1400", lh: 22 }) + tx(t, `Just reply to this email with any question. It lands with our support team, not a robot.`, { size: 14, lh: 21 }), "#fff1b8", 16, "18px 20px")),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "onboarding-steps", name: "Onboarding Steps", category: "Welcome",
    description: "Indigo gradient onboarding with a vertical timeline and time estimates for each step.",
    subject: "Your 10-minute setup (4 steps)",
    preheader: "Follow this checklist and you will be live before your coffee cools.",
    bestFor: "SaaS and app onboarding, day-one activation emails.",
    tip: "Tell readers how long each step takes. Time estimates lift completion.",
    build: (b) => {
      const t = mk("#e9e6fb", "#ffffff", "#150f3a", "#5c5687", "#3b2bd9", "#ffffff", "#3b2bd9", "#ffffff", "#e3def8", "#f4f2fe", 18, { spacing: "-1.3px" });
      const step = (n: number, a: string, c: string, m: string, last: boolean) => `<tr><td width="46" valign="top" align="center" style="padding:0;"><table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td width="34" height="34" align="center" valign="middle" style="width:34px;height:34px;border-radius:50%;background:#3b2bd9;font-family:${SANS};font-size:14px;line-height:34px;font-weight:700;color:#fff;">${n}</td></tr></table>${last ? "" : `<div style="width:2px;height:48px;background:#d8d2f6;margin:0 auto;font-size:0;line-height:0;">&nbsp;</div>`}</td><td valign="top" style="padding:0 0 ${last ? 0 : 18}px 8px;">${tx(t, a, { size: 17, w: 700, color: "#150f3a", lh: 22 })}${tx(t, c, { size: 14, lh: 21 })}<div style="padding-top:6px;">${pill(m, "#ece9ff", "#3b2bd9")}</div></td></tr>`;
      return doc({ t, title: "Your 10-minute setup", pre: "Follow this checklist and go live today.", rows: [
        logoRow(t, { right: "Day 1 of 5" }),
        art(b, "onboarding-steps", "Onboarding steps illustration on indigo"),
        sp(28),
        row(eyebrow(t, "Getting started") + h1(t, "Live in four steps", 38) + gap(10) + para(t, "No technical skills needed. Each step is a single screen.")),
        sp(22),
        row(T(step(1, "Create your workspace", "Name it and choose your settings.", "2 min", false) + step(2, "Connect your tools", "Link email, calendar and payments.", "3 min", false) + step(3, "Import your contacts", "Upload a spreadsheet in one click.", "2 min", false) + step(4, "Send your first campaign", "Pick a template and press send.", "3 min", true))),
        sp(24),
        row(button(t, "Start step one", { full: true })),
        sp(14),
        row(tx(t, `Stuck? Reply to this email or visit the <a href="${SITE}" style="color:#3b2bd9;text-decoration:underline;">help center</a>.`, { size: 14, align: "center" })),
        sp(28),
        footer(t, {}),
      ].join("") });
    },
  },
  // ===== Transactional =====
  {
    id: "verify-email", name: "Verify Your Email", category: "Transactional",
    description: "Clean blue one-time-code email with six separate code boxes and a clear security note.",
    subject: "Your verification code is 482 915",
    preheader: "Enter this code to finish signing in. It expires in 10 minutes.",
    bestFor: "Sign-up confirmation, login codes and password resets.",
    tip: "Keep it short. Put the code above the fold and skip marketing blocks.",
    build: (b) => {
      const t = mk("#eef2ff", "#ffffff", "#0e1a4d", "#58648f", "#2a4be0", "#ffffff", "#2a4be0", "#ffffff", "#e1e7fb", "#f3f6ff", 12, { spacing: "-1.2px" });
      const digits = "482915".split("").map((d, i) => `<td align="center" style="padding:0 ${i === 2 ? "14px 0 0" : "3px"};"><div style="width:46px;height:58px;line-height:58px;border-radius:12px;background:#f3f6ff;border:2px solid #d8e0fb;font-family:${MONO};font-size:28px;font-weight:700;color:#0e1a4d;text-align:center;">${d}</div></td>`).join("");
      return doc({ t, title: "Verify your email", pre: "Your verification code is 482 915.", fonts: ["dm", "mono"], rows: [
        logoRow(t, { align: "center", pad: "30px 32px 18px" }),
        art(b, "verify-email", "Secure email verification illustration"),
        sp(28),
        row(h1(t, "Confirm it is you", 34, undefined, "center") + gap(10) + para(t, "Enter this code to finish signing in. It expires in 10 minutes.", 16, undefined, "center"), "0 40px"),
        sp(24),
        row(`<table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0"><tr>${digits}</tr></table>`),
        sp(24),
        row(button(t, "Verify my email", { full: true }), "0 40px"),
        sp(20),
        row(box(tx(t, "<strong style='color:#0e1a4d;'>Not you?</strong> Ignore this email and your account stays safe. We will never ask for this code by phone or chat.", { size: 13, lh: 20 }), "#f3f6ff", 12, "14px 18px"), "0 40px"),
        sp(28),
        footer(t, { note: "This is a transactional message related to your account." }),
      ].join("") });
    },
  },
  {
    id: "order-confirmation", name: "Order Confirmation", category: "Transactional",
    description: "Mint receipt with a clean items table, totals and delivery and billing cards.",
    subject: "Order #10428 confirmed. Thank you!",
    preheader: "Your receipt is inside. Tracking follows as soon as it ships.",
    bestFor: "Ecommerce receipts. Customers open these more than any other email.",
    tip: "Add a cross-sell row under the receipt. Transactional emails convert well.",
    build: (b) => {
      const t = mk("#e6f6ee", "#ffffff", "#0d2a1e", "#52695d", "#1b9d62", "#ffffff", "#1b9d62", "#ffffff", "#dcebe3", "#f1faf5", 16, { spacing: "-1.3px" });
      const item = (n: string, q: string, p: string) => `<tr><td style="padding:12px 0;border-bottom:1px solid #e3efe8;font-family:${SANS};font-size:15px;line-height:20px;color:#0d2a1e;"><strong>${n}</strong><br><span style="color:#52695d;font-size:13px;">${q}</span></td><td align="right" valign="top" style="padding:12px 0;border-bottom:1px solid #e3efe8;font-family:${SANS};font-size:15px;line-height:20px;font-weight:700;color:#0d2a1e;">${p}</td></tr>`;
      const info = (k: string, v: string) => box(tx(t, k, { size: 11, ls: "1.5px", up: true, w: 700, color: "#1b9d62" }) + tx(t, v, { size: 14, color: "#0d2a1e", w: 600, lh: 20 }), "#f1faf5", 14, "14px 16px");
      return doc({ t, title: "Order confirmed", pre: "Your receipt is inside.", rows: [
        logoRow(t, { right: "Order #10428" }),
        art(b, "order-confirmation", "Order confirmed illustration"),
        sp(26),
        row(eyebrow(t, "Thank you") + h1(t, "Your order is confirmed", 36) + gap(10) + para(t, "We are getting your items ready. You will get another email with tracking as soon as they ship.")),
        sp(20),
        row(T(item("Hydrating mist", "Qty 1", "$24.00") + item("Face balm + serum", "Qty 1", "$48.00") + item("Shipping", "Standard", "Free") + `<tr><td style="padding:16px 0 0;font-family:${SANS};font-size:16px;font-weight:700;color:#0d2a1e;">Total paid</td><td align="right" style="padding:16px 0 0;font-family:${SANS};font-size:24px;font-weight:700;color:#1b9d62;">$72.00</td></tr>`)),
        sp(20),
        row(grid([info("Delivery to", "123 Street Name, City"), info("Arrives", "3 to 5 business days")], 12)),
        sp(6),
        row(button(t, "Track my order", { full: true })),
        sp(14),
        row(tx(t, `Questions? Reply here or write to <a href="mailto:${EMAIL}" style="color:#1b9d62;">${EMAIL}</a>.`, { size: 13, align: "center" })),
        sp(28),
        footer(t, { note: "This is a transactional message about your recent purchase." }),
      ].join("") });
    },
  },
  {
    id: "shipping-update", name: "Shipping Update", category: "Transactional",
    description: "Sky blue shipping notice with a vertical tracker, delivery date and carrier card.",
    subject: "On its way: arriving Thursday, Nov 20",
    preheader: "Your package left our warehouse. Track it live.",
    bestFor: "Shipping notifications. Cuts 'where is my order' tickets.",
    tip: "Always show the delivery date first. It is the one thing customers want.",
    build: (b) => {
      const t = mk("#e8f4ff", "#ffffff", "#0b2447", "#587091", "#1f6bff", "#ffffff", "#1f6bff", "#ffffff", "#dbe9f8", "#f2f8ff", 16, { spacing: "-1.3px" });
      const st = (label: string, sub: string, on: boolean, now: boolean, last: boolean) => `<tr><td width="34" valign="top" align="center"><div style="width:${now ? 22 : 18}px;height:${now ? 22 : 18}px;border-radius:50%;background:${on ? "#1f6bff" : "#dbe9f8"};${now ? "box-shadow:0 0 0 5px #cfe0ff;" : ""}margin:2px auto 0;font-size:0;line-height:0;">&nbsp;</div>${last ? "" : `<div style="width:2px;height:34px;background:${on ? "#1f6bff" : "#dbe9f8"};margin:0 auto;font-size:0;line-height:0;">&nbsp;</div>`}</td><td valign="top" style="padding:0 0 ${last ? 0 : 12}px 8px;">${tx(t, label, { size: 15, w: 700, color: on ? "#0b2447" : "#8aa0bd", lh: 20 })}${tx(t, sub, { size: 13, lh: 18, color: on ? "#587091" : "#a6b6cc" })}</td></tr>`;
      return doc({ t, title: "Your order has shipped", pre: "Arriving Thursday, Nov 20.", rows: [
        logoRow(t, { align: "center" }),
        art(b, "shipping-update", "Delivery truck and parcel illustration"),
        sp(26),
        row(box(tx(t, "Estimated arrival", { size: 12, ls: "1.5px", up: true, w: 700, color: "#1f6bff", align: "center" }) + tx(t, "Thursday, Nov 20", { size: 32, w: 700, color: "#0b2447", align: "center", lh: 38, ls: "-1px" }), "#f2f8ff", 16, "20px", "1px solid #dbe9f8")),
        sp(22),
        row(h2(t, "Your package is on the move", 22) + gap(14) + T(st("Order placed", "Nov 14", true, false, false) + st("Packed and handed to courier", "Nov 15", true, false, false) + st("Out for delivery", "Nov 17", true, true, false) + st("Delivered", "Expected Nov 20", false, false, true))),
        sp(22),
        row(T(`<tr><td style="padding:16px 20px;background:#0b2447;border-radius:14px;"><table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td>${tx(t, "Express Courier", { size: 15, w: 700, color: "#fff" })}${tx(t, "TRK 4829 1034", { size: 13, color: "#a9bbd6", font: MONO })}</td><td align="right">${link("#6fa5ff", "Copy &rarr;")}</td></tr></table></td></tr>`)),
        sp(20),
        row(button(t, "Track package", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  // ===== Newsletter =====
  {
    id: "weekly-newsletter", name: "Weekly Newsletter", category: "Newsletter",
    description: "Orange-on-ink digest with an 'in this issue' list, a lead story, numbered shorts and a tool of the week.",
    subject: "Issue #42: the planning rhythm small teams swear by",
    preheader: "One big idea, three quick reads and a tool worth trying.",
    bestFor: "Creators, communities and brands with a regular send.",
    tip: "Keep a consistent order. Readers learn where to look and click more.",
    build: (b) => {
      const t = mk("#14110f", "#fffaf5", "#14110f", "#5d554d", "#ff5a1f", "#ffffff", "#ff5a1f", "#ffffff", "#ecdfd3", "#fff0e4", 14, { spacing: "-1.4px" });
      const short = (a: string, c: string, m: string) => `<tr><td width="40" valign="top" style="padding:12px 0;border-bottom:1px solid #ecdfd3;font-family:${SANS};font-size:22px;line-height:24px;font-weight:700;color:#ff5a1f;">&bull;</td><td valign="top" style="padding:12px 0;border-bottom:1px solid #ecdfd3;">${tx(t, a, { size: 16, w: 700, color: "#14110f", lh: 21 })}${tx(t, c, { size: 14, lh: 20 })}</td><td align="right" valign="top" style="padding:12px 0;border-bottom:1px solid #ecdfd3;font-family:${SANS};font-size:12px;color:#8b7f74;white-space:nowrap;">${m}</td></tr>`;
      return doc({ t, title: "This week at " + COMPANY, pre: "One big idea, three quick reads and a tool worth trying.", rows: [
        logoRow(t, { right: "Issue #42 &middot; Nov 17", bg: "#fffaf5" }),
        art(b, "weekly-newsletter", "Weekly newsletter masthead in orange"),
        sp(24),
        row(box(tx(t, "In this issue", { size: 12, ls: "2px", up: true, w: 700, color: "#ff5a1f" }) + gap(8) + tx(t, "1. The planning rhythm small teams swear by<br>2. Three quick reads<br>3. Tool of the week", { size: 14, color: "#14110f", lh: 24 }), "#fff0e4", 14, "18px 22px")),
        sp(24),
        row(pill("Lead story", "#14110f", "#fff") + gap(12) + h1(t, "How small teams plan big quarters", 32) + gap(10) + para(t, "A simple planning rhythm that keeps everyone aligned without adding a single meeting. Start with one page, one owner and one number.") + gap(12) + link("#ff5a1f", "Read the story &rarr;")),
        sp(22),
        row(h2(t, "Quick reads", 20) + gap(4) + T(short("The workspace setup that saves an hour", "Five small changes to your desk and inbox.", "4 min") + short("Reading your numbers in five minutes", "What to check every Monday.", "5 min") + short("Why we deleted half our dashboards", "Fewer charts, better decisions.", "3 min"))),
        sp(22),
        row(box(tx(t, "Tool of the week", { size: 12, ls: "2px", up: true, w: 700, color: "#ff9b6b" }) + gap(6) + tx(t, "A one-page planner that replaced our slides.", { size: 17, w: 700, color: "#fff", lh: 23 }) + gap(6) + link("#ff9b6b", "Try it free &rarr;"), "#14110f", 14, "20px 22px")),
        sp(22),
        row(button(t, "Read the full newsletter", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "editorial-magazine", name: "Editorial Magazine", category: "Newsletter",
    description: "Serif long-read with a masthead, byline, drop cap, pull quote and a read-time estimate.",
    subject: "The Long Read: how great teams actually get work done",
    preheader: "A year of interviews, one surprising pattern. 8 minute read.",
    bestFor: "Thought leadership, interviews and essays.",
    tip: "Lead with the best sentence of the piece, then link to the full article.",
    build: (b) => {
      const t = mk("#e6e1d6", "#f7f3ea", "#161616", "#4f4b44", "#b5200f", "#ffffff", "#161616", "#ffffff", "#dcd5c6", "#efe9db", 0, { head: SERIF, weight: 700, spacing: "-.5px" });
      return doc({ t, title: "The Long Read", pre: "A year of interviews, one surprising pattern.", fonts: ["playfair", "dm"], rows: [
        art(b, "editorial-magazine", "Magazine masthead with serif title"),
        sp(24),
        row(tx(t, "Culture &middot; 8 min read", { size: 12, ls: "3px", up: true, w: 700, color: "#b5200f", align: "center" }) + gap(8) + `<div class="h1" style="text-align:center;font-family:${SERIF};font-size:40px;line-height:46px;font-weight:700;color:#161616;">How great teams actually get work done</div>` + gap(10) + tx(t, "By <strong style='color:#161616;'>Alex Morgan</strong> &middot; Nov 17, 2026", { size: 14, align: "center" }), "0 28px"),
        sp(22),
        row(`<div style="height:1px;background:#161616;font-size:0;line-height:0;">&nbsp;</div>`),
        sp(22),
        row(`<div style="font-family:${SERIF};font-size:18px;line-height:30px;color:#2a2823;"><span style="font-family:${SERIF};font-size:64px;line-height:52px;float:left;padding:6px 10px 0 0;color:#b5200f;font-weight:700;">I</span>n a year of interviews with founders and operators, one idea kept coming back: the best teams do fewer things, communicate earlier and write everything down.</div>`),
        sp(16),
        row(`<div style="font-family:${SERIF};font-size:18px;line-height:30px;color:#2a2823;">The pattern held in companies of five and companies of five thousand. What surprised us was how ordinary the habits were.</div>`),
        sp(22),
        row(`<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td style="padding:6px 0 6px 20px;border-left:4px solid #b5200f;font-family:${SERIF};font-size:24px;line-height:32px;font-style:italic;color:#161616;">&ldquo;If it is not written down, it did not happen.&rdquo;</td></tr></table>`),
        sp(22),
        row(`<div style="font-family:${SERIF};font-size:18px;line-height:30px;color:#2a2823;">This month we break down three of those habits with short examples you can try before Friday.</div>`),
        sp(24),
        row(button(t, "Continue reading", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "product-updates", name: "Product Updates", category: "Newsletter",
    description: "Dark purple changelog with colored tags, version badge and a 'coming soon' block.",
    subject: "What's new in v2.4: 40% faster builds",
    preheader: "Faster builds, a new public API and 12 fixes.",
    bestFor: "SaaS release notes and monthly product roundups.",
    tip: "Tag every item (New, Improved, Fixed) so readers can scan in seconds.",
    build: (b) => {
      const t = mk("#0a0618", "#0f0a26", "#f3efff", "#a79fc9", "#6ef0c2", "#06241a", "#6ef0c2", "#06241a", "#241a4a", "#171040", 14, { weight: 700, spacing: "-1.3px" });
      const col: Record<string, string> = { NEW: "#6ef0c2", IMPROVED: "#8ab4ff", FIXED: "#ffb86b" };
      const upd = (tag: string, a: string, c: string) => `<tr><td width="96" valign="top" style="padding:0 0 18px;"><span style="display:inline-block;padding:4px 9px;border-radius:6px;background:#171040;border:1px solid ${col[tag]};font-family:${MONO};font-size:11px;line-height:14px;color:${col[tag]};">${tag}</span></td><td valign="top" style="padding:0 0 18px;">${tx(t, a, { size: 16, w: 700, color: "#fff", lh: 21 })}${tx(t, c, { size: 14, lh: 21 })}</td></tr>`;
      return doc({ t, title: "What's new in v2.4", pre: "Faster builds, a new public API and 12 fixes.", fonts: ["mono", "dm"], rows: [
        logoRow(t, { right: "changelog" }),
        art(b, "product-updates", "Product release v2.4 card on a purple background"),
        sp(26),
        row(eyebrow(t, "$ release v2.4.0") + h1(t, "What's new this month", 34)),
        sp(20),
        row(T(upd("NEW", "Faster builds", "Build times are down 40% across all projects.") + upd("NEW", "Public API v2", "Webhooks, pagination and clearer errors.") + upd("IMPROVED", "Dashboard search", "Find anything with a single keyboard shortcut.") + upd("FIXED", "12 bug fixes", "Including the export timeout many of you reported."))),
        sp(6),
        row(box(tx(t, "Coming soon", { size: 12, ls: "2px", up: true, w: 700, color: "#6ef0c2", font: MONO }) + gap(6) + tx(t, "Team workspaces, audit logs and a mobile app beta. Reply and tell us what to ship first.", { size: 14, color: "#d8d2f2", lh: 21 }), "#171040", 14, "18px 20px", "1px dashed #3a2d7a")),
        sp(22),
        row(button(t, "Read the full changelog", { full: true })),
        sp(30),
        footer(t, { bg: "#0f0a26" }),
      ].join("") });
    },
  },
  // ===== Events =====
  {
    id: "webinar-invite", name: "Webinar Invitation", category: "Events",
    description: "Blue-violet invite with a date tile, speaker cards, an agenda and a save-my-seat button.",
    subject: "Live Thursday: grow your pipeline in 60 minutes (free)",
    preheader: "A repeatable way to attract, nurture and convert. Seats are limited.",
    bestFor: "Free webinars, workshops and live demos.",
    tip: "Send three: invite, reminder the day before, and 'starting now' an hour before.",
    build: (b) => {
      const t = mk("#e6e8ff", "#ffffff", "#141a4a", "#5a6090", "#4a46f0", "#ffffff", "#4a46f0", "#ffffff", "#e0e3fb", "#f3f4ff", 18, { spacing: "-1.4px" });
      const spk = (ini: string, n: string, r: string, bg: string) => `<tr><td width="52" style="padding:8px 0;">${avatar(t, ini, bg)}</td><td style="padding:8px 0;">${tx(t, n, { size: 15, w: 700, color: "#141a4a", lh: 20 })}${tx(t, r, { size: 13, lh: 18 })}</td></tr>`;
      const ag = (m: string, a: string) => `<tr><td width="70" style="padding:10px 0;border-bottom:1px solid #e0e3fb;font-family:${MONO};font-size:13px;color:#4a46f0;">${m}</td><td style="padding:10px 0;border-bottom:1px solid #e0e3fb;font-family:${SANS};font-size:14px;line-height:20px;color:#141a4a;">${a}</td></tr>`;
      return doc({ t, title: "Live webinar: grow your pipeline", pre: "Thursday 2 PM. Free to attend.", fonts: ["dm", "mono"], rows: [
        logoRow(t, { right: "Free live webinar" }),
        art(b, "webinar-invite", "Webinar invitation with date and speakers"),
        sp(26),
        row(eyebrow(t, "You are invited") + h1(t, "Grow your pipeline in 60 minutes", 36) + gap(10) + para(t, "Join a live session and learn a repeatable way to attract, nurture and convert leads. Live Q&amp;A included.")),
        sp(20),
        row(grid([box(tx(t, "Date", { size: 11, ls: "1.5px", up: true, w: 700, color: "#4a46f0" }) + tx(t, "Thu, Nov 20", { size: 18, w: 700, color: "#141a4a", lh: 24 }), "#f3f4ff", 14, "14px 16px"), box(tx(t, "Time", { size: 11, ls: "1.5px", up: true, w: 700, color: "#4a46f0" }) + tx(t, "2:00 PM GMT", { size: 18, w: 700, color: "#141a4a", lh: 24 }), "#f3f4ff", 14, "14px 16px")], 12)),
        sp(4),
        row(h2(t, "Your hosts", 20) + gap(4) + T(spk("AM", "Alex Morgan", "Head of Growth, " + COMPANY, "#4a46f0") + spk("JL", "Jordan Lee", "Founder, Acme", "#8b5cf6"))),
        sp(16),
        row(h2(t, "Agenda", 20) + gap(4) + T(ag("0:00", "Why most pipelines leak") + ag("0:15", "The 3-step lead system") + ag("0:40", "Live teardown of your examples") + ag("0:50", "Q&amp;A"))),
        sp(24),
        row(button(t, "Save my seat", { full: true })),
        sp(12),
        row(tx(t, "Cannot make it? Register and we will send the recording.", { size: 13, align: "center" })),
        sp(28),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "conference-invite", name: "Conference Invite", category: "Events",
    description: "Black and orange summit invite with a stat trio, a day schedule and ticket tiers.",
    subject: "Summit 2026: 40 speakers, 2 days, early-bird ends Friday",
    preheader: "March 14, Berlin. Lock in the early-bird price before Friday.",
    bestFor: "Conferences, meetups and in-person events.",
    tip: "Put the date and city in the first line. Event decisions start there.",
    build: (b) => {
      const t = mk("#000000", "#0d0d0d", "#ffffff", "#b0b0b0", "#ff5a1f", "#ffffff", "#ff5a1f", "#ffffff", "#262626", "#171717", 8, { weight: 700, spacing: "-2px" });
      const slot = (time: string, a: string) => `<tr><td width="86" valign="top" style="padding:13px 0;border-bottom:1px solid #262626;font-family:${MONO};font-size:13px;line-height:20px;color:#ff5a1f;">${time}</td><td valign="top" style="padding:13px 0;border-bottom:1px solid #262626;font-family:${SANS};font-size:15px;line-height:20px;color:#fff;">${a}</td></tr>`;
      const stat = (n: string, l: string) => `<div style="font-family:${SANS};font-size:36px;line-height:38px;font-weight:700;letter-spacing:-1px;color:#ff5a1f;text-align:center;">${n}</div>${tx(t, l, { size: 12, align: "center", ls: "1px", up: true })}`;
      const tier = (n: string, p: string, c: string, hot: boolean) => box(tx(t, n, { size: 12, ls: "1.5px", up: true, w: 700, color: hot ? "#fff" : "#ff5a1f" }) + tx(t, p, { size: 28, w: 700, color: "#fff", lh: 34, ls: "-1px" }) + tx(t, c, { size: 12, color: hot ? "#ffe3d6" : "#b0b0b0", lh: 17 }), hot ? "#ff5a1f" : "#171717", 14, "16px", hot ? undefined : "1px solid #262626");
      return doc({ t, title: "Summit 2026: join us on stage", pre: "Early-bird tickets end Friday.", fonts: ["dm", "mono"], rows: [
        logoRow(t, { right: "March 14 &middot; Berlin" }),
        art(b, "conference-invite", "Summit 2026 conference poster in black and orange"),
        sp(24),
        row(grid([stat("40", "Speakers"), stat("1,200", "Attendees"), stat("2", "Days")], 8)),
        sp(4),
        row(h2(t, "Day one at a glance", 22, "#fff") + gap(4) + T(slot("09:00", "Doors open and coffee") + slot("10:00", "Keynote: the next decade of work") + slot("13:00", "Workshops (pick one)") + slot("17:30", "Networking evening"))),
        sp(22),
        row(grid([tier("Early bird", "$299", "Ends Friday", true), tier("Standard", "$449", "From Saturday", false), tier("Team of 5", "$1,199", "Save 20%", false)], 10)),
        sp(6),
        row(button(t, "Get my early-bird ticket", { full: true })),
        sp(28),
        footer(t, { bg: "#0d0d0d" }),
      ].join("") });
    },
  },
  // ===== Lead generation =====
  {
    id: "lead-magnet", name: "Free Guide Download", category: "Lead generation",
    description: "Peach delivery email with a chapter list, social proof and a personal P.S.",
    subject: "Your free playbook is ready (download inside)",
    preheader: "32 pages of tactics we use to turn strangers into customers.",
    bestFor: "Delivering ebooks, checklists and templates after a signup.",
    tip: "Link the download twice: once near the top and once in the P.S.",
    build: (b) => {
      const t = mk("#ffe8d6", "#fffaf6", "#2a1408", "#745f52", "#ff5a1f", "#ffffff", "#ff5a1f", "#ffffff", "#f5dcc9", "#fff0e4", 16, { spacing: "-1.4px" });
      const ch = (n: string, a: string, c: string) => `<tr><td width="54" valign="top" style="padding:12px 0;border-bottom:1px solid #f5dcc9;font-family:${MONO};font-size:13px;line-height:22px;color:#ff5a1f;font-weight:700;">${n}</td><td valign="top" style="padding:12px 0;border-bottom:1px solid #f5dcc9;">${tx(t, a, { size: 16, w: 700, color: "#2a1408", lh: 21 })}${tx(t, c, { size: 13, lh: 19 })}</td></tr>`;
      return doc({ t, title: "Your free guide is ready", pre: "32 pages of tactics, ready to download.", fonts: ["dm", "mono"], rows: [
        logoRow(t, { align: "center" }),
        art(b, "lead-magnet", "Free guide cover mockup on a peach background"),
        sp(26),
        row(eyebrow(t, "Free playbook") + h1(t, "Here is your copy of the lead generation playbook", 32) + gap(10) + para(t, "Thanks for asking. It is 32 pages of the exact tactics we use to turn strangers into customers.")),
        sp(16),
        row(button(t, "Download the free guide", { full: true })),
        sp(6),
        row(tx(t, "PDF &middot; 32 pages &middot; 4 MB", { size: 13, align: "center" })),
        sp(20),
        row(h2(t, "What is inside", 20) + gap(2) + T(ch("CH 1", "The 5-step lead funnel", "From first click to booked call.") + ch("CH 2", "Email sequences that work", "Subject lines and templates you can copy.") + ch("CH 3", "A weekly outreach plan", "Realistic, simple and easy to follow.") + ch("CH 4", "Metrics that matter", "Three numbers to check every Monday."))),
        sp(20),
        row(box(stars + gap(4) + tx(t, "&ldquo;Implemented chapter 2 on Monday. Three booked calls by Friday.&rdquo;", { size: 15, color: "#2a1408", lh: 23, w: 500 }) + gap(6) + tx(t, "Priya S. &middot; Marketing Lead", { size: 13 }), "#fff0e4", 14, "18px 20px")),
        sp(18),
        row(tx(t, `<strong style="color:#2a1408;">P.S.</strong> Want help applying it? Reply to this email and I will personally point you to the right chapter.`, { size: 14, lh: 22 })),
        sp(28),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "consultation", name: "Free Consultation", category: "Lead generation",
    description: "Navy and teal booking invitation with an agenda, time-slot buttons and a short FAQ.",
    subject: "Let's map your next 90 days (free 30-min call)",
    preheader: "No pitch. A clear plan you keep, whatever you decide.",
    bestFor: "Service businesses, coaches and agencies booking discovery calls.",
    tip: "Offer three specific time slots. Choices beat a vague 'let me know'.",
    build: (b) => {
      const t = mk("#0a1c2a", "#0f2a3d", "#ffffff", "#a9c2d3", "#2de2c0", "#06241d", "#2de2c0", "#06241d", "#1d4258", "#143a52", 14, { spacing: "-1.4px", weight: 700 });
      const slot = (d: string, tm: string) => `<td class="stack" width="33%" style="padding:0 5px 10px 0;"><a href="${SITE}" target="_blank" style="display:block;padding:14px 8px;border:1px solid #2de2c0;border-radius:12px;text-align:center;font-family:${SANS};font-size:13px;line-height:18px;color:#fff;">${d}<br><strong style="color:#2de2c0;font-size:15px;">${tm}</strong></a></td>`;
      const faq = (q: string, a: string) => `<tr><td style="padding:12px 0;border-bottom:1px solid #1d4258;">${tx(t, q, { size: 15, w: 700, color: "#fff", lh: 20 })}${tx(t, a, { size: 14, lh: 21 })}</td></tr>`;
      return doc({ t, title: "Let's map your next 90 days", pre: "No pitch. A clear plan you keep.", rows: [
        logoRow(t, { right: `<a href="${SITE}" style="color:#a9c2d3;">${DOMAIN}</a>` }),
        art(b, "consultation", "Free consultation card on a navy background"),
        sp(26),
        row(eyebrow(t, "Free 30-minute consultation") + h1(t, "Let's map your next 90 days", 36) + gap(10) + para(t, "We will review where you are, where you want to be and the fastest way to get there. No pressure, no pitch.")),
        sp(20),
        row(box(tx(t, "On the call we will", { size: 12, ls: "2px", up: true, w: 700, color: "#2de2c0" }) + gap(8) + tx(t, "&#10003; Audit what is working today<br>&#10003; Find your two biggest opportunities<br>&#10003; Leave you with a 3-step plan", { size: 15, color: "#fff", lh: 27 }), "#143a52", 14, "18px 22px")),
        sp(20),
        row(h2(t, "Pick a time that suits you", 20) + gap(10) + T(`<tr>${slot("Tue, Nov 18", "10:00 AM")}${slot("Wed, Nov 19", "2:30 PM")}${slot("Thu, Nov 20", "4:00 PM")}</tr>`)),
        sp(10),
        row(button(t, "See all available times", { full: true })),
        sp(18),
        row(T(faq("Is it really free?", "Yes. No card, no follow-up pressure.") + faq("Who is it for?", "Founders and teams with a revenue goal and little time."))),
        sp(26),
        footer(t, { bg: "#0f2a3d" }),
      ].join("") });
    },
  },
  {
    id: "cold-outreach", name: "Cold Outreach", category: "Lead generation",
    description: "Plain-text style, personal and polished: short, specific and ends with one easy question.",
    subject: "Quick idea for {{company}}",
    preheader: "Saw what you are building. 3x qualified leads in 90 days for a similar team.",
    bestFor: "One-to-one B2B outreach and follow-ups. Looks like a real person wrote it.",
    tip: "Under 90 words wins. Replace the merge tags with a real, specific observation.",
    build: () => {
      const t = mk("#ffffff", "#ffffff", "#1a1a1a", "#444444", "#E13A2D", "#ffffff", "#1a1a1a", "#ffffff", "#ececec", "#f7f7f7", 8);
      const p = (s: string) => tx(t, s, { size: 16, color: "#2b2b2b", lh: 25 });
      return doc({ t, title: "Quick idea for {{company}}", pre: "Saw what you are building. Quick idea.", rows: [
        sp(38),
        row(p("Hi {{first_name}},") + gap(14) + p("I came across {{company}} and liked how you are approaching {{topic}}. Teams at your stage often have the attention but struggle to turn it into booked meetings.") + gap(14) + p("We recently helped a similar company triple qualified leads in 90 days with a simple email and follow-up system. No new headcount.") + gap(14) + p("Worth a 15-minute chat next week to see if the same approach fits you?"), "0 40px"),
        sp(20),
        row(`<a href="${SITE}" target="_blank" style="font-family:${SANS};font-size:16px;line-height:22px;font-weight:700;color:#E13A2D;text-decoration:underline;">Pick a time that works &rarr;</a>`, "0 40px"),
        sp(28),
        row(T(`<tr><td width="48" valign="top">${avatar(t, "AM", "#1a1a1a")}</td><td valign="middle" style="padding-left:6px;">${tx(t, "<strong style='color:#1a1a1a;'>Alex Morgan</strong>", { size: 15, lh: 20 })}${tx(t, `Founder, ${COMPANY} &middot; <a href="mailto:${EMAIL}" style="color:#555;">${EMAIL}</a>`, { size: 13, lh: 18 })}</td></tr>`), "0 40px"),
        sp(34),
        row(`<div style="font-family:${SANS};font-size:12px;line-height:18px;color:#999;border-top:1px solid #eee;padding-top:16px;">If this is not relevant, reply &ldquo;no thanks&rdquo; and I will not email again. &middot; <a href="{{unsubscribe_url}}" style="color:#999;text-decoration:underline;">Unsubscribe</a><br>${COMPANY}, ${ADDRESS}</div>`, "0 40px 40px"),
      ].join("") });
    },
  },
  {
    id: "case-study", name: "Case Study", category: "Lead generation",
    description: "Forest green and lime story with client row, challenge, solution, result stats and a quote.",
    subject: "How Acme tripled qualified leads in 90 days",
    preheader: "The exact system, the numbers and what we would do again.",
    bestFor: "Proof emails for prospects at the decision stage.",
    tip: "Open with the result, not the backstory. Numbers first, story second.",
    build: (b) => {
      const t = mk("#062a20", "#0b3d2e", "#ffffff", "#b6d4c7", "#b8f35c", "#0b3d2e", "#b8f35c", "#0b3d2e", "#1c5a45", "#0f4a38", 14, { weight: 700, spacing: "-1.4px" });
      const blk = (lab: string, c: string, text: string) => box(tx(t, lab, { size: 11, ls: "2px", up: true, w: 700, color: c }) + gap(4) + tx(t, text, { size: 15, color: "#e6f2ec", lh: 23 }), "#0f4a38", 14, "16px 18px");
      const st = (n: string, l: string) => box(tx(t, n, { size: 32, w: 700, color: "#b8f35c", lh: 36, ls: "-1px", align: "center" }) + tx(t, l, { size: 12, align: "center", lh: 16 }), "#0f4a38", 14, "16px 8px", "1px solid #1c5a45");
      return doc({ t, title: "How Acme tripled qualified leads", pre: "A 90-day case study.", rows: [
        logoRow(t, { right: "Case study" }),
        art(b, "case-study", "Case study card showing 3x growth"),
        sp(24),
        row(T(`<tr><td width="48" valign="middle">${avatar(t, "A", "#b8f35c", "#0b3d2e")}</td><td valign="middle" style="padding-left:4px;">${tx(t, "<strong style='color:#fff;'>Acme</strong> &middot; B2B software", { size: 14, lh: 18 })}${tx(t, "Timeline: 90 days &middot; Team: 6", { size: 13, lh: 18 })}</td></tr>`)),
        sp(14),
        row(h1(t, "From traffic with no pipeline to 3x qualified leads", 32)),
        sp(18),
        row(T(`<tr><td style="padding-bottom:10px;">${blk("The challenge", "#ffb86b", "Acme had traffic but few sales conversations. Follow-up was slow and manual.")}</td></tr><tr><td>${blk("What we did", "#b8f35c", "A lead magnet, a four-email nurture sequence and automatic routing to sales.")}</td></tr>`)),
        sp(16),
        row(grid([st("3x", "Qualified leads"), st("41%", "Open rate"), st("-60%", "Response time")], 10)),
        sp(6),
        row(box(`<div style="font-family:${SANS};font-size:40px;line-height:30px;color:#b8f35c;font-weight:700;">&ldquo;</div>` + tx(t, "We finally have a predictable pipeline. The team spends time on conversations, not spreadsheets.", { size: 16, color: "#fff", lh: 25 }) + gap(10) + tx(t, "<strong style='color:#fff;'>Jordan Lee</strong> &middot; Head of Growth, Acme", { size: 13 }), "#0f4a38", 14, "18px 22px")),
        sp(22),
        row(button(t, "Get results like these", { full: true })),
        sp(28),
        footer(t, { bg: "#0b3d2e" }),
      ].join("") });
    },
  },
  // ===== Customer =====
  {
    id: "testimonials", name: "Customer Testimonials", category: "Customer",
    description: "Pink social-proof email with three review cards, initials avatars and a trusted-by strip.",
    subject: "Rated 4.9/5 by 2,000+ customers. Here is why.",
    preheader: "Real words from real customers, no edits.",
    bestFor: "Mid-funnel nurture and re-engagement. Social proof closes the gap.",
    tip: "Use specific results in the quote, not just praise. 'Saved 6 hours' beats 'great'.",
    build: (b) => {
      const t = mk("#ffe2ef", "#fffafc", "#2a0a1b", "#7a5368", "#ff3d9a", "#ffffff", "#ff3d9a", "#ffffff", "#f8d4e4", "#fff0f7", 18, { spacing: "-1.4px" });
      const rev = (q: string, ini: string, who: string, role: string, bg: string) => `<tr><td style="padding:0 0 12px;">${box(stars + gap(6) + tx(t, q, { size: 15, color: "#2a0a1b", lh: 23 }) + gap(12) + T(`<tr><td width="48">${avatar(t, ini, bg)}</td><td valign="middle">${tx(t, `<strong style="color:#2a0a1b;">${who}</strong>`, { size: 14, lh: 18 })}${tx(t, role, { size: 12, lh: 16 })}</td></tr>`), "#ffffff", 18, "20px 22px", "1px solid #f8d4e4")}</td></tr>`;
      return doc({ t, title: "What customers are saying", pre: "Rated 4.9 out of 5 by 2,000+ customers.", rows: [
        logoRow(t, { align: "center" }),
        art(b, "testimonials", "Customer testimonials with five star rating"),
        sp(26),
        row(eyebrow(t, "Loved by 2,000+ customers") + h1(t, "Don't take our word for it", 36)),
        sp(18),
        row(T(rev("&ldquo;Setup took ten minutes and we saw results the same week.&rdquo;", "MR", "Maya R.", "Founder, Bloom Studio", "#ff3d9a") + rev("&ldquo;Support is fast and genuinely helpful. We saved six hours a week.&rdquo;", "CT", "Chris T.", "Operations, Northwind", "#7c4dff") + rev("&ldquo;The best investment we made for our team this year.&rdquo;", "PS", "Priya S.", "Marketing Lead, Lumen", "#ff8a3d"))),
        sp(4),
        row(T(`<tr>${["Bloom", "Northwind", "Lumen", "Acme"].map((n) => `<td align="center" style="padding:14px 0;border-top:1px solid #f8d4e4;font-family:${SANS};font-size:13px;line-height:16px;letter-spacing:1px;text-transform:uppercase;font-weight:700;color:#b9a0ae;">${n}</td>`).join("")}</tr>`)),
        sp(14),
        row(button(t, "Join them today", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "feedback-survey", name: "Feedback Survey", category: "Customer",
    description: "Warm cream one-click 1 to 5 rating with colored circles that answers straight from the inbox.",
    subject: "30 seconds? Tell us how we did",
    preheader: "One click. It takes five seconds and shapes what we build next.",
    bestFor: "NPS and CSAT right after a purchase, support chat or onboarding.",
    tip: "Link each number to a unique URL so the click records the score.",
    build: (b) => {
      const t = mk("#fff1c9", "#fffdf5", "#1b1400", "#6f6540", "#1b1400", "#ffffff", "#1b1400", "#ffffff", "#f0e3b0", "#fff6d8", 14, { spacing: "-1.4px" });
      const cols = ["#ff6b5b", "#ff9f43", "#ffd84d", "#9ad65a", "#2fbf71"];
      const num = (n: number) => `<td align="center" style="padding:0 4px;"><a href="${SITE}" target="_blank" style="display:block;width:50px;line-height:50px;border-radius:50%;background:${cols[n - 1]};font-family:${SANS};font-size:19px;font-weight:700;color:#1b1400;text-align:center;">${n}</a></td>`;
      return doc({ t, title: "How did we do?", pre: "One click. It takes five seconds.", rows: [
        logoRow(t, { align: "center", pad: "26px 32px 14px" }),
        art(b, "feedback-survey", "Feedback survey rating illustration"),
        sp(26),
        row(h1(t, "How did we do?", 36, undefined, "center") + gap(10) + para(t, "On a scale of 1 to 5, how likely are you to recommend us to a friend or colleague?", 16, undefined, "center"), "0 36px"),
        sp(24),
        row(`<table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0"><tr>${[1, 2, 3, 4, 5].map(num).join("")}</tr></table>`),
        sp(10),
        row(T(`<tr><td style="font-family:${SANS};font-size:12px;color:#8a7f55;padding:0 30px;">Not likely</td><td align="right" style="font-family:${SANS};font-size:12px;color:#8a7f55;padding:0 30px;">Very likely</td></tr>`)),
        sp(26),
        row(box(tx(t, "Want to say more?", { size: 15, w: 700, color: "#1b1400", lh: 20 }) + tx(t, "Reply to this email. Every message is read by a real person on our team.", { size: 14, lh: 21 }), "#fff6d8", 14, "16px 20px")),
        sp(30),
        footer(t, { note: "You received this survey because you recently used our service." }),
      ].join("") });
    },
  },
  {
    id: "win-back", name: "We Miss You", category: "Customer",
    description: "Coral re-engagement with a what's-new list, a comeback coupon and a visible deadline.",
    subject: "We saved your spot (and 15% off)",
    preheader: "A lot has changed. Come back and see, with a little thank-you inside.",
    bestFor: "Subscribers or customers inactive for 60 to 120 days.",
    tip: "Add a real deadline. A 7-day window roughly doubles redemptions.",
    build: (b) => {
      const t = mk("#ffe0d6", "#fffaf8", "#2b0f0a", "#7a574f", "#ff6b5b", "#ffffff", "#2b0f0a", "#ffffff", "#f7d8cf", "#fff0eb", 16, { spacing: "-1.5px" });
      const nw = (a: string, c: string) => box(tx(t, a, { size: 15, w: 700, color: "#2b0f0a", lh: 20 }) + tx(t, c, { size: 13, lh: 19 }), "#fff0eb", 14, "14px 16px");
      return doc({ t, title: "We miss you", pre: "Come back and enjoy 15% off.", rows: [
        logoRow(t, { align: "center" }),
        art(b, "win-back", "We miss you message on a coral gradient"),
        sp(26),
        row(h1(t, "It has been a while.<br>A lot is new.", 36) + gap(10) + para(t, "Here is what you missed, plus a little thank-you for coming back.")),
        sp(18),
        row(grid([nw("Faster delivery", "Most orders in 2 days."), nw("New arrivals", "120 new products."), nw("Easier returns", "Free, 45 days.")], 10)),
        sp(6),
        row(codeBox(t, "COMEBACK15", "15% off your next order", "#ff6b5b")),
        sp(10),
        row(tx(t, "Valid for 7 days &middot; ends Nov 24", { size: 13, align: "center", color: "#d63f2e", w: 700 })),
        sp(18),
        row(button(t, "Come back and save", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "abandoned-cart", name: "Abandoned Cart", category: "Customer",
    description: "Mint cart reminder with product rows, stock urgency and guarantee badges.",
    subject: "Still thinking it over? Your cart is saved",
    preheader: "Two items are waiting, and one is almost sold out.",
    bestFor: "Cart recovery. Send at 1 hour, 24 hours and 3 days.",
    tip: "Show the actual products with photos. It recovers up to 3x more than text.",
    build: (b) => {
      const t = mk("#e3fff7", "#ffffff", "#062b24", "#537169", "#0e9f84", "#ffffff", "#0e9f84", "#ffffff", "#d3f1e8", "#f0fffb", 16, { spacing: "-1.4px" });
      const line = (img: number, n: string, v: string, p: string, tag?: string) => `<tr><td width="92" style="padding:0 0 14px;"><img src="${px(img, 180, 180)}" width="80" height="80" alt="${n}" style="width:80px;height:80px;border-radius:14px;"></td><td style="padding:0 0 14px 4px;">${tx(t, n, { size: 15, w: 700, color: "#062b24", lh: 20 })}${tx(t, v, { size: 13, lh: 18 })}${tag ? `<div style="padding-top:4px;">${pill(tag, "#ffe8e3", "#d63f2e")}</div>` : ""}</td><td align="right" valign="top" style="padding:0 0 14px;font-family:${SANS};font-size:15px;font-weight:700;color:#062b24;">${p}</td></tr>`;
      const g = (a: string) => `<td align="center" style="padding:14px 4px;font-family:${SANS};font-size:12px;line-height:17px;color:#537169;">&#10003; ${a}</td>`;
      return doc({ t, title: "You left something behind", pre: "Two items are waiting.", rows: [
        logoRow(t, { align: "center" }),
        art(b, "abandoned-cart", "Shopping cart illustration on mint"),
        sp(26),
        row(eyebrow(t, "Still thinking it over?") + h1(t, "Your cart is saved", 36) + gap(10) + para(t, "Good picks. Popular items sell out fast, so we are holding these for you for a little while.")),
        sp(18),
        row(T(line(34939732, "Hydrating mist", "Qty 1", "$24.00", "Only 3 left") + line(34939704, "Cleansing oil", "Qty 1", "$32.00") + `<tr><td colspan="2" style="padding:10px 0 0;font-family:${SANS};font-size:15px;color:#537169;border-top:1px solid #d3f1e8;">Subtotal</td><td align="right" style="padding:10px 0 0;font-family:${SANS};font-size:20px;font-weight:700;color:#062b24;border-top:1px solid #d3f1e8;">$56.00</td></tr>`)),
        sp(20),
        row(button(t, "Return to my cart", { full: true })),
        sp(8),
        row(T(`<tr>${g("Free shipping over $50")}${g("30-day returns")}${g("Secure checkout")}</tr>`)),
        sp(24),
        footer(t, {}),
      ].join("") });
    },
  },
];

export const CATEGORIES = ["All", ...Array.from(new Set(TEMPLATES.map((t) => t.category)))];
export const TEMPLATE_COUNT = TEMPLATES.length;
// Re-export brand placeholders used on the page copy
export { COMPANY, DOMAIN, EMAIL };
