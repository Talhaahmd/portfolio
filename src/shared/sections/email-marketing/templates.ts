import {
  ADDRESS, COMPANY, DOMAIN, EMAIL, MONO, SANS, SERIF, SITE,
  articles, button, divider, doc, eyebrow, features, footer, h1, h2, heroImg, infoRows, logoRow, para, productGrid, px, quote, row, sp, statsRow, steps,
  type Theme,
} from "./emailKit";

export type EmailTemplate = { id: string; name: string; category: string; description: string; build: () => string };

// ---------- themes ----------
const DARK_RED: Theme = { bg: "#000000", card: "#000000", text: "#ffffff", muted: "#c9c9c9", accent: "#E13A2D", accentText: "#ffffff", btn: "#E13A2D", btnText: "#ffffff", border: "#2a2a2a", soft: "#141414", radius: 14, head: SANS, body: SANS, weight: 500, spacing: "-2px" };
const LIGHT: Theme = { bg: "#f2f2f0", card: "#ffffff", text: "#111111", muted: "#5b5b5b", accent: "#E13A2D", accentText: "#ffffff", btn: "#111111", btnText: "#ffffff", border: "#e7e7e4", soft: "#f6f6f3", radius: 14, head: SANS, body: SANS };
const SALE_RED: Theme = { bg: "#B5200F", card: "#E13A2D", text: "#ffffff", muted: "#ffe4de", accent: "#FFD84D", accentText: "#111111", btn: "#111111", btnText: "#ffffff", border: "#f06a5c", soft: "#c92f21", radius: 999, head: SANS, body: SANS, weight: 700, spacing: "-2px" };
const BLACK_GOLD: Theme = { bg: "#0b0b0b", card: "#0b0b0b", text: "#ffffff", muted: "#bdbdbd", accent: "#F5C542", accentText: "#111111", btn: "#F5C542", btnText: "#111111", border: "#262626", soft: "#161616", radius: 6, head: SANS, body: SANS, weight: 700, spacing: "-1.5px" };
const SOFT_GREEN: Theme = { bg: "#e9efe9", card: "#ffffff", text: "#16251c", muted: "#53635a", accent: "#2F7A55", accentText: "#ffffff", btn: "#2F7A55", btnText: "#ffffff", border: "#dfe7e1", soft: "#f1f6f2", radius: 18, head: SANS, body: SANS };
const WARM: Theme = { bg: "#f4ece4", card: "#fffaf5", text: "#2b1a12", muted: "#6d5a4e", accent: "#D9531E", accentText: "#ffffff", btn: "#D9531E", btnText: "#ffffff", border: "#eadccf", soft: "#f8eee4", radius: 16, head: SANS, body: SANS };
const EDITORIAL: Theme = { bg: "#efede8", card: "#ffffff", text: "#161616", muted: "#555555", accent: "#B5200F", accentText: "#ffffff", btn: "#161616", btnText: "#ffffff", border: "#e4e1da", soft: "#f6f4ef", radius: 0, head: SERIF, body: SANS, weight: 700, spacing: "-.5px" };
const NAVY: Theme = { bg: "#0b1220", card: "#0f1a2e", text: "#ffffff", muted: "#b8c3d6", accent: "#4F8CFF", accentText: "#ffffff", btn: "#4F8CFF", btnText: "#ffffff", border: "#1f2c45", soft: "#16233b", radius: 14, head: SANS, body: SANS, weight: 700, spacing: "-1.2px" };
const TERMINAL: Theme = { bg: "#0a0f0d", card: "#0e1512", text: "#e8fff4", muted: "#9bb8aa", accent: "#3DDC97", accentText: "#06241a", btn: "#3DDC97", btnText: "#06241a", border: "#1c2b24", soft: "#13201a", radius: 10, head: MONO, body: SANS, weight: 700, spacing: "-.5px" };
const PURPLE: Theme = { bg: "#ece8f7", card: "#ffffff", text: "#1b1233", muted: "#5d5578", accent: "#6C4CE0", accentText: "#ffffff", btn: "#6C4CE0", btnText: "#ffffff", border: "#e5e0f4", soft: "#f4f1fc", radius: 18, head: SANS, body: SANS };
const MINIMAL: Theme = { bg: "#ffffff", card: "#ffffff", text: "#1a1a1a", muted: "#555555", accent: "#E13A2D", accentText: "#ffffff", btn: "#1a1a1a", btnText: "#ffffff", border: "#ececec", soft: "#f7f7f7", radius: 8, head: SANS, body: SANS };
const FESTIVE: Theme = { bg: "#1a0505", card: "#8E1111", text: "#ffffff", muted: "#ffd9d2", accent: "#F5C542", accentText: "#3b0a0a", btn: "#F5C542", btnText: "#3b0a0a", border: "#b23030", soft: "#a21b1b", radius: 999, head: SERIF, body: SANS, weight: 700, spacing: "-1px" };

const pre = (s: string) => s;
const code = (t: Theme, c: string, label: string) =>
  `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:20px;border:2px dashed ${t.accent};border-radius:${Math.min(t.radius, 16)}px;">
  <div style="font-family:${t.body};font-size:12px;line-height:16px;letter-spacing:2px;text-transform:uppercase;color:${t.muted};">${label}</div>
  <div style="font-family:${MONO};font-size:30px;line-height:36px;font-weight:700;letter-spacing:4px;color:${t.text};padding-top:6px;">${c}</div></td></tr></table>`;

// ---------- 24 templates ----------
export const TEMPLATES: EmailTemplate[] = [
  // ===== Promotions =====
  {
    id: "bold-promo", name: "Bold Black Promo", category: "Promotions",
    description: "High-contrast dark layout with a big headline, results strip and red call to action.",
    build: () => {
      const t = DARK_RED;
      return doc({ t, title: "Grow faster with smarter marketing", pre: pre("Results-driven marketing for ambitious brands."), rows: [
        logoRow(t, { right: "<a href='" + SITE + "' style='color:#c9c9c9;'>" + DOMAIN + "</a>" }),
        heroImg(px(27459666, 1000, 700), "Black and white curved building architecture"),
        sp(26),
        row(eyebrow(t, "Marketing that performs") + h1(t, "Grow faster with smarter marketing", 46) + `<div style="height:14px;line-height:14px;">&nbsp;</div>` + para(t, "We help ambitious brands attract the right customers, increase visibility and turn attention into revenue.")),
        sp(26),
        row(statsRow(t, [["75%", "More engagement"], ["80%", "Brand awareness"], ["3x", "Qualified leads"]])),
        sp(26),
        row(button(t, "Book a free strategy call", { full: true })),
        sp(8),
        footer(t, { bg: "#000000" }),
      ].join("") });
    },
  },
  {
    id: "flash-sale", name: "Flash Sale", category: "Promotions",
    description: "Loud red sale announcement with a 24-hour countdown feel and a single clear button.",
    build: () => {
      const t = SALE_RED;
      return doc({ t, title: "Flash sale: up to 50% off", pre: pre("24 hours only. Prices drop at midnight."), rows: [
        logoRow(t, { align: "center", color: "#ffffff" }),
        heroImg(px(5868738, 1000, 760), "Woman holding red SALE shopping bags"),
        sp(24),
        row(eyebrow(t, "24 hours only", "#FFD84D") + h1(t, "Flash sale. Up to <span style='color:#FFD84D;'>50% off</span>", 48, "#ffffff", "center"), "0 28px"),
        sp(12),
        row(para(t, "Our biggest discounts of the season are live. When the clock runs out, so do the deals.", 16, "#ffe4de", "center"), "0 36px"),
        sp(22),
        row(`<table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0"><tr>${["12", "34", "56"].map((n, i) => `<td align="center" style="padding:0 6px;"><div style="background:#111;border-radius:14px;padding:14px 18px;font-family:${MONO};font-size:28px;line-height:32px;font-weight:700;color:#fff;">${n}</div><div style="font-family:${SANS};font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#ffe4de;padding-top:6px;">${["Hours", "Mins", "Secs"][i]}</div></td>`).join("")}</tr></table>`),
        sp(24),
        row(button(t, "Shop the sale", { align: "center" }), "0 28px"),
        sp(30),
        footer(t, { color: "#ffe4de", bg: "#B5200F" }),
      ].join("") });
    },
  },
  {
    id: "black-friday", name: "Black Friday", category: "Promotions",
    description: "Black and gold promo with a coupon code box, ideal for seasonal sales.",
    build: () => {
      const t = BLACK_GOLD;
      return doc({ t, title: "Black Friday starts now", pre: pre("Extra 30% off with code BLACK30."), rows: [
        logoRow(t, { align: "center" }),
        heroImg(px(5868275, 1000, 720), "Woman holding Black Friday and sale bags"),
        sp(26),
        row(eyebrow(t, "Doors are open") + h1(t, "Black Friday<br>starts now.", 50, "#ffffff", "center"), "0 32px"),
        sp(14),
        row(para(t, "Take an extra 30% off everything. Use the code at checkout before midnight Monday.", 16, "#bdbdbd", "center")),
        sp(24),
        row(code(t, "BLACK30", "Your code")),
        sp(24),
        row(button(t, "Start shopping", { full: true })),
        sp(8),
        footer(t, {}),
      ].join("") });
    },
  },
  // ===== Product =====
  {
    id: "product-launch", name: "Product Launch", category: "Product",
    description: "Clean white launch announcement with a hero product photo and three key benefits.",
    build: () => {
      const t = LIGHT;
      return doc({ t, title: "Introducing our newest product", pre: pre("Meet the new collection, available today."), rows: [
        logoRow(t, { align: "center" }),
        heroImg(px(34939703, 1000, 760), "Serum bottle and face balm on a dark table"),
        sp(30),
        row(eyebrow(t, "New") + h1(t, "Introducing the<br>essentials collection", 40) + `<div style="height:12px;line-height:12px;">&nbsp;</div>` + para(t, "Thoughtfully made, simple to use and built to last. See why customers are switching.")),
        sp(24),
        row(features(t, [["Made with care", "Quality ingredients and materials."], ["Works fast", "Visible results in two weeks."], ["Easy returns", "30 days, no questions asked."], ["Free shipping", "On every order over $50."]])),
        row(button(t, "Shop the collection", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "new-arrivals", name: "New Arrivals Grid", category: "Product",
    description: "Four-product grid with prices and shop links. Stacks neatly on phones.",
    build: () => {
      const t = LIGHT;
      return doc({ t, title: "New arrivals", pre: pre("Fresh this week: four pieces you will love."), rows: [
        logoRow(t, { right: "<a href='" + SITE + "' style='color:#5b5b5b;'>Shop</a>" }),
        row(eyebrow(t, "Just landed") + h1(t, "New arrivals", 40), "8px 32px 22px"),
        row(productGrid(t, [
          { img: px(34939732, 520, 520), name: "Hydrating mist", price: "$24.00" },
          { img: px(34939742, 520, 520), name: "Face balm + serum", price: "$48.00" },
          { img: px(39281912, 520, 520), name: "Serum trio", price: "$62.00" },
          { img: px(31251033, 520, 520), name: "Daily drops", price: "$29.00" },
        ]), "0 24px"),
        sp(6),
        row(button(t, "View all products", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  // ===== Seasonal =====
  {
    id: "holiday-greeting", name: "Holiday Greeting", category: "Seasonal",
    description: "Warm festive greeting with a gift photo, a thank-you note and a seasonal discount code.",
    build: () => {
      const t = FESTIVE;
      return doc({ t, title: "Happy holidays from " + COMPANY, pre: pre("A thank-you and a small gift inside."), fonts: ["playfair", "dm"], rows: [
        logoRow(t, { align: "center", color: "#ffffff" }),
        heroImg(px(6102166, 1000, 700), "Wrapped Christmas gifts with a swirling ribbon"),
        sp(28),
        row(h1(t, "Happy holidays", 46, "#F5C542", "center"), "0 32px"),
        sp(12),
        row(para(t, "Thank you for being part of our year. We wish you and your team a warm, restful season, and we have a small gift to say thanks.", 16, "#ffd9d2", "center")),
        sp(22),
        row(code({ ...t, text: "#ffffff" }, "THANKS15", "15% off your next order")),
        sp(24),
        row(button(t, "Redeem my gift", { align: "center" })),
        sp(30),
        footer(t, { color: "#ffd9d2", bg: "#6b0c0c" }),
      ].join("") });
    },
  },
  // ===== Welcome =====
  {
    id: "welcome", name: "Welcome Email", category: "Welcome",
    description: "Friendly welcome with a warm photo, a quick-start list and one clear next step.",
    build: () => {
      const t = SOFT_GREEN;
      return doc({ t, title: "Welcome to " + COMPANY, pre: pre("Three quick steps to get started."), rows: [
        logoRow(t, { align: "center" }),
        heroImg(px(7552568, 1000, 640), "Smiling woman using a laptop"),
        sp(28),
        row(eyebrow(t, "Welcome aboard") + h1(t, "Great to have you with us", 38) + `<div style="height:12px;line-height:12px;">&nbsp;</div>` + para(t, "Your account is ready. Here is how to get the most out of it in your first week.")),
        sp(22),
        row(steps(t, [["Complete your profile", "It takes two minutes and personalizes everything."], ["Explore the dashboard", "See your key numbers in one place."], ["Invite your team", "Work together from day one."]])),
        row(button(t, "Go to my account", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "onboarding-steps", name: "Onboarding Steps", category: "Welcome",
    description: "Four-step onboarding sequence on a soft purple palette, with a help link at the end.",
    build: () => {
      const t = PURPLE;
      return doc({ t, title: "Get set up in four steps", pre: pre("Follow these steps to launch in under 10 minutes."), rows: [
        logoRow(t, { right: "Day 1 of 5" }),
        heroImg(px(10998829, 1000, 600), "Smiling woman at a desk with a laptop", 0),
        sp(26),
        row(eyebrow(t, "Getting started") + h1(t, "Set up in four simple steps", 36)),
        sp(18),
        row(steps(t, [["Create your workspace", "Name it and choose your settings."], ["Connect your tools", "Link email, calendar and payments."], ["Import your contacts", "Upload a spreadsheet in one click."], ["Send your first campaign", "Use a template and hit send."]])),
        row(button(t, "Start step one", { full: true })),
        sp(14),
        row(para(t, "Stuck? Reply to this email or visit our <a href='" + SITE + "' style='color:#6C4CE0;text-decoration:underline;'>help center</a>.", 14, undefined, "center")),
        sp(28),
        footer(t, {}),
      ].join("") });
    },
  },
  // ===== Transactional =====
  {
    id: "verify-email", name: "Verify Your Email", category: "Transactional",
    description: "Minimal one-time-code email with a large monospace code and security note.",
    build: () => {
      const t = MINIMAL;
      return doc({ t, title: "Verify your email", pre: pre("Your verification code is 482 915."), fonts: ["dm", "mono"], rows: [
        logoRow(t, { align: "center", pad: "40px 32px 28px" }),
        row(h1(t, "Verify your email", 34, undefined, "center") + `<div style="height:12px;line-height:12px;">&nbsp;</div>` + para(t, "Enter this code to finish signing in. It expires in 10 minutes.", 16, undefined, "center"), "0 40px"),
        sp(26),
        row(code(t, "482 915", "Verification code"), "0 40px"),
        sp(24),
        row(button(t, "Verify my email", { full: true }), "0 40px"),
        sp(22),
        row(para(t, "If you did not request this, you can safely ignore this email. Someone may have typed your address by mistake.", 13, undefined, "center"), "0 48px"),
        sp(30),
        footer(t, { note: "This is a transactional message related to your account." }),
      ].join("") });
    },
  },
  {
    id: "order-confirmation", name: "Order Confirmation", category: "Transactional",
    description: "Receipt-style confirmation with order number, items, totals and a track-order button.",
    build: () => {
      const t = LIGHT;
      const item = (n: string, q: string, p: string) => `<tr><td style="padding:12px 0;border-bottom:1px solid ${t.border};font-family:${SANS};font-size:15px;line-height:20px;color:${t.text};"><strong>${n}</strong><br><span style="color:${t.muted};font-size:13px;">Qty ${q}</span></td><td align="right" valign="top" style="padding:12px 0;border-bottom:1px solid ${t.border};font-family:${SANS};font-size:15px;line-height:20px;font-weight:700;color:${t.text};">${p}</td></tr>`;
      return doc({ t, title: "Order confirmed", pre: pre("Thanks for your order #10428."), rows: [
        logoRow(t, { right: "Order #10428" }),
        heroImg(px(6170455, 1000, 520), "Cardboard package beside a door"),
        sp(26),
        row(eyebrow(t, "Thank you") + h1(t, "Your order is confirmed", 36) + `<div style="height:12px;line-height:12px;">&nbsp;</div>` + para(t, "We are getting your items ready. You will get another email with tracking as soon as they ship.")),
        sp(22),
        row(`<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${item("Hydrating mist", "1", "$24.00")}${item("Face balm + serum", "1", "$48.00")}${item("Shipping", "", "Free")}<tr><td style="padding:16px 0 0;font-family:${SANS};font-size:16px;font-weight:700;color:${t.text};">Total</td><td align="right" style="padding:16px 0 0;font-family:${SANS};font-size:20px;font-weight:700;color:${t.text};">$72.00</td></tr></table>`),
        sp(24),
        row(infoRows(t, [["Ship to", "123 Street Name, City"], ["Delivery", "3 to 5 business days"]])),
        sp(24),
        row(button(t, "Track my order", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "shipping-update", name: "Shipping Update", category: "Transactional",
    description: "Progress-bar shipping notification with estimated delivery date and tracking link.",
    build: () => {
      const t = WARM;
      const bar = `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>${[1, 1, 1, 0].map((on) => `<td style="padding:0 3px;"><div style="height:8px;border-radius:4px;background:${on ? t.accent : t.border};font-size:0;line-height:0;">&nbsp;</div></td>`).join("")}</tr><tr>${["Ordered", "Packed", "Shipped", "Delivered"].map((l) => `<td align="center" style="padding-top:8px;font-family:${SANS};font-size:12px;line-height:16px;color:${t.muted};">${l}</td>`).join("")}</tr></table>`;
      return doc({ t, title: "Your order has shipped", pre: pre("Arriving Thursday, Nov 20."), rows: [
        logoRow(t, { align: "center" }),
        heroImg(px(7363199, 1000, 560), "Cardboard packages at a doorway"),
        sp(26),
        row(eyebrow(t, "On its way") + h1(t, "Your order has shipped", 38) + `<div style="height:12px;line-height:12px;">&nbsp;</div>` + para(t, "Good news: your package left our warehouse and is on the way to you.")),
        sp(22),
        row(bar),
        sp(22),
        row(infoRows(t, [["Carrier", "Express Courier"], ["Tracking no.", "TRK 4829 1034"], ["Arrives", "Thu, Nov 20"]])),
        sp(24),
        row(button(t, "Track package", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  // ===== Newsletter =====
  {
    id: "weekly-newsletter", name: "Weekly Newsletter", category: "Newsletter",
    description: "Three-article digest with thumbnails, tags and read-more links. Stacks on mobile.",
    build: () => {
      const t = LIGHT;
      return doc({ t, title: "This week at " + COMPANY, pre: pre("Three stories worth your time."), rows: [
        logoRow(t, { right: "Issue #42" }),
        row(eyebrow(t, "The weekly digest") + h1(t, "This week in<br>business and tech", 38), "6px 32px 22px"),
        row(articles(t, [
          { img: px(3183186, 340, 260), tag: "Strategy", title: "How small teams plan big quarters", text: "A simple planning rhythm that keeps everyone aligned without extra meetings." },
          { img: px(114907, 340, 260), tag: "Tools", title: "The workspace setup that saves an hour a day", text: "Five small changes to your desk, calendar and inbox." },
          { img: px(17893244, 340, 260), tag: "Finance", title: "Reading your numbers in five minutes", text: "What to check every Monday before you open your email." },
        ])),
        row(button(t, "Read the full newsletter", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "editorial-magazine", name: "Editorial Magazine", category: "Newsletter",
    description: "Serif headlines and a big lead image for long-form stories and thought leadership.",
    build: () => {
      const t = EDITORIAL;
      return doc({ t, title: "The Long Read", pre: pre("A conversation about how teams really work."), fonts: ["playfair", "dm"], rows: [
        logoRow(t, { align: "center", pad: "30px 32px 18px" }),
        divider(t),
        row(`<div style="text-align:center;font-family:${SANS};font-size:12px;letter-spacing:3px;text-transform:uppercase;color:${t.accent};font-weight:700;padding-top:22px;">The Long Read &middot; Issue 18</div>` + `<div class="h1" style="text-align:center;font-family:${SERIF};font-size:42px;line-height:48px;font-weight:700;color:${t.text};padding:12px 0 22px;">How great teams actually get work done</div>`, "0 28px"),
        heroImg(px(8133806, 1000, 620), "Two people having a meeting at a table by a window"),
        sp(24),
        row(para(t, "<span style='font-family:" + SERIF + ";font-size:48px;line-height:40px;float:left;padding:4px 8px 0 0;color:" + t.accent + ";font-weight:700;'>I</span>n a year of interviews with founders and operators, one idea kept coming back: the best teams do fewer things, communicate earlier and write everything down.", 17, "#333333")),
        sp(14),
        row(para(t, "This month we share the habits behind those teams, with short examples you can try this week.", 17, "#333333")),
        sp(22),
        row(button(t, "Continue reading", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "product-updates", name: "Product Updates", category: "Newsletter",
    description: "Developer-style changelog on a terminal green palette with version tags.",
    build: () => {
      const t = TERMINAL;
      const upd = (tag: string, title: string, text: string) => `<tr><td valign="top" width="86" style="padding:0 0 20px;"><span style="display:inline-block;padding:4px 9px;border-radius:6px;background:${t.soft};border:1px solid ${t.accent};font-family:${MONO};font-size:12px;line-height:14px;color:${t.accent};">${tag}</span></td><td valign="top" style="padding:0 0 20px;"><div style="font-family:${SANS};font-size:16px;line-height:21px;font-weight:700;color:${t.text};">${title}</div><div style="font-family:${SANS};font-size:14px;line-height:21px;color:${t.muted};padding-top:3px;">${text}</div></td></tr>`;
      return doc({ t, title: "What's new in v2.4", pre: pre("Faster builds, a new API and 12 fixes."), fonts: ["mono", "dm"], rows: [
        logoRow(t, { right: "changelog" }),
        heroImg(px(5496464, 1000, 520), "Hands typing code on a laptop in a dark room"),
        sp(24),
        row(eyebrow(t, "$ release v2.4.0") + h1(t, "What's new this month", 34)),
        sp(20),
        row(`<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${upd("NEW", "Faster builds", "Build times are down 40% across all projects.")}${upd("NEW", "Public API v2", "Webhooks, pagination and clearer errors.")}${upd("IMPROVED", "Dashboard search", "Find anything with a single shortcut.")}${upd("FIXED", "12 bug fixes", "Including the export timeout reported by many of you.")}</table>`),
        row(button(t, "Read the full changelog", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  // ===== Events =====
  {
    id: "webinar-invite", name: "Webinar Invitation", category: "Events",
    description: "Dark blue invitation with date, time and speaker details and a save-my-seat button.",
    build: () => {
      const t = NAVY;
      return doc({ t, title: "Live webinar: grow your pipeline", pre: pre("Thursday 2 PM. Free to attend."), rows: [
        logoRow(t, { right: "Free live webinar" }),
        heroImg(px(8681891, 1000, 600), "Woman wearing a headset at a laptop during an online session"),
        sp(26),
        row(eyebrow(t, "You are invited") + h1(t, "Grow your pipeline in 60 minutes", 38) + `<div style="height:12px;line-height:12px;">&nbsp;</div>` + para(t, "Join our live session and learn a repeatable way to attract, nurture and convert leads. Q&amp;A included.")),
        sp(22),
        row(infoRows(t, [["Date", "Thu, Nov 20"], ["Time", "2:00 PM (GMT)"], ["Where", "Live on Zoom"]])),
        sp(22),
        row(h2(t, "What you will learn", 20) + `<div style="height:10px;line-height:10px;">&nbsp;</div>` + steps(t, [["Find your best audience", "Simple research that takes minutes."], ["Write offers that convert", "Frameworks you can copy."], ["Automate follow-up", "Never lose a warm lead again."]])),
        row(button(t, "Save my seat", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "conference-invite", name: "Conference Invite", category: "Events",
    description: "Big-stage event invitation with an agenda timeline, ticket CTA and early-bird note.",
    build: () => {
      const t = DARK_RED;
      const slot = (time: string, title: string) => `<tr><td width="92" valign="top" style="padding:14px 0;border-bottom:1px solid ${t.border};font-family:${MONO};font-size:13px;line-height:20px;color:${t.accent};">${time}</td><td valign="top" style="padding:14px 0;border-bottom:1px solid ${t.border};font-family:${SANS};font-size:15px;line-height:20px;color:#fff;">${title}</td></tr>`;
      return doc({ t, title: "Summit 2026: join us on stage", pre: pre("Early-bird tickets end Friday."), fonts: ["dm", "mono"], rows: [
        logoRow(t, { right: "March 14 &middot; Berlin" }),
        heroImg(px(29708258, 1000, 620), "Speaker presenting on a conference stage"),
        sp(26),
        row(eyebrow(t, "Annual summit") + h1(t, "Summit 2026. Two days, one big idea.", 40)),
        sp(14),
        row(para(t, "Meet 40 speakers and 1,200 leaders in marketing, product and technology. Early-bird pricing ends Friday.")),
        sp(20),
        row(`<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${slot("09:00", "Doors open and coffee")}${slot("10:00", "Keynote: the next decade of work")}${slot("13:00", "Workshops (pick one)")}${slot("17:30", "Networking evening")}</table>`),
        sp(24),
        row(button(t, "Get my ticket", { full: true })),
        sp(30),
        footer(t, { bg: "#000000" }),
      ].join("") });
    },
  },
  // ===== Lead generation =====
  {
    id: "lead-magnet", name: "Free Guide Download", category: "Lead generation",
    description: "Lead-magnet email that delivers an ebook, lists what is inside and drives the download.",
    build: () => {
      const t = WARM;
      return doc({ t, title: "Your free guide is ready", pre: pre("Download the playbook now."), rows: [
        logoRow(t, { align: "center" }),
        heroImg(px(3060654, 1000, 620), "Person reading an ebook on a tablet"),
        sp(26),
        row(eyebrow(t, "Free playbook") + h1(t, "The lead generation playbook", 38) + `<div style="height:12px;line-height:12px;">&nbsp;</div>` + para(t, "Thanks for asking. Your copy is ready, 32 pages of tactics we use to turn strangers into customers.")),
        sp(22),
        row(h2(t, "Inside you will find", 20) + `<div style="height:10px;line-height:10px;">&nbsp;</div>` + steps(t, [["The 5-step lead funnel", "From first click to booked call."], ["Email sequences that work", "Subject lines and templates."], ["A weekly outreach plan", "Realistic and easy to follow."]])),
        row(button(t, "Download the free guide", { full: true })),
        sp(14),
        row(para(t, "PDF &middot; 32 pages &middot; 4 MB", 13, undefined, "center")),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "consultation", name: "Free Consultation", category: "Lead generation",
    description: "Invitation to book a free call with benefits, a short promise and a prominent booking button.",
    build: () => {
      const t = LIGHT;
      return doc({ t, title: "Let's talk about your goals", pre: pre("A free 30-minute call, no strings attached."), rows: [
        logoRow(t, { right: "<a href='" + SITE + "' style='color:#5b5b5b;'>" + DOMAIN + "</a>" }),
        heroImg(px(4339794, 1000, 600), "Two professionals in conversation"),
        sp(26),
        row(eyebrow(t, "Free consultation") + h1(t, "Let's talk about your goals", 38) + `<div style="height:12px;line-height:12px;">&nbsp;</div>` + para(t, "In 30 minutes we will review where you are, where you want to be and the fastest way to get there. No pressure, no pitch.")),
        sp(22),
        row(features(t, [["Honest feedback", "A clear view of what is working."], ["A simple plan", "Three actions you can take this week."], ["No obligation", "Keep the plan, whatever you decide."], ["Quick to book", "Pick a time that suits you."]])),
        row(button(t, "Book my free call", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "cold-outreach", name: "Cold Outreach", category: "Lead generation",
    description: "Short, personal, plain-style outreach email that feels one-to-one and asks one question.",
    build: () => {
      const t = MINIMAL;
      return doc({ t, title: "Quick question about {{company}}", pre: pre("Saw what you are building. Quick idea."), rows: [
        sp(34),
        row(para(t, "Hi {{first_name}},", 16, "#1a1a1a") + `<div style="height:14px;line-height:14px;">&nbsp;</div>` + para(t, "I came across {{company}} and loved how you are approaching {{topic}}. Teams like yours often struggle to turn that attention into booked meetings.", 16, "#333333") + `<div style="height:14px;line-height:14px;">&nbsp;</div>` + para(t, "We recently helped a similar company increase qualified leads by 3x in 90 days with a simple email and follow-up system.", 16, "#333333") + `<div style="height:14px;line-height:14px;">&nbsp;</div>` + para(t, "Would it be worth a 15-minute chat next week to see if the same approach fits you?", 16, "#333333"), "0 40px"),
        sp(22),
        row(`<a href="${SITE}" target="_blank" style="font-family:${SANS};font-size:16px;line-height:22px;font-weight:700;color:#E13A2D;text-decoration:underline;">Pick a time that works &rarr;</a>`, "0 40px"),
        sp(26),
        row(para(t, "Best,<br><strong style='color:#1a1a1a;'>Alex Morgan</strong><br>" + COMPANY + " &middot; <a href='mailto:" + EMAIL + "' style='color:#555;'>" + EMAIL + "</a>", 15, "#555555"), "0 40px"),
        sp(34),
        row(`<div style="font-family:${SANS};font-size:12px;line-height:18px;color:#999;">If this is not relevant, just reply &ldquo;no thanks&rdquo; and I will not email again. &middot; <a href="{{unsubscribe_url}}" style="color:#999;text-decoration:underline;">Unsubscribe</a><br>${COMPANY}, ${ADDRESS}</div>`, "0 40px 40px"),
      ].join("") });
    },
  },
  {
    id: "case-study", name: "Case Study", category: "Lead generation",
    description: "Customer success story with challenge, solution, headline results and a pull quote.",
    build: () => {
      const t = NAVY;
      return doc({ t, title: "How Acme grew leads 3x", pre: pre("A 90-day case study."), rows: [
        logoRow(t, { right: "Case study" }),
        heroImg(px(7526590, 1000, 600), "Team working together around a table with laptops"),
        sp(26),
        row(eyebrow(t, "Customer story") + h1(t, "How Acme tripled qualified leads in 90 days", 34)),
        sp(18),
        row(h2(t, "The challenge", 18) + `<div style="height:6px;line-height:6px;">&nbsp;</div>` + para(t, "Acme had traffic but few sales conversations. Follow-up was slow and manual.") + `<div style="height:16px;line-height:16px;">&nbsp;</div>` + h2(t, "The solution", 18) + `<div style="height:6px;line-height:6px;">&nbsp;</div>` + para(t, "We built a lead magnet, a four-email nurture sequence and automatic routing to sales.")),
        sp(22),
        row(statsRow(t, [["3x", "Qualified leads"], ["41%", "Open rate"], ["-60%", "Response time"]], "#4F8CFF")),
        sp(22),
        row(quote(t, "We finally have a predictable pipeline. The team spends time on conversations, not spreadsheets.", "Jordan Lee", "Head of Growth, Acme")),
        sp(24),
        row(button(t, "Read the full case study", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  // ===== Customer =====
  {
    id: "testimonials", name: "Customer Testimonials", category: "Customer",
    description: "Social-proof email with three short reviews, star ratings and a closing offer.",
    build: () => {
      const t = PURPLE;
      const stars = `<div style="font-family:${SANS};font-size:18px;letter-spacing:3px;color:#F5B301;padding-bottom:6px;">&#9733;&#9733;&#9733;&#9733;&#9733;</div>`;
      const rev = (q: string, who: string) => `<tr><td style="padding:0 0 14px;"><table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td style="padding:20px 22px;background:${t.soft};border-radius:16px;">${stars}<div style="font-family:${SANS};font-size:15px;line-height:23px;color:${t.text};">${q}</div><div style="font-family:${SANS};font-size:13px;line-height:18px;color:${t.muted};padding-top:10px;">&mdash; ${who}</div></td></tr></table></td></tr>`;
      return doc({ t, title: "What customers are saying", pre: pre("Rated 4.9 out of 5 by 2,000+ customers."), rows: [
        logoRow(t, { align: "center" }),
        heroImg(px(5982121, 1000, 600), "Smiling man pointing at his phone"),
        sp(26),
        row(eyebrow(t, "Loved by 2,000+ customers") + h1(t, "Don't take our word for it", 36)),
        sp(18),
        row(`<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${rev("&ldquo;Setup took ten minutes and we saw results the same week.&rdquo;", "Maya R., Founder")}${rev("&ldquo;Support is fast and genuinely helpful. Highly recommend.&rdquo;", "Chris T., Operations")}${rev("&ldquo;The best investment we made for our team this year.&rdquo;", "Priya S., Marketing Lead")}</table>`),
        row(button(t, "Join them today", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "feedback-survey", name: "Feedback Survey", category: "Customer",
    description: "One-click 1 to 5 rating row that lets customers answer straight from the inbox.",
    build: () => {
      const t = MINIMAL;
      const num = (n: number) => `<td align="center" style="padding:0 4px;"><a href="${SITE}" target="_blank" style="display:block;width:52px;line-height:52px;border-radius:50%;background:#f3f3f3;border:1px solid #e3e3e3;font-family:${SANS};font-size:18px;font-weight:700;color:#1a1a1a;text-align:center;">${n}</a></td>`;
      return doc({ t, title: "How did we do?", pre: pre("One click. It takes five seconds."), rows: [
        logoRow(t, { align: "center", pad: "40px 32px 24px" }),
        row(h1(t, "How did we do?", 36, undefined, "center") + `<div style="height:12px;line-height:12px;">&nbsp;</div>` + para(t, "On a scale of 1 to 5, how likely are you to recommend us to a friend or colleague?", 16, undefined, "center"), "0 40px"),
        sp(28),
        row(`<table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0"><tr>${[1, 2, 3, 4, 5].map(num).join("")}</tr></table>`),
        sp(10),
        row(`<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td style="font-family:${SANS};font-size:12px;color:#888;padding:0 24px;">Not likely</td><td align="right" style="font-family:${SANS};font-size:12px;color:#888;padding:0 24px;">Very likely</td></tr></table>`, "0 40px"),
        sp(28),
        row(para(t, "Your answer helps us improve. Thank you for taking a moment.", 14, undefined, "center"), "0 40px"),
        sp(34),
        footer(t, { note: "You received this survey because you recently used our service." }),
      ].join("") });
    },
  },
  {
    id: "win-back", name: "We Miss You", category: "Customer",
    description: "Re-engagement email with a friendly photo, a reminder of what is new and a comeback code.",
    build: () => {
      const t = WARM;
      return doc({ t, title: "We miss you", pre: pre("Come back and enjoy 15% off."), rows: [
        logoRow(t, { align: "center" }),
        heroImg(px(4467687, 1000, 640), "Smiling woman at a desk resting her chin on her hands"),
        sp(26),
        row(eyebrow(t, "It has been a while") + h1(t, "We miss you", 42) + `<div style="height:12px;line-height:12px;">&nbsp;</div>` + para(t, "A lot has changed since your last visit: new features, faster delivery and fresh arrivals. Here is 15% off to welcome you back.")),
        sp(22),
        row(code(t, "COMEBACK15", "Your code")),
        sp(24),
        row(button(t, "Come back and save", { full: true })),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
  {
    id: "abandoned-cart", name: "Abandoned Cart", category: "Customer",
    description: "Cart reminder with product lines, urgency note and a one-tap return-to-cart button.",
    build: () => {
      const t = LIGHT;
      const line = (img: number, n: string, p: string) => `<tr><td width="84" style="padding:0 0 14px;"><img src="${px(img, 160, 160)}" width="72" height="72" alt="${n}" style="width:72px;height:72px;border-radius:12px;"></td><td style="padding:0 0 14px 6px;font-family:${SANS};font-size:15px;line-height:20px;color:${t.text};"><strong>${n}</strong><br><span style="color:${t.muted};font-size:13px;">Qty 1</span></td><td align="right" style="padding:0 0 14px;font-family:${SANS};font-size:15px;font-weight:700;color:${t.text};">${p}</td></tr>`;
      return doc({ t, title: "You left something behind", pre: pre("Your cart is waiting, but items sell out."), rows: [
        logoRow(t, { align: "center" }),
        heroImg(px(5622859, 1000, 560), "Woman holding shopping bags"),
        sp(26),
        row(eyebrow(t, "Still thinking it over?") + h1(t, "You left something behind", 36) + `<div style="height:12px;line-height:12px;">&nbsp;</div>` + para(t, "Your items are saved, but popular products sell out quickly.")),
        sp(20),
        row(`<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${line(34939732, "Hydrating mist", "$24.00")}${line(34939704, "Cleansing oil", "$32.00")}</table>`),
        row(button(t, "Return to my cart", { full: true })),
        sp(14),
        row(para(t, "Free shipping on orders over $50.", 14, undefined, "center")),
        sp(30),
        footer(t, {}),
      ].join("") });
    },
  },
];

export const CATEGORIES = ["All", ...Array.from(new Set(TEMPLATES.map((t) => t.category)))];
export const TEMPLATE_COUNT = TEMPLATES.length;
// Re-export brand placeholders used on the page copy
export { COMPANY, DOMAIN, EMAIL };
