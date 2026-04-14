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
      <div className="story-image">[ figure: the rig, sketched ]</div>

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
