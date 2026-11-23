import { useParams } from "react-router-dom";
import PageMeta from "@/seo/PageMeta";
import { SITE_URL, absUrl } from "@/seo/site";
import { absImg, postUrl, useBlogPosts } from "@/lib/blog";
import BlogHero from "@/shared/sections/blog/BlogHero";
import BlogArticle, { Byline, Cover } from "@/shared/sections/blog/BlogArticle";
import NotFoundPage from "@/pages/NotFoundPage";

export default function BlogPostPage() {
  const { slug } = useParams();
  const posts = useBlogPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  if (i < 0) return <NotFoundPage />;
  const p = posts[i];
  // Posts are newest first: "next" is the newer post, "previous" the older one, so reading continues backwards through time.
  const prev = posts[i + 1];
  const next = posts[i - 1];
  const url = absUrl(postUrl(p.slug));
  const image = absImg(SITE_URL, p.cover_image);

  return (
    <>
      <PageMeta
        title={p.seo_title}
        description={p.meta_description}
        image={image}
        jsonLd={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            mainEntityOfPage: { "@id": `${url}#webpage` },
            headline: p.title,
            description: p.meta_description,
            image: [image],
            datePublished: p.published_at,
            dateModified: p.updated_at,
            articleSection: p.category,
            keywords: p.tags.join(", "),
            wordCount: p.body.reduce((n, s) => n + s.paragraphs.join(" ").split(/\s+/).length, 0),
            inLanguage: "en",
            author: { "@id": `${SITE_URL}/#person` },
            publisher: { "@id": `${SITE_URL}/#person` },
            isPartOf: { "@type": "Blog", name: "Talha Speaks AI Blog", url: absUrl("/blog") },
            video: { "@type": "VideoObject", name: p.video_title, thumbnailUrl: `https://i.ytimg.com/vi/${p.video_id}/maxresdefault.jpg`, embedUrl: `https://www.youtube.com/embed/${p.video_id}`, uploadDate: p.published_at },
          },
        ]}
      />
      <BlogHero
        small
        title={p.title}
        description={p.meta_description}
        tag={p.category}
        trail={[{ label: "Blog", to: "/blog" }, { label: p.seo_title }]}
        byline={<Byline p={p} />}
        showSocials={false}
      />
      <Cover p={p} />
      <BlogArticle p={p} prev={prev} next={next} />
    </>
  );
}
