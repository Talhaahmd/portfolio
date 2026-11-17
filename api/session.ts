// Tells the browser whether this visitor has a valid 30-day subscriber cookie. No tokens are exposed.
import { noStore, parseCookies, verify, type Req, type Res } from "./_lib.js";

export default function handler(req: Req, res: Res) {
  noStore(res);
  try {
    res.status(200).json({ verified: !!verify(parseCookies(req).kl_sub) });
  } catch {
    res.status(200).json({ verified: false });
  }
}
