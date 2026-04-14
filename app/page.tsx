export default function HomePage() {
  return (
    <>
      <article className="lede">
        <div className="byline">
          <span className="cat">Front Page</span> · By Luis Minvielle
        </div>
        <h2>
          <a href="/posts/claude-code-pipeline/">
            How I Run Claude Code as a Content Pipeline
          </a>
        </h2>
        <div className="lede-image">[ figure: pipeline diagram ]</div>
        <p className="dek">
          A home-grown rig that drafts, reviews, and publishes long-form content
          for a developer audience. Claude Code handles the prose work, Python
          hits the Ahrefs API for keyword gaps, and the output gets a GEO/AEO
          pass so it surfaces inside ChatGPT. The newsletter that came out of it
          reached 9,000 subscribers and 540,000 monthly organic visits.
        </p>
      </article>

      <article className="story">
        <div className="byline">
          <span className="cat">Essay</span> · By Luis Minvielle
        </div>
        <h2>
          <a href="/posts/what-is-content-engineering/">
            What &ldquo;Content Engineering&rdquo; Actually Means
          </a>
        </h2>
        <p className="dek">
          The role title is new but the work is familiar to anyone who has
          treated content as a system rather than a deliverable. A short
          definition, three tests, and one honest confession about the parts
          that still need a human.
        </p>
      </article>

      <article className="story">
        <div className="byline">
          <span className="cat">Archive</span> · By Luis Minvielle
        </div>
        <h2>
          <a href="/colophon/">Colophon &amp; Acknowledgments</a>
        </h2>
        <p className="dek">
          Why this site is a Next.js sample repo, who built it, and a short note
          on Ger&auml;t, the IoT security startup where I first shipped a
          Node.js backend to production.
        </p>
      </article>
    </>
  );
}
