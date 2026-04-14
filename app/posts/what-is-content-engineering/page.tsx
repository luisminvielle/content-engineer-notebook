export const metadata = {
  title: 'What "Content Engineering" Actually Means',
};

export default function Post() {
  return (
    <article className="story">
      <div className="byline">
        <span className="cat">Essay</span> · By Luis Minvielle · April 13, 2026
      </div>
      <h2 style={{ borderBottom: 'none', marginBottom: '18px' }}>
        What &ldquo;Content Engineering&rdquo; Actually Means
      </h2>

      <div className="post-body">
        <p>
          The title is new. The work is not. A content engineer is a technical
          writer who treats content as a system instead of a deliverable. The
          pieces are familiar: long-form writing for a technical audience, a
          real editorial voice, and the code that moves drafts through the
          pipeline without bleeding the writer dry.
        </p>

        <h2>Three honest tests</h2>
        <p>
          If you want to know whether a role is content engineering or just
          rebranded tech writing, ask three questions.
        </p>

        <h3>One. Does the candidate ship code?</h3>
        <p>
          Not <em>read</em> code. Ship it. Python scripts that hit an API, a
          small Node.js service that polls a CMS, a Claude Code recipe that
          turns a CSV into twenty drafts. The test is whether the writer can
          close a loop without filing a ticket.
        </p>

        <h3>Two. Does the role own the pipeline?</h3>
        <p>
          If drafting, review, publishing, and measurement live in four
          different teams, then the content person is a writer, not an
          engineer. A content engineer owns at least three of those four, and
          has the authority to change the tooling when it gets in the way.
        </p>

        <h3>Three. Are engineers the readers?</h3>
        <p>
          The hardest audience to earn is the one that will run your code
          examples. If the readership is engineers, the writer has to know
          enough to be wrong in public and recover. That is a different skill
          from marketing copywriting, and it is the one that makes the title
          mean something.
        </p>

        <h2>One honest confession</h2>
        <p>
          The part of the job a content pipeline cannot do is editorial
          judgement. What to drop, what to push, what to kill, what to hold
          for next quarter. An agent can draft, review, and optimize. A
          writer still has to decide whether the piece is worth anyone&rsquo;s
          attention. That part has not been automated, and it is the part I
          enjoy most.
        </p>

        <hr />

        <p>
          <em>
            Published as part of a Next.js sample repo built in one weekend
            for a Vercel job application. The code is public. The opinions are
            stronger than the prototype deserves.
          </em>
        </p>
      </div>
    </article>
  );
}
