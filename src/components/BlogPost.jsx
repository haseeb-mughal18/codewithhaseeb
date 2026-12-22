import { IconArrowLeft } from "./Icons";
import { posts } from "../data/blog";

export default function BlogPost({ postId, onBack }) {
  const post = posts.find((p) => p.id === postId);

  if (!post) return null;

  return (
    <section className="subpage">
      <div className="wrap">
        <button type="button" className="back-btn" onClick={onBack}>
          <IconArrowLeft />
          Move Back
        </button>

        <article className="post">
          <div className="blog-meta">{post.meta}</div>
          <h1 className="pd-title">{post.title}</h1>
          <p className="pd-summary">{post.excerpt}</p>

          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="pd-block-title">{section.heading}</h2>
              {section.text.map((paragraph) => (
                <p className="pd-body" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              {section.code && (
                <pre className="post-code" tabIndex={0}>
                  <code>{section.code}</code>
                </pre>
              )}
            </section>
          ))}
        </article>
      </div>
    </section>
  );
}
