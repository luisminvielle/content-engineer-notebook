export const metadata = {
  title: 'How I Run Claude Code as a Content Pipeline',
};

export default function Post() {
  return (
    <article className="story">
      <div className="byline">
        <span className="cat">Pipelines</span> · By Luis Minvielle · April 13, 2026
      </div>
      <h2 style={{ borderBottom: 'none', marginBottom: '18px' }}>
        How I Run Claude Code as a Content Pipeline
      </h2>
      <figure className="lede-figure">
        <svg
          viewBox="0 0 760 260"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Sketch of the rig: inputs feed Claude Code, which writes drafts, which go through an Ahrefs gap check and a GEO slash AEO pass before shipping"
        >
          <defs>
            <marker
              id="arrow2"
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
            fontSize="13"
          >
            <rect x="20" y="30" width="140" height="44" />
            <text x="90" y="57" textAnchor="middle" fill="#111">
              Keyword list
            </text>
            <rect x="20" y="90" width="140" height="44" />
            <text x="90" y="117" textAnchor="middle" fill="#111">
              Style guide
            </text>
            <rect x="20" y="150" width="140" height="44" />
            <text x="90" y="177" textAnchor="middle" fill="#111">
              Past drafts
            </text>

            <rect x="250" y="90" width="180" height="60" />
            <text x="340" y="118" textAnchor="middle" fill="#111">
              Claude Code
            </text>
            <text x="340" y="136" textAnchor="middle" fill="#5a5a5a" fontSize="11">
              draft + self-review loop
            </text>

            <rect x="490" y="30" width="180" height="44" />
            <text x="580" y="57" textAnchor="middle" fill="#111">
              Ahrefs gap check
            </text>

            <rect x="490" y="90" width="180" height="60" />
            <text x="580" y="118" textAnchor="middle" fill="#111">
              GEO / AEO pass
            </text>
            <text x="580" y="136" textAnchor="middle" fill="#5a5a5a" fontSize="11">
              LLM-surface rewrite
            </text>

            <rect x="490" y="165" width="180" height="44" />
            <text x="580" y="192" textAnchor="middle" fill="#111">
              CMS publish
            </text>

            <line x1="160" y1="52" x2="250" y2="112" markerEnd="url(#arrow2)" />
            <line x1="160" y1="112" x2="250" y2="120" markerEnd="url(#arrow2)" />
            <line x1="160" y1="172" x2="250" y2="128" markerEnd="url(#arrow2)" />

            <line x1="430" y1="108" x2="490" y2="52" markerEnd="url(#arrow2)" />
            <line x1="430" y1="120" x2="490" y2="120" markerEnd="url(#arrow2)" />
            <line x1="430" y1="132" x2="490" y2="187" markerEnd="url(#arrow2)" />
          </g>
          <text
            x="380"
            y="240"
            textAnchor="middle"
            fill="#5a5a5a"
            fontFamily="'Source Serif Pro', Georgia, serif"
            fontSize="12"
            fontStyle="italic"
          >
            Fig. 2 — The rig, sketched.
          </text>
        </svg>
      </figure>

      <div className="post-body">
        <p>
          The newsletter I write for Relocate.me reached 9,000 subscribers and
          540,000 monthly organic visits. I did not get there by drafting faster.
          I got there by building a small content pipeline around Claude Code
          and a handful of Python scripts, then running it every week with
          editorial discipline on top.
        </p>

        <p>
          This is a short tour of the rig. It is not a product. It is a set of
          files I keep in a repo and run from the terminal.
        </p>

        <h2>The four stages</h2>

        <h3>1. Gap finding</h3>
        <p>
          A Python script hits the Ahrefs API, pulls the keyword universe for
          the topic cluster I am working on, and cross-references against what
          has already been published on the site. The output is a ranked list of
          queries where the site has no coverage and the SERP has weak incumbents.
        </p>
        <pre><code>{`python gap_finder.py --domain relocate.me --cluster "moving-to-portugal"
# writes: gaps/2026-04-13-moving-to-portugal.csv`}</code></pre>

        <h3>2. Drafting</h3>
        <p>
          I open Claude Code in the repo and point it at the gap file plus a
          style sheet, plus three reference posts the reader trusts. The
          command I actually run looks like this:
        </p>
        <pre><code>{`claude-code draft \\
  --brief gaps/2026-04-13-moving-to-portugal.csv \\
  --style editorial/voice.md \\
  --references archive/portugal-*.md`}</code></pre>
        <p>
          The draft is rarely ready to publish. That is fine. It is ready to
          edit, which is the part I actually want to spend time on.
        </p>

        <h3>3. Technical review</h3>
        <p>
          A second pass, in a fresh session, asks Claude Code to act like the
          subject-matter expert. Is the visa process accurate? Does the tax
          table match the 2026 rules? This pass often catches things I did not
          even think to verify.
        </p>

        <h3>4. GEO/AEO pass</h3>
        <p>
          Before publish, one more pass rewrites headers and the first 200
          words so the piece answers the underlying question directly. The
          point is to get surfaced inside ChatGPT and other LLM tools, not only
          on Google. It usually works.
        </p>

        <h2>What I learned</h2>
        <p>
          The pipeline is half the job. The other half is still editorial
          judgement. What to drop, what to push, what to kill. A good content
          system does not remove that judgement. It removes the grunt work so
          the judgement has room to breathe.
        </p>

        <hr />

        <p>
          <em>
            Luis writes for Relocate.me, WeAreDevelopers, and the occasional
            music magazine. He is open to Content Engineer roles at developer
            tooling companies. Reach him at{' '}
            <a href="mailto:luisminvielle@gmail.com">luisminvielle@gmail.com</a>.
          </em>
        </p>
      </div>
    </article>
  );
}
