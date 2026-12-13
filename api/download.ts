// Subscriber-only file downloads. The files live in /private (not served statically), so a direct link
// without the unlock cookie is sent back to the page that asks for the email.
import fs from "node:fs";
import path from "node:path";
import { noStore, parseCookies, recordEntry, verify, type Req, type Res } from "./_lib.js";

const FILES: Record<string, { file: string; name: string; type: string; page: string; resource: string; title: string }> = {
  "ai-engineer-prompts": {
    file: "ai-engineer-prompts.docx",
    name: "AI-Engineer-Project-Prompts.docx",
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    page: "/ai-engineer-roadmap",
    resource: "ai-roadmap:prompts",
    title: "Prompts",
  },
  "ai-websites-prompts": {
    file: "ai-websites-prompts.zip",
    name: "3D-Website-Prompts.zip",
    type: "application/zip",
    page: "/ai-websites",
    resource: "ai-websites:prompts",
    title: "3D Website Prompts",
  },
};

export default async function handler(req: Req, res: Res) {
  noStore(res);
  if (req.method !== "GET") return res.status(405).json({ error: "method" });
  const key = String(req.query?.file || "");
  const f = Object.prototype.hasOwnProperty.call(FILES, key) ? FILES[key] : null;
  if (!f) return res.status(404).json({ error: "not_found" });
  try {
    const s = verify<{ e?: string; n?: string }>(parseCookies(req).kl_sub);
    if (!s || !s.e) {
      res.setHeader("Location", f.page);
      return res.status(302).end();
    }
    const data = fs.readFileSync(path.join(process.cwd(), "private", f.file));
    // Same one-entry-per-(email, resource) record as the cards; a storage hiccup must not block the download.
    await recordEntry(s.e, s.n || s.e, f.resource, f.title).catch(() => null);
    res.setHeader("Content-Type", f.type);
    res.setHeader("Content-Disposition", `attachment; filename="${f.name}"`);
    return res.status(200).send(data as unknown as string);
  } catch {
    return res.status(500).json({ error: "server" });
  }
}
