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
        <figure className="lede-figure">
          <svg
            viewBox="0 0 760 220"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Pipeline diagram: Brief to Claude Code to Ahrefs API to GEO slash AEO pass to Ship"
          >
            <defs>
              <marker
                id="arrow"
                viewBox="0 0 10 10"
                refX="9"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill="#111" />
              </marker>
            </defs>
            <g
              fill="none"
              stroke="#111"
              strokeWidth="1.25"
              fontFamily="'Source Serif Pro', Georgia, serif"
              fontSize="14"
            >
              <rect x="20" y="70" width="120" height="60" />
              <text x="80" y="95" textAnchor="middle" fill="#111">
                Brief
              </text>
              <text x="80" y="115" textAnchor="middle" fill="#5a5a5a" fontSize="11">
                keyword + angle
              </text>

              <rect x="170" y="70" width="140" height="60" />
              <text x="240" y="95" textAnchor="middle" fill="#111">
                Claude Code
              </text>
              <text x="240" y="115" textAnchor="middle" fill="#5a5a5a" fontSize="11">
                draft + review
              </text>

              <rect x="340" y="70" width="140" height="60" />
              <text x="410" y="95" textAnchor="middle" fill="#111">
                Ahrefs API
              </text>
              <text x="410" y="115" textAnchor="middle" fill="#5a5a5a" fontSize="11">
                gap check
              </text>

              <rect x="510" y="70" width="140" height="60" />
              <text x="580" y="95" textAnchor="middle" fill="#111">
                GEO / AEO
              </text>
              <text x="580" y="115" textAnchor="middle" fill="#5a5a5a" fontSize="11">
                LLM-surface pass
              </text>

              <rect x="680" y="70" width="60" height="60" />
              <text x="710" y="105" textAnchor="middle" fill="#111">
                Ship
              </text>

              <line x1="140" y1="100" x2="170" y2="100" markerEnd="url(#arrow)" />
              <line x1="310" y1="100" x2="340" y2="100" markerEnd="url(#arrow)" />
              <line x1="480" y1="100" x2="510" y2="100" markerEnd="url(#arrow)" />
              <line x1="650" y1="100" x2="680" y2="100" markerEnd="url(#arrow)" />
            </g>
            <text
              x="380"
              y="200"
              textAnchor="middle"
              fill="#5a5a5a"
              fontFamily="'Source Serif Pro', Georgia, serif"
              fontSize="12"
              fontStyle="italic"
            >
              Fig. 1 — The content pipeline, end to end.
            </text>
          </svg>
        </figure>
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
