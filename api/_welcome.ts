// Welcome email sent once when someone verifies their YouTube subscription on the site.
// Preview/export it with: npx esbuild api/_welcome.ts ... (see email/welcome-subscriber.html for the rendered copy).
const SITE = "https://www.klarus.io";
const O = "#FF5A1F"; // brand orange
const UTM = "?utm_source=email&amp;utm_medium=welcome&amp;utm_campaign=new-subscriber";
const yt = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

export const WELCOME_SUBJECT = "Welcome to Talha Speaks AI, here is what to expect";

type Res = { img: string; title: string; text: string; cta: string; href: string; alt: string };
const RESOURCES: Res[] = [
  { img: yt("z9LbYi_YeOU"), title: "90 Days Roadmap", text: "A step-by-step plan to build in-demand skills, create real projects, polish your CV and LinkedIn, and land international remote jobs.", cta: "Start the roadmap", href: `${SITE}/90-days-roadmap${UTM}`, alt: "90 Days Roadmap video thumbnail" },
  { img: yt("hSNBZ6rMn6o"), title: "LinkedIn Lead Generation Guide", text: "Generate leads with Claude and LinkedIn. A full video guide with the exact workflow, step by step.", cta: "Get the guide", href: `${SITE}/lead-generation${UTM}`, alt: "LinkedIn lead generation guide video thumbnail" },
  { img: yt("V9xPG7KTbbI"), title: "Claude Skills for Freelancers", text: "Six Claude skills for marketing, sales and client work, with setup steps and a full video walkthrough.", cta: "See the skills", href: `${SITE}/claude-skills${UTM}`, alt: "Claude Skills video thumbnail" },
];

const gapRow = (h: number) => `<tr><td height="${h}" style="height:${h}px;font-size:0;line-height:0;">&nbsp;</td></tr>`;
const sep = `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${gapRow(22)}<tr><td height="1" style="height:1px;font-size:0;line-height:0;background:${O};">&nbsp;</td></tr>${gapRow(22)}</table>`;
const row = (r: Res, i: number) => `
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" dir="${i % 2 ? "rtl" : "ltr"}" style="margin:0;">
          <tr>
            <td class="stack" dir="ltr" width="46%" valign="middle" style="width:46%;">
              <a href="${r.href}" target="_blank"><img class="fluid" src="${r.img}" width="262" alt="${r.alt}" style="width:100%;max-width:100%;height:auto;border-radius:16px;"></a>
            </td>
            <td class="hide-m" width="4%" style="width:4%;font-size:0;line-height:0;">&nbsp;</td>
            <td class="stack stack-gap" dir="ltr" width="50%" valign="middle" align="left" style="width:50%;text-align:left;">
              <div class="font" style="font-size:19px;line-height:23px;font-weight:700;letter-spacing:-.4px;color:#ffffff;">${r.title}</div>
              <div class="font" style="padding-top:7px;font-size:14px;line-height:21px;color:#b9b9b9;">${r.text}</div>
              <div class="font" style="padding-top:12px;"><a href="${r.href}" target="_blank" style="font-size:14px;line-height:18px;font-weight:700;color:${O};text-decoration:none;">${r.cta} &rarr;</a></div>
            </td>
          </tr>
        </table>`;

const cell = (t: string) => `<td class="stack" width="50%" valign="top" style="width:50%;padding:0 12px 0 0;"><table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td width="22" valign="top" class="font" style="padding:13px 0 12px 0;border-bottom:1px solid #e7e7e7;font-size:14px;line-height:19px;font-weight:700;color:${O};">&#10003;</td><td class="font" valign="top" style="padding:13px 0 12px 0;border-bottom:1px solid #e7e7e7;font-size:14px;line-height:19px;color:#0b0b0b;">${t}</td></tr></table></td>`;
const pair = (a: string, b: string) => `<tr>${cell(a)}${cell(b)}</tr>`;
const li = (t: string) => `<tr><td class="font" style="padding:11px 0 10px 0;border-bottom:1px solid #0b0b0b;font-size:14px;line-height:19px;color:#0b0b0b;">${t}</td></tr>`;

export function welcomeHtml(unsubscribeUrl: string, entry?: { id: string; title: string }): string {
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  const confirmation = entry
    ? `<tr><td class="px" style="padding:26px 30px 0 30px;"><table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td class="font" style="border:1px solid ${O};border-radius:16px;padding:16px 18px;font-size:14px;line-height:21px;color:#ffffff;"><span style="color:${O};font-weight:700;letter-spacing:1.5px;text-transform:uppercase;font-size:12px;">Registration confirmed</span><br>You unlocked <strong>${esc(entry.title)}</strong>.<br><span style="color:#b9b9b9;">Entry ID: ${esc(entry.id)}</span></td></tr></table></td></tr>`
    : "";
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="dark light">
<meta name="supported-color-schemes" content="dark light">
<title>Welcome to Talha Speaks AI</title>
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<style>td,th,div,p,a,h1,h2,h3{font-family:Arial,Helvetica,sans-serif!important}</style>
<![endif]-->
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet">
<style>
  :root { color-scheme: dark light; supported-color-schemes: dark light; }
  html, body { margin: 0 !important; padding: 0 !important; width: 100% !important; background: #000000; }
  * { -ms-text-size-adjust: 100%; -webkit-text-size-adjust: 100%; }
  table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; border-collapse: collapse; }
  img { -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; display: block; }
  a { text-decoration: none; }
  a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; }
  u + #body a { color: inherit; text-decoration: none; }
  .font { font-family: 'DM Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif; }
  .h1 { font-size: 66px; line-height: 64px; letter-spacing: -2.5px; }
  .link-hover:hover { opacity: .85; }
  @media screen and (max-width: 600px) {
    .container { width: 100% !important; max-width: 100% !important; }
    .px { padding-left: 20px !important; padding-right: 20px !important; }
    .h1 { font-size: 40px !important; line-height: 41px !important; letter-spacing: -1.4px !important; }
    .banner { background-size: auto 88% !important; background-position: right bottom !important; }
    .banner-pad { padding-top: 22px !important; }
    .stack { display: block !important; width: 100% !important; max-width: 100% !important; }
    .stack-gap { padding-top: 16px !important; }
    .fluid { width: 100% !important; max-width: 100% !important; height: auto !important; }
    .hide-m { display: none !important; max-height: 0 !important; overflow: hidden !important; }
    .logo { width: 108px !important; height: auto !important; }
    .pill { font-size: 12px !important; padding: 9px 14px !important; }
    .visit { text-align: left !important; }
    .tile-num { font-size: 30px !important; line-height: 32px !important; }
    .contact-cell { display: block !important; width: 100% !important; padding-bottom: 14px !important; }
    .card-title { font-size: 26px !important; }
  }
  @media screen and (max-width: 360px) {
    .h1 { font-size: 36px !important; line-height: 37px !important; }
    .tile-num { font-size: 26px !important; line-height: 28px !important; }
    .tile td { padding: 14px !important; }
  }
</style>
</head>
<body id="body" class="font" style="margin:0;padding:0;background:#000000;">

<div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">
  You are in. Here is what I will send you, plus three free resources to start with today.
  &#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;
</div>

<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="background:#000000;">
<tr><td align="center" style="padding:0;">

  <!--[if mso]><table role="presentation" width="600" align="center" border="0" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
  <table role="presentation" class="container" width="600" border="0" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:#000000;">

    <!-- ===================== HERO (solid orange) ===================== -->
    <tr>
      <td class="banner" background="${SITE}/assets/email/welcome-banner.jpg" bgcolor="${O}" valign="top"
          style="background:${O} url('${SITE}/assets/email/welcome-banner.jpg') no-repeat right top;background-size:cover;background-position:right top;">
        <!--[if gte mso 9]>
        <v:rect xmlns:v="urn:schemas-microsoft-com:vml" fill="true" stroke="false" style="width:600px;height:470px;">
        <v:fill type="frame" src="${SITE}/assets/email/welcome-banner.jpg" color="${O}" />
        <v:textbox inset="0,0,0,0">
        <![endif]-->
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
          <tr>
            <td class="px banner-pad" style="padding:30px 30px 0 30px;">
              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="left" valign="middle">
                    <a href="${SITE}/${UTM}" target="_blank"><img class="logo" src="${SITE}/assets/email/logo-white.png" width="132" alt="Talha Speaks AI" style="width:132px;height:auto;"></a>
                  </td>
                  <td align="right" valign="middle">
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="right">
                      <tr><td class="pill font" bgcolor="#000000" style="background:#000000;border-radius:999px;padding:11px 20px;font-size:14px;line-height:14px;font-weight:500;color:#ffffff;white-space:nowrap;">Welcome</td></tr>
                    </table>
                  </td>
                </tr>
              </table>
              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td class="h1 font" style="padding:70px 0 0 0;font-weight:400;color:#ffffff;">Thank you<br>for<br>Subscribing</td>
                </tr>
              </table>
              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td class="visit font" align="right" style="padding:40px 0 34px 0;font-size:14px;line-height:20px;color:#ffffff;">
                    Visit Me Here&mdash;<br>
                    <a href="${SITE}/${UTM}" target="_blank" style="color:#ffffff;text-decoration:underline;">www.klarus.io</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
        <!--[if gte mso 9]></v:textbox></v:rect><![endif]-->
      </td>
    </tr>

    ${confirmation}
    <!-- ===================== INTRO + WHAT I'LL SEND (full width) ===================== -->
    <tr>
      <td class="px font" style="padding:30px 30px 0 30px;font-size:16px;line-height:24px;color:#ffffff;">
        Welcome to the channel. I help people build with AI: Claude, automation and real projects that turn into clients, products and remote jobs. Expect clear, practical lessons you can follow and use the same day.
      </td>
    </tr>
    <tr>
      <td class="px" style="padding:26px 30px 0 30px;">
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="background:#ffffff;border-radius:28px;">
          <tr>
            <td style="padding:26px 26px 26px 26px;">
              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td class="card-title font" valign="top" style="font-size:30px;line-height:32px;font-weight:500;letter-spacing:-.9px;color:#0b0b0b;padding-bottom:18px;">What I&rsquo;ll Send You</td>
                  <td align="right" valign="top"><img src="${SITE}/assets/email/arrow-sw-red.png" width="34" height="34" alt="" style="display:inline-block;"></td>
                </tr>
              </table>
              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
                ${pair("Step-by-step Claude &amp; AI tutorials", "Live webinars &amp; Q&amp;A sessions")}
                ${pair("Free templates, guides &amp; downloads", "Automation &amp; AI agent breakdowns")}
                ${pair("Remote job &amp; freelance playbooks", "New resource &amp; channel updates")}
              </table>
              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="margin-top:24px;">
                <tr>
                  <td align="center" bgcolor="${O}" style="background:${O};border-radius:14px;">
                    <a class="font link-hover" href="https://www.youtube.com/@Talhaspeaksai" target="_blank" style="display:block;padding:16px 10px;font-size:15px;line-height:17px;font-weight:700;color:#ffffff;">Watch the Latest Video &rarr;</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- ===================== FREE RESOURCES (left / right / left) ===================== -->
    <tr>
      <td class="px" style="padding:46px 30px 0 30px;">
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
          <tr><td height="3" style="height:3px;font-size:0;line-height:0;background:${O};border-radius:2px;">&nbsp;</td></tr>
          <tr><td height="16" style="height:16px;font-size:0;line-height:0;">&nbsp;</td></tr>
          <tr><td class="font" style="padding-bottom:6px;font-size:12px;line-height:14px;letter-spacing:2px;text-transform:uppercase;color:${O};font-weight:700;">Free resources</td></tr>
          <tr><td class="font" style="padding-bottom:22px;font-size:28px;line-height:31px;letter-spacing:-.9px;font-weight:500;color:#ffffff;">Start with these today.</td></tr>
        </table>
${RESOURCES.map((r, i) => row(r, i) + (i < RESOURCES.length - 1 ? sep : "")).join("\n")}
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td height="26" style="height:26px;font-size:0;line-height:0;">&nbsp;</td></tr></table>
      </td>
    </tr>

    <!-- ===================== ABOUT LINE ===================== -->
    <tr>
      <td class="px font" style="padding:12px 30px 0 30px;font-size:15px;line-height:23px;color:#d6d6d6;">
        I&rsquo;m Talha, an AI engineer who has built three AI mobile apps as CTO, each past 10,000 users, and worked with fintech and enterprise teams across North America, Europe, the Middle East and Pakistan. If something in your business is slow, manual or repetitive, I&rsquo;ll show you how to automate it.
      </td>
    </tr>

    <!-- ===================== EXPLORE ALL ===================== -->
    <tr>
      <td class="px" style="padding:26px 30px 0 30px;">
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
          <tr>
            <td align="center" bgcolor="${O}" style="background:${O};border-radius:16px;">
              <a class="font link-hover" href="https://www.youtube.com/@Talhaspeaksai" target="_blank" style="display:block;padding:18px 10px;font-size:16px;line-height:18px;font-weight:700;color:#ffffff;">Explore All on YouTube &rarr;</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- ===================== CONTACT ROW ===================== -->
    <tr>
      <td class="px" style="padding:38px 30px 0 30px;">
        <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
          <tr>
            <td class="contact-cell" width="50%" valign="middle">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td valign="middle" style="padding-right:12px;"><img src="${SITE}/assets/email/icon-pin.png" width="44" height="44" alt="Location" style="width:44px;height:44px;"></td>
                  <td class="font" valign="middle" style="font-size:14px;line-height:19px;color:#ffffff;">Lahore, Pakistan<br><span style="color:#b9b9b9;">Working with teams worldwide</span></td>
                </tr>
              </table>
            </td>
            <td class="contact-cell" width="50%" valign="middle">
              <table role="presentation" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td valign="middle" style="padding-right:12px;"><img src="${SITE}/assets/email/icon-mail.png" width="44" height="44" alt="Email" style="width:44px;height:44px;"></td>
                  <td class="font" valign="middle" style="font-size:14px;line-height:19px;color:#ffffff;"><a href="mailto:muhammad.talha@klarus.io" style="color:#ffffff;text-decoration:none;">muhammad.talha@klarus.io</a></td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>

    <!-- ===================== FOOTER ===================== -->
    <tr>
      <td class="px font" align="center" style="padding:46px 30px 0 30px;font-size:13px;line-height:20px;color:#8a8a8a;">
        <a href="https://www.youtube.com/@Talhaspeaksai" target="_blank" style="color:#ffffff;text-decoration:underline;">YouTube</a>
        &nbsp;&middot;&nbsp;
        <a href="https://x.com/talhaspeaksai" target="_blank" style="color:#ffffff;text-decoration:underline;">X</a>
        &nbsp;&middot;&nbsp;
        <a href="https://www.linkedin.com/in/muhammad-talha50/" target="_blank" style="color:#ffffff;text-decoration:underline;">LinkedIn</a>
        &nbsp;&middot;&nbsp;
        <a href="https://www.instagram.com/talhaspeaksai/" target="_blank" style="color:#ffffff;text-decoration:underline;">Instagram</a>
      </td>
    </tr>
    <tr>
      <td class="px font" align="center" style="padding:18px 30px 40px 30px;font-size:12px;line-height:18px;color:#6f6f6f;">
        Talha Speaks AI &middot; Lahore, Pakistan<br>
        You received this email because you subscribed to the channel and verified on klarus.io.
        <a href="${unsubscribeUrl}" style="color:#9a9a9a;text-decoration:underline;">Unsubscribe</a> from video announcements and updates.
      </td>
    </tr>

  </table>
  <!--[if mso]></td></tr></table><![endif]-->

</td></tr>
</table>
</body>
</html>`;
}
