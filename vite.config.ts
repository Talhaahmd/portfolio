import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { execSync } from "node:child_process";
import fs from "node:fs";

// Pages that should appear in sitemap.xml (keep in sync with src/App.tsx)
// Source file whose git history decides each page's published/modified dates
const PAGE_SOURCES: Record<string, string> = {
  "/": "src/pages/Home5Page.tsx",
  "/about": "src/pages/AboutPage.tsx",
  "/resources": "src/pages/ResourcesPage.tsx",
  "/claude-skills": "src/pages/ClaudeSkillsPage.tsx",
  "/ai-websites": "src/pages/AiWebsitesPage.tsx",
  "/lead-generation": "src/pages/LeadGenerationPage.tsx",
  "/email-marketing": "src/pages/EmailMarketingPage.tsx",
  "/get-clients-with-instagram": "src/pages/InstagramClientsPage.tsx",
  "/90-days-roadmap": "src/pages/RoadmapPage.tsx",
  "/ai-engineer-roadmap": "src/pages/AiEngineerRoadmapPage.tsx",
  "/contact": "src/pages/ContactPage.tsx",
  "/blog": "src/pages/BlogPage.tsx",
  "/portfolio": "src/pages/PortfolioWorkPage.tsx",
};

// Blog posts live in Supabase; scripts/sync-blog.mjs snapshots them here before every build
// lastmod for case studies = last commit touching the project data
const PROJECTS_LASTMOD = (git("log -1 --format=%cs -- src/data/projects.ts") || new Date().toISOString().slice(0, 10));
const PROJECT_SLUGS: string[] = (() => {
  try {
    return [...fs.readFileSync(path.resolve("src/data/projects.ts"), "utf8").matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
  } catch {
    return [];
  }
})();
const BLOG_POSTS: { slug: string; title: string; excerpt: string; published: boolean; updated_at: string; published_at: string }[] = (() => {
  try {
    return JSON.parse(fs.readFileSync(path.resolve("src/data/blog.generated.json"), "utf8")).filter((p: { published: boolean }) => p.published);
  } catch {
    return [];
  }
})();

function git(cmd: string) {
  try {
    // timeout: git can hang on slow or cloud-synced folders; fall back to today's date instead of blocking dev/build
    return execSync(`git ${cmd}`, { stdio: ["ignore", "pipe", "ignore"], timeout: 4000 }).toString().trim();
  } catch {
    return "";
  }
}

/** Real dates from git (first and last commit touching the page file); falls back to today. */
function pageDates() {
  const today = new Date().toISOString().slice(0, 10);
  const out: Record<string, { published: string; modified: string }> = {};
  for (const [route, file] of Object.entries(PAGE_SOURCES)) {
    const log = git(`log --format=%cs -- ${file}`).split("\n").filter(Boolean);
    out[route] = { modified: log[0] || today, published: log[log.length - 1] || today };
  }
  return out;
}

const SITEMAP_PATHS = [
  { path: "/", priority: "1.0" },
  { path: "/about", priority: "0.9" },
  { path: "/resources", priority: "0.8" },
  { path: "/claude-skills", priority: "0.8" },
  { path: "/ai-websites", priority: "0.8" },
  { path: "/lead-generation", priority: "0.8" },
  { path: "/email-marketing", priority: "0.8" },
  { path: "/get-clients-with-instagram", priority: "0.8" },
  { path: "/90-days-roadmap", priority: "0.8" },
  { path: "/ai-engineer-roadmap", priority: "0.8" },
  { path: "/blog", priority: "0.9" },
  { path: "/portfolio", priority: "0.9" },
  { path: "/contact", priority: "0.6" },
  { path: "/privacy", priority: "0.3" },
  { path: "/terms", priority: "0.3" },
];

function seoFiles(siteUrl: string, env: Record<string, string>, dates: ReturnType<typeof pageDates>): Plugin {
  return {
    name: "seo-files",
    transformIndexHtml: {
      order: "pre",
      handler: (html) => {
        const verify = [
          env.VITE_GSC_VERIFICATION && `<meta name="google-site-verification" content="${env.VITE_GSC_VERIFICATION}" />`,
          env.VITE_BING_VERIFICATION && `<meta name="msvalidate.01" content="${env.VITE_BING_VERIFICATION}" />`,
        ]
          .filter(Boolean)
          .join("\n    ");
        return html.replaceAll("__SITE_URL__", siteUrl).replace("<!--SEO_VERIFY-->", verify);
      },
    },
    generateBundle() {
      const urls = SITEMAP_PATHS.map(
        (p) =>
          `  <url><loc>${siteUrl}${p.path === "/" ? "/" : p.path}</loc><lastmod>${dates[p.path]?.modified ?? ""}</lastmod><priority>${p.priority}</priority></url>`,
      ).join("\n");
      const blogUrls = BLOG_POSTS.map(
        (b) => `  <url><loc>${siteUrl}/blog/${b.slug}</loc><lastmod>${b.updated_at.slice(0, 10)}</lastmod><priority>0.7</priority></url>`,
      ).join("\n");
      const projectUrls = PROJECT_SLUGS.map((s) => `  <url><loc>${siteUrl}/portfolio/${s}</loc><lastmod>${PROJECTS_LASTMOD}</lastmod><priority>0.7</priority></url>`).join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n${projectUrls}\n${blogUrls}\n</urlset>\n`,
      });
      const bots = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Google-Extended", "Applebot-Extended", "CCBot"];
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin/\n\n# AI search and assistant crawlers are welcome\n${bots.map((b) => `User-agent: ${b}\nAllow: /\n`).join("\n")}\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });
      this.emitFile({
        type: "asset",
        fileName: "llms.txt",
        source: `# Talha Speaks AI\n\n> Talha (Talha Speaks AI, @talhaspeaksai) is an AI creator based in Lahore, Pakistan. He teaches Claude, AI automation (n8n) and practical AI skills on YouTube and builds AI software.\n\n## Key pages\n- [Home](${siteUrl}/): Who Talha Speaks AI is, what he teaches, and FAQs\n- [About Talha](${siteUrl}/about): Background, career, clients, certifications and highlights\n- [Claude Motion Graphics](${siteUrl}/resources): 83 AI motion graphics made with Claude, each with the exact prompt\n- [Claude Skills for Freelancers](${siteUrl}/claude-skills): Six Claude skills for marketing, sales and client work\n- [Email Marketing Guide](${siteUrl}/email-marketing): Guide to generating leads with email, plus 24 free HTML email templates\n- [Get Clients with Instagram](${siteUrl}/get-clients-with-instagram): Checklist, roadmap, business ideas and master prompts for winning clients through Instagram\n- [90 Days Roadmap](${siteUrl}/90-days-roadmap): Action plan and free downloads to land international remote jobs\n- [AI Engineer Roadmap](${siteUrl}/ai-engineer-roadmap): Beginner to advanced AI projects, how to build a SaaS and market it\n- [Portfolio](${siteUrl}/portfolio): Selected AI automation, website and content workflow projects\n- [Blog](${siteUrl}/blog): Practical guides on international clients, cold email, LinkedIn and Instagram lead generation, free AI tools and faceless AI video\n- [Contact](${siteUrl}/contact): Book a call or send a message\n\n## Blog posts\n${BLOG_POSTS.map((b) => `- [${b.title}](${siteUrl}/blog/${b.slug}): ${b.excerpt}`).join("\n")}\n\n## Official profiles\n- YouTube: https://www.youtube.com/@Talhaspeaksai\n- X: https://x.com/talhaspeaksai\n- Instagram: https://www.instagram.com/talhaspeaksai/\n- LinkedIn: https://www.linkedin.com/in/muhammad-talha50/\n- GitHub: https://github.com/Talhaahmd\n`,
      });
    },
  };
}

// DEV ONLY: stands in for the /api functions so the subscribe gate can be tried on localhost.
// The real Google OAuth only works on the deployed site (its redirect URI is https://www.klarus.io).
function devGateMock(): Plugin {
  const entries = new Set<string>();
  return {
    name: "dev-gate-mock",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = new URL(req.url || "/", "http://localhost");
        const verified = (req.headers.cookie || "").includes("kl_sub=dev");
        if (url.pathname === "/api/session") {
          res.setHeader("Content-Type", "application/json");
          return res.end(JSON.stringify({ verified }));
        }
        if (url.pathname === "/api/auth/google/start") {
          const ret = url.searchParams.get("return") || "/";
          if (url.searchParams.get("sim") === "sub") {
            res.setHeader("Set-Cookie", "kl_sub=dev; Path=/; Max-Age=2592000; SameSite=Lax");
            res.statusCode = 302;
            res.setHeader("Location", ret + "?yt=verified");
            return res.end();
          }
          if (url.searchParams.get("sim") === "notsub") {
            res.statusCode = 302;
            res.setHeader("Location", ret + "?yt=notsub");
            return res.end();
          }
          // Stand-in for Google: choose the result to simulate
          const q = (v: string) => `?return=${encodeURIComponent(ret)}&sim=${v}`;
          res.setHeader("Content-Type", "text/html");
          return res.end(`<body style="font-family:sans-serif;max-width:420px;margin:80px auto;text-align:center"><h2>Dev mock of Google</h2><p>On the live site Google checks your real YouTube subscriptions. Pick a result to simulate:</p><p><a href="${q("sub")}">Simulate: subscribed</a></p><p><a href="${q("notsub")}">Simulate: NOT subscribed</a></p></body>`);
        }
        if (url.pathname === "/api/verify-email" && req.method === "POST") {
          let body = "";
          req.on("data", (c) => (body += c));
          req.on("end", () => {
            res.setHeader("Content-Type", "application/json");
            const b = JSON.parse(body || "{}");
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email || "")) {
              res.statusCode = 400;
              return res.end('{"error":"invalid_email"}');
            }
            res.setHeader("Set-Cookie", "kl_sub=dev; Path=/; Max-Age=2592000; SameSite=Lax");
            res.end(JSON.stringify({ ok: true, entryId: "KL-DEVTEST" }));
          });
          return;
        }
        if (url.pathname === "/api/download") {
          // Mirrors api/download.ts: only with the unlock cookie, otherwise back to the page that asks for the email.
          const files: Record<string, { file: string; name: string; page: string }> = {
            "ai-engineer-prompts": { file: "ai-engineer-prompts.docx", name: "AI-Engineer-Project-Prompts.docx", page: "/ai-engineer-roadmap" },
            "ai-websites-prompts": { file: "ai-websites-prompts.zip", name: "3D-Website-Prompts.zip", page: "/ai-websites" },
          };
          const f = files[url.searchParams.get("file") || ""];
          if (!f) {
            res.statusCode = 404;
            return res.end('{"error":"not_found"}');
          }
          if (!verified) {
            res.statusCode = 302;
            res.setHeader("Location", f.page);
            return res.end();
          }
          res.setHeader("Content-Disposition", `attachment; filename="${f.name}"`);
          return res.end(fs.readFileSync(path.resolve("private", f.file)));
        }
        if (url.pathname === "/api/entry" && req.method === "POST") {
          let body = "";
          req.on("data", (c) => (body += c));
          req.on("end", () => {
            res.setHeader("Content-Type", "application/json");
            if (!verified) {
              res.statusCode = 401;
              return res.end('{"error":"not_verified"}');
            }
            const b = JSON.parse(body || "{}");
            const key = `dev@example.com|${b.resource}`;
            const dup = entries.has(key);
            entries.add(key);
            res.end(JSON.stringify({ entryId: "KL-DEVTEST" + entries.size, duplicate: dup }));
          });
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const dates = pageDates();
  const siteUrl = (env.VITE_SITE_URL || "https://www.klarus.io").replace(/\/$/, "");
  return {
    plugins: [react(), seoFiles(siteUrl, env, dates), devGateMock()],
    define: { __PAGE_DATES__: JSON.stringify(dates) },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ["react", "react-dom", "react-router-dom"],
            gsap: ["gsap"],
            swiper: ["swiper"],
          },
        },
      },
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    server: {
      port: 5173,
      strictPort: true,
    },
  };
});
