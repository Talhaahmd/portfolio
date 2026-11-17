// Small kit for building email-safe HTML (tables, inline styles, mobile @media).
// Every template in templates.ts is composed from these helpers.

export const COMPANY = "Your Company";
export const EMAIL = "yourcompany@company.com";
export const DOMAIN = "company.com";
export const SITE = "https://company.com";
export const ADDRESS = "123 Street Name, City, Country, 12345";

export const SANS = "'DM Sans','Helvetica Neue',Helvetica,Arial,sans-serif";
export const SERIF = "'Playfair Display',Georgia,'Times New Roman',serif";
export const MONO = "'Space Mono','Courier New',Courier,monospace";

export type Theme = {
  bg: string; // page background behind the email
  card: string; // email body background
  text: string;
  muted: string;
  accent: string;
  accentText: string; // text on accent
  btn: string;
  btnText: string;
  border: string;
  radius: number;
  head: string; // heading font stack
  body: string; // body font stack
  weight?: number; // heading weight
  spacing?: string; // heading letter-spacing
  soft?: string; // soft panel background
};

/** Pexels photo (free to use under the Pexels license), cropped and compressed by Pexels' CDN. */
export const px = (id: number, w = 1000, h = 640) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const FONT_LINKS: Record<string, string> = {
  dm: "DM+Sans:wght@400;500;700",
  playfair: "Playfair+Display:wght@500;700",
  mono: "Space+Mono:wght@400;700",
};

type DocOpts = { t: Theme; title: string; pre: string; rows: string; fonts?: string[] };

export function doc({ t, title, pre, rows, fonts = ["dm"] }: DocOpts) {
  const link = `https://fonts.googleapis.com/css2?${fonts.map((f) => `family=${FONT_LINKS[f]}`).join("&")}&display=swap`;
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light dark">
<title>${esc(title)}</title>
<link href="${link}" rel="stylesheet">
<style>
  html,body{margin:0!important;padding:0!important;width:100%!important;background:${t.bg};}
  *{-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%;}
  table,td{mso-table-lspace:0pt;mso-table-rspace:0pt;border-collapse:collapse;}
  img{-ms-interpolation-mode:bicubic;border:0;outline:none;text-decoration:none;display:block;}
  a{text-decoration:none;}
  @media screen and (max-width:600px){
    .container{width:100%!important;max-width:100%!important;}
    .px{padding-left:20px!important;padding-right:20px!important;}
    .stack{display:block!important;width:100%!important;max-width:100%!important;}
    .stack-gap{padding-top:18px!important;}
    .h1{font-size:34px!important;line-height:38px!important;}
    .big{font-size:48px!important;line-height:50px!important;}
    .fluid{width:100%!important;height:auto!important;}
    .center-m{text-align:center!important;}
    .hide-m{display:none!important;max-height:0!important;overflow:hidden!important;}
  }
</style>
</head>
<body style="margin:0;padding:0;background:${t.bg};">
<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">${esc(pre)}&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;</div>
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="background:${t.bg};">
<tr><td align="center" style="padding:0;">
<!--[if mso]><table role="presentation" width="600" align="center" border="0" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
<table role="presentation" class="container" width="600" border="0" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:${t.card};">
${rows}
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr>
</table>
</body>
</html>`;
}

// ---------- rows ----------
export const row = (inner: string, pad = "0 32px", bg?: string) =>
  `<tr><td class="px" style="padding:${pad};${bg ? `background:${bg};` : ""}">${inner}</td></tr>`;

export const sp = (h: number) => `<tr><td height="${h}" style="height:${h}px;font-size:0;line-height:0;">&nbsp;</td></tr>`;

export function logoRow(t: Theme, o: { color?: string; align?: "left" | "center"; right?: string; pad?: string; bg?: string } = {}) {
  const color = o.color ?? t.text;
  const mark = `<table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr>
    <td width="26" height="26" style="width:26px;height:26px;background:${t.accent};border-radius:8px;font-size:0;line-height:0;">&nbsp;</td>
    <td style="padding-left:10px;font-family:${t.head};font-size:20px;line-height:24px;font-weight:700;letter-spacing:-.5px;color:${color};">${COMPANY}</td></tr></table>`;
  const right = o.right
    ? `<td align="right" valign="middle" style="font-family:${t.body};font-size:13px;line-height:18px;color:${t.muted};">${o.right}</td>`
    : "";
  if (o.align === "center") return row(`<table role="presentation" align="center" border="0" cellpadding="0" cellspacing="0"><tr><td>${mark}</td></tr></table>`, o.pad ?? "28px 32px 20px", o.bg);
  return row(`<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td align="left" valign="middle">${mark}</td>${right}</tr></table>`, o.pad ?? "28px 32px 20px", o.bg);
}

export const heroImg = (src: string, alt: string, radius = 0, pad = "0") =>
  `<tr><td style="padding:${pad};"><img class="fluid" src="${src}" width="600" alt="${esc(alt)}" style="width:100%;max-width:600px;height:auto;${radius ? `border-radius:${radius}px;` : ""}"></td></tr>`;

export const eyebrow = (t: Theme, text: string, color?: string) =>
  `<div style="font-family:${t.body};font-size:12px;line-height:16px;letter-spacing:2px;text-transform:uppercase;font-weight:700;color:${color ?? t.accent};padding-bottom:10px;">${esc(text)}</div>`;

export const h1 = (t: Theme, text: string, size = 40, color?: string, align = "left") =>
  `<div class="h1" style="font-family:${t.head};font-size:${size}px;line-height:${Math.round(size * 1.08)}px;font-weight:${t.weight ?? 700};letter-spacing:${t.spacing ?? "-1.2px"};color:${color ?? t.text};text-align:${align};">${text}</div>`;

export const h2 = (t: Theme, text: string, size = 24, color?: string, align = "left") =>
  `<div style="font-family:${t.head};font-size:${size}px;line-height:${Math.round(size * 1.2)}px;font-weight:${t.weight ?? 700};letter-spacing:-.4px;color:${color ?? t.text};text-align:${align};">${text}</div>`;

export const para = (t: Theme, text: string, size = 16, color?: string, align = "left") =>
  `<div style="font-family:${t.body};font-size:${size}px;line-height:${Math.round(size * 1.6)}px;color:${color ?? t.muted};text-align:${align};">${text}</div>`;

export function button(t: Theme, text: string, o: { href?: string; bg?: string; color?: string; full?: boolean; align?: "left" | "center"; radius?: number } = {}) {
  const bg = o.bg ?? t.btn;
  const color = o.color ?? t.btnText;
  const radius = o.radius ?? Math.min(t.radius, 999);
  const inner = `<table role="presentation" border="0" cellpadding="0" cellspacing="0" ${o.full ? 'width="100%"' : ""} ${o.align === "center" ? 'align="center"' : ""}><tr>
    <td align="center" bgcolor="${bg}" style="background:${bg};border-radius:${radius}px;">
      <a href="${SITE}" target="_blank" style="display:${o.full ? "block" : "inline-block"};padding:16px 30px;font-family:${t.body};font-size:15px;line-height:18px;font-weight:700;color:${color};">${esc(text)}</a>
    </td></tr></table>`;
  return inner;
}

export const divider = (t: Theme) => `<tr><td class="px" style="padding:0 32px;"><div style="height:1px;line-height:1px;font-size:0;background:${t.border};">&nbsp;</div></td></tr>`;

export function statsRow(t: Theme, items: [string, string][], color?: string) {
  const w = Math.floor(100 / items.length);
  const cells = items
    .map(
      ([n, l]) => `<td class="stack" width="${w}%" align="center" valign="top" style="padding:8px 6px;">
      <div style="font-family:${t.head};font-size:34px;line-height:38px;font-weight:${t.weight ?? 700};letter-spacing:-1px;color:${color ?? t.text};">${esc(n)}</div>
      <div style="font-family:${t.body};font-size:13px;line-height:18px;color:${t.muted};padding-top:4px;">${esc(l)}</div></td>`,
    )
    .join("");
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>${cells}</tr></table>`;
}

export function steps(t: Theme, items: [string, string][], numBg?: string, numColor?: string) {
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${items
    .map(
      ([title, text], i) => `<tr><td valign="top" width="52" style="padding:0 0 18px 0;">
        <table role="presentation" border="0" cellpadding="0" cellspacing="0"><tr><td width="38" height="38" align="center" valign="middle" bgcolor="${numBg ?? t.accent}" style="width:38px;height:38px;background:${numBg ?? t.accent};border-radius:50%;font-family:${t.head};font-size:16px;line-height:38px;font-weight:700;color:${numColor ?? t.accentText};">${i + 1}</td></tr></table></td>
        <td valign="top" style="padding:0 0 18px 0;">
          <div style="font-family:${t.head};font-size:17px;line-height:22px;font-weight:700;color:${t.text};">${esc(title)}</div>
          <div style="font-family:${t.body};font-size:14px;line-height:21px;color:${t.muted};padding-top:3px;">${esc(text)}</div></td></tr>`,
    )
    .join("")}</table>`;
}

export function features(t: Theme, items: [string, string][], cols = 2) {
  const w = Math.floor(100 / cols);
  const rows: string[] = [];
  for (let i = 0; i < items.length; i += cols) {
    const cells = items
      .slice(i, i + cols)
      .map(
        ([title, text]) => `<td class="stack" width="${w}%" valign="top" style="padding:0 10px 22px 0;">
        <div style="width:28px;height:4px;background:${t.accent};border-radius:2px;font-size:0;line-height:0;">&nbsp;</div>
        <div style="font-family:${t.head};font-size:17px;line-height:22px;font-weight:700;color:${t.text};padding-top:12px;">${esc(title)}</div>
        <div style="font-family:${t.body};font-size:14px;line-height:21px;color:${t.muted};padding-top:5px;">${esc(text)}</div></td>`,
      )
      .join("");
    rows.push(`<tr>${cells}</tr>`);
  }
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${rows.join("")}</table>`;
}

export function articles(t: Theme, items: { img: string; title: string; text: string; tag?: string }[]) {
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${items
    .map(
      (a) => `<tr><td style="padding:0 0 22px 0;"><table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr>
      <td class="stack" width="170" valign="top" style="width:170px;"><img class="fluid" src="${a.img}" width="170" alt="${esc(a.title)}" style="width:170px;max-width:100%;height:auto;border-radius:${Math.min(t.radius, 16)}px;"></td>
      <td class="stack stack-gap" valign="top" style="padding-left:18px;">
        ${a.tag ? `<div style="font-family:${t.body};font-size:11px;line-height:14px;letter-spacing:1.5px;text-transform:uppercase;font-weight:700;color:${t.accent};">${esc(a.tag)}</div>` : ""}
        <div style="font-family:${t.head};font-size:18px;line-height:23px;font-weight:700;color:${t.text};padding-top:5px;">${esc(a.title)}</div>
        <div style="font-family:${t.body};font-size:14px;line-height:21px;color:${t.muted};padding-top:6px;">${esc(a.text)}</div>
        <div style="padding-top:10px;"><a href="${SITE}" target="_blank" style="font-family:${t.body};font-size:14px;line-height:18px;font-weight:700;color:${t.accent};">Read more &rarr;</a></div></td>
      </tr></table></td></tr>`,
    )
    .join("")}</table>`;
}

export function productGrid(t: Theme, items: { img: string; name: string; price: string }[]) {
  const rows: string[] = [];
  for (let i = 0; i < items.length; i += 2) {
    const cells = items
      .slice(i, i + 2)
      .map(
        (p, k) => `<td width="50%" valign="top" style="padding:0 ${k === 0 ? "8px 18px 0" : "0 18px 8px"};">
        <img class="fluid" src="${p.img}" width="264" alt="${esc(p.name)}" style="width:100%;height:auto;border-radius:${Math.min(t.radius, 18)}px;">
        <div style="font-family:${t.head};font-size:16px;line-height:20px;font-weight:700;color:${t.text};padding-top:10px;">${esc(p.name)}</div>
        <div style="font-family:${t.body};font-size:14px;line-height:20px;color:${t.muted};padding-top:2px;">${esc(p.price)}</div>
        <div style="padding-top:8px;"><a href="${SITE}" target="_blank" style="font-family:${t.body};font-size:13px;line-height:16px;font-weight:700;color:${t.accent};text-decoration:underline;">Shop now</a></div></td>`,
      )
      .join("");
    rows.push(`<tr>${cells}</tr>`);
  }
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${rows.join("")}</table>`;
}

export function quote(t: Theme, q: string, who: string, role: string, color?: string) {
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td style="padding:22px 24px;background:${t.soft ?? t.border};border-radius:${Math.min(t.radius, 20)}px;">
    <div style="font-family:${t.head};font-size:40px;line-height:30px;color:${t.accent};font-weight:700;">&ldquo;</div>
    <div style="font-family:${t.body};font-size:16px;line-height:25px;color:${color ?? t.text};padding-top:4px;">${esc(q)}</div>
    <div style="font-family:${t.body};font-size:13px;line-height:18px;color:${t.muted};padding-top:12px;"><strong style="color:${color ?? t.text};">${esc(who)}</strong> &middot; ${esc(role)}</div></td></tr></table>`;
}

export function infoRows(t: Theme, items: [string, string][]) {
  return `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="background:${t.soft ?? t.border};border-radius:${Math.min(t.radius, 18)}px;"><tr><td style="padding:8px 22px;">
  <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${items
    .map(
      ([k, v], i) => `<tr><td style="padding:14px 0;${i < items.length - 1 ? `border-bottom:1px solid ${t.border};` : ""}font-family:${t.body};font-size:13px;line-height:18px;letter-spacing:1px;text-transform:uppercase;color:${t.muted};" width="38%">${esc(k)}</td>
      <td align="right" style="padding:14px 0;${i < items.length - 1 ? `border-bottom:1px solid ${t.border};` : ""}font-family:${t.body};font-size:15px;line-height:20px;font-weight:700;color:${t.text};">${esc(v)}</td></tr>`,
    )
    .join("")}</table></td></tr></table>`;
}

export function footer(t: Theme, o: { color?: string; bg?: string; note?: string } = {}) {
  const color = o.color ?? t.muted;
  return `<tr><td class="px" align="center" style="padding:34px 32px 36px;${o.bg ? `background:${o.bg};` : ""}">
  <div style="font-family:${t.body};font-size:13px;line-height:20px;color:${color};">
    <strong style="color:${t.text === "#ffffff" || o.bg ? "#ffffff" : t.text};">${COMPANY}</strong><br>
    ${ADDRESS}<br>
    <a href="mailto:${EMAIL}" style="color:${color};text-decoration:underline;">${EMAIL}</a> &middot; <a href="${SITE}" style="color:${color};text-decoration:underline;">${DOMAIN}</a>
  </div>
  <div style="font-family:${t.body};font-size:12px;line-height:18px;color:${color};opacity:.85;padding-top:14px;">${o.note ?? "You are receiving this email because you subscribed on our website."}<br>
    <a href="{{unsubscribe_url}}" style="color:${color};text-decoration:underline;">Unsubscribe</a> &middot; <a href="{{preferences_url}}" style="color:${color};text-decoration:underline;">Preferences</a></div></td></tr>`;
}
