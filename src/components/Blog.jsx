import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import { posts } from "../data/blog";

export default function Blog({ onSelectPost }) {
  return (
    <section id="blog" className="section">
      <div className="wrap">
        <SectionTitle watermark="JOURNAL">
          MY <span>BLOGS</span>
        </SectionTitle>

        <div className="blog-grid">
          {posts.map((post, i) => (
            <Reveal
              as="button"
              key={post.id}
              index={i}
              className="blog-card"
              type="button"
              onClick={() => onSelectPost(post.id)}
            >
              <div
                className="blog-thumb"
                style={{ background: post.gradient }}
                aria-hidden="true"
              >
                {post.icons.map(({ Icon, color }, n) => (
                  <Icon key={n} color={color} />
                ))}
              </div>
              <div className="blog-body">
                <div className="blog-meta">{post.meta}</div>
                <div className="blog-title">{post.title}</div>
                <p className="blog-excerpt">{post.excerpt}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
