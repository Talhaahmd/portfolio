// Shared pieces of the Talha Speaks AI emails (orange hero with portrait, contact row, footer), used by the welcome and new-video emails.
export const SITE = "https://www.klarus.io";
export const O = "#FF5A1F"; // brand orange
export const YT_CHANNEL = "https://www.youtube.com/@Talhaspeaksai";

/** <html> through the hidden preheader */
export const emailTop = (title: string, preheader: string, utm: string) => `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="dark light">
<meta name="supported-color-schemes" content="dark light">
<title>${title}</title>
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
  ${preheader}
  &#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;
</div>

`;

/** Orange hero with logo, pill, headline and a right-aligned "visit" note */
export const emailHero = (o: { pill: string; h1: string; visit: string; utm: string }) => {
  const { pill, h1, visit, utm } = o;
  return `    <!-- ===================== HERO (solid orange) ===================== -->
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
                    <a href="${SITE}/${utm}" target="_blank"><img class="logo" src="${SITE}/assets/email/logo-white.png" width="132" alt="Talha Speaks AI" style="width:132px;height:auto;"></a>
                  </td>
                  <td align="right" valign="middle">
                    <table role="presentation" border="0" cellpadding="0" cellspacing="0" align="right">
                      <tr><td class="pill font" bgcolor="#000000" style="background:#000000;border-radius:999px;padding:11px 20px;font-size:14px;line-height:14px;font-weight:500;color:#ffffff;white-space:nowrap;">${pill}</td></tr>
                    </table>
                  </td>
                </tr>
              </table>
              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td class="h1 font" style="padding:70px 0 0 0;font-weight:400;color:#ffffff;">${h1}</td>
                </tr>
              </table>
              <table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">
                <tr>
                  <td class="visit font" align="right" style="padding:40px 0 34px 0;font-size:14px;line-height:20px;color:#ffffff;">
${visit}
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
        <!--[if gte mso 9]></v:textbox></v:rect><![endif]-->
      </td>
    </tr>

`;
};

/** Location and email row, social links, then the footer note */
export const emailBottom = (o: { unsubscribeUrl: string; note: string; utm: string }) => {
  const { unsubscribeUrl, note } = o;
  return `    <!-- ===================== CONTACT ROW ===================== -->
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
        ${note}
        <a href="${unsubscribeUrl}" style="color:#9a9a9a;text-decoration:underline;">Unsubscribe</a> from video announcements and updates.
      </td>
    </tr>

`;
};

const cell = (t: string) => `<td class="stack" width="50%" valign="top" style="width:50%;padding:0 12px 0 0;"><table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0"><tr><td width="22" valign="top" class="font" style="padding:13px 0 12px 0;border-bottom:1px solid #e7e7e7;font-size:14px;line-height:19px;font-weight:700;color:${O};">&#10003;</td><td class="font" valign="top" style="padding:13px 0 12px 0;border-bottom:1px solid #e7e7e7;font-size:14px;line-height:19px;color:#0b0b0b;">${t}</td></tr></table></td>`;
const pair = (a: string, b: string) => `<tr>${cell(a)}${cell(b)}</tr>`;

/** The white "What I'll Send You" card with a full-width orange button */
export const emailSendCard = (btnLabel: string, btnHref: string) => `    <tr>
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
                    <a class="font link-hover" href="${btnHref}" target="_blank" style="display:block;padding:16px 10px;font-size:15px;line-height:17px;font-weight:700;color:#ffffff;">${btnLabel} &rarr;</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>

`;
