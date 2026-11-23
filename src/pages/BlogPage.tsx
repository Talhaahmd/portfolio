import PageMeta from "@/seo/PageMeta";
import { itemListSchema, absUrl } from "@/seo/site";
import { postUrl, useBlogPosts } from "@/lib/blog";
import BlogHero from "@/shared/sections/blog/BlogHero";
import BlogIndex from "@/shared/sections/blog/BlogIndex";

const TITLE = "Blog: Claude, AI Services and Instagram Clients";
const DESC = "Practical guides on finding international clients, cold email and LinkedIn outreach, Instagram lead generation, free AI tools and faceless AI video, with real numbers and sources.";

export default function BlogPage() {
  const posts = useBlogPosts();
  return (
    <>
      <PageMeta
        title={TITLE}
        description={DESC}
        jsonLd={[
          { "@context": "https://schema.org", "@type": "Blog", name: "Talha Speaks AI Blog", url: absUrl("/blog"), description: DESC, author: { "@id": "https://www.klarus.io/#person" } },
          itemListSchema("Blog posts", posts.map((p) => ({ name: p.title, url: absUrl(postUrl(p.slug)), description: p.meta_description }))),
        ]}
      />
      <BlogHero
        title="Claude, Clients and Content"
        description="Short, practical guides on landing international clients, cold email, LinkedIn and Instagram lead generation, free AI tools and faceless AI video. Every post comes with real numbers and sources, plus the full YouTube video to go deeper."
        trail={[{ label: "Blog" }]}
        tag="New guides every day"
      />
      <BlogIndex posts={posts} />
    </>
  );
}
