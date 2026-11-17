// Welcome email sent once when someone verifies their YouTube subscription on the site.
// Preview/export it with: npx esbuild api/_welcome.ts ... (see email/welcome-subscriber.html for the rendered copy).
import { O, SITE, emailBottom, emailHero, emailSendCard, emailTop } from "./_emailparts.js";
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

const li = (t: string) => `<tr><td class="font" style="padding:11px 0 10px 0;border-bottom:1px solid #0b0b0b;font-size:14px;line-height:19px;color:#0b0b0b;">${t}</td></tr>`;

export function welcomeHtml(unsubscribeUrl: string): string {
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
  return `${emailTop("Welcome to Talha Speaks AI", "You are in. Here is what I will send you, plus three free resources to start with today.", UTM)}<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" style="background:#000000;">
<tr><td align="center" style="padding:0;">

  <!--[if mso]><table role="presentation" width="600" align="center" border="0" cellpadding="0" cellspacing="0"><tr><td><![endif]-->
  <table role="presentation" class="container" width="600" border="0" cellpadding="0" cellspacing="0" style="width:600px;max-width:600px;background:#000000;">

${emailHero({ pill: "Welcome", h1: "Thank you<br>for<br>Subscribing", visit: `                    Visit Me Here&mdash;<br>
                    <a href="${SITE}/${UTM}" target="_blank" style="color:#ffffff;text-decoration:underline;">www.klarus.io</a>`, utm: UTM })}
    <!-- ===================== INTRO + WHAT I'LL SEND (full width) ===================== -->
    <tr>
      <td class="px font" style="padding:30px 30px 0 30px;font-size:16px;line-height:24px;color:#ffffff;">
        Welcome to the channel. I help people build with AI: Claude, automation and real projects that turn into clients, products and remote jobs. Expect clear, practical lessons you can follow and use the same day.
      </td>
    </tr>
${emailSendCard("Watch the Latest Video", "https://www.youtube.com/@Talhaspeaksai")}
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

${emailBottom({ unsubscribeUrl, note: "You received this email because you subscribed to the channel and verified on klarus.io.", utm: UTM })}
  </table>
  <!--[if mso]></td></tr></table><![endif]-->

</td></tr>
</table>
</body>
</html>`;
}
