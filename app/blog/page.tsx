import Icon, { type IconName } from "@/components/Icon";
import { Cta, JsonLd, PageHero } from "@/components/ui";
import { pageJsonLd, pageMeta } from "@/lib/seo";

const META = {
  title: "Blog — Yaa Creations",
  description: "Articles on custom software development, UX/UI design, mobile banking, retail and staff augmentation.",
  path: "/blog/",
};
export const metadata = pageMeta(META);

const B = "https://yaacreations.com/";

const POSTS: { icon: IconName; cat: string; title: string; slug: string; excerpt: string }[] = [
  { icon: "heart", cat: "Healthcare", title: "How Custom Software Development Is Transforming Healthcare", slug: "how-custom-software-development-is-transforming-healthcare-in-2025/", excerpt: "Telemedicine, patient management and data-driven care — how tailored software is reshaping healthcare." },
  { icon: "design", cat: "UI/UX", title: "Maximizing ROI Through Strategic UX/UI Design", slug: "maximizing-roi-through-strategic-ux-ui-design/", excerpt: "Why great design isn't just about looks — it's one of the highest-return investments you can make." },
  { icon: "bank", cat: "Finance", title: "Mobile-First Banking: Trends and Innovations", slug: "the-rise-of-mobile-first-banking-trends-and-innovations/", excerpt: "The features, security patterns and experiences defining the next generation of banking apps." },
  { icon: "cart", cat: "Retail", title: "The Future of Retail: Omnichannel Integration Strategies", slug: "the-future-of-retail-omnichannel-integration-strategies/", excerpt: "Connecting online and offline channels into one seamless customer journey." },
  { icon: "support", cat: "Support", title: "Essential Considerations for Application Maintenance", slug: "essential-considerations-for-application-maintenance-and-support/", excerpt: "What to plan for after launch to keep your application secure, fast and reliable." },
  { icon: "team", cat: "Teams", title: "Scaling Your Team: A Guide to Effective Staff Augmentation", slug: "scaling-your-development-team-a-guide-to-effective-staff-augmentation/", excerpt: "How to grow engineering capacity quickly without compromising on quality or culture." },
];

export default function BlogPage() {
  return (
    <>
      <JsonLd data={pageJsonLd({ type: "CollectionPage", path: META.path, name: META.title, description: META.description, crumb: "Blog" })} />

      <PageHero
        title={<>Insights &amp; <span className="hl">Articles</span></>}
        crumb="Blog"
        lead="Ideas, trends and practical guides on software, design and digital transformation."
      />

      <section className="section">
        <h2 className="sr-only">Latest articles</h2>
        <div className="container">
          <div className="grid g-3">
            {POSTS.map((post) => (
              <article className="post reveal" key={post.slug}>
                <div className="post-thumb"><Icon name={post.icon} /></div>
                <div className="post-body">
                  <div className="post-meta"><span className="cat">{post.cat}</span><span>Jan 17, 2025</span><span>Kalaiselvan Natarajan</span></div>
                  <h3><a href={B + post.slug}>{post.title}</a></h3>
                  <p>{post.excerpt}</p>
                  <a href={B + post.slug} className="more" aria-label={`Read article: ${post.title}`}>Read article →</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Cta />
    </>
  );
}
