export const metadata = {
  title: 'Colophon — The Content Engineering Notebook',
};

export default function Colophon() {
  return (
    <article className="story">
      <div className="byline">
        <span className="cat">Colophon</span> · By Luis Minvielle
      </div>
      <h2 style={{ borderBottom: 'none', marginBottom: '18px' }}>
        Colophon &amp; Acknowledgments
      </h2>

      <div className="post-body">
        <p>
          This site is a small Next.js 15 project, written in TypeScript, built
          with the App Router and static export, and deployed on GitHub Pages.
          No JavaScript frameworks above Next, no CSS libraries, no animations.
          The layout is set in Source Serif Pro with Courier Prime for code.
          The goal was a proof of concept the author could ship in a weekend.
        </p>

        <p>
          I built this site as part of a job application for the Content
          Engineer role at Vercel. The role description reads like my working
          life for the last three years: technical writing, content systems,
          and the agent workflows that ship them. The only gap on my CV was
          explicit TypeScript and Next.js experience. I am closing the gap in
          public.
        </p>

        <h2>About the author</h2>
        <p>
          Luis Minvielle is a technical writer who codes. He ships long-form
          content for developer audiences at WeAreDevelopers, Relocate.me, and
          TalentHR.io, and has written for Pitchfork, Bandcamp Daily, and No
          Depression on the music side of his life. He runs Claude Code daily,
          writes Python for SEO workflows, and keeps a few Node.js side
          projects alive.
        </p>

        <h2>A note on Ger&auml;t</h2>
        <p>
          Before the writing career settled in, I was the founding product
          engineer at{' '}
          <a
            href="https://www.crunchbase.com/organization/gerat"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ger&auml;t
          </a>
          , a small IoT security startup. I shipped the full Node.js and
          Express backend for the first production version: Socket.io for
          real-time status, MongoDB Atlas for the device registry, Heroku for
          deploys, and C++ firmware on Arduino microcontrollers on the device
          side. We ran twenty-plus concurrent devices live. I also handled the
          go-to-market, which taught me why the engineers on the other end of
          a sales call do not trust marketing content by default. Most of what
          I believe about writing for developers comes from that two-year
          stretch.
        </p>

        <p>
          That job ended in 2018 and the company wound down a few years later,
          but the engineering instinct it left behind shows up in everything I
          write. The readers I care about are the readers who will run the
          code. Ger&auml;t taught me why.
        </p>

        <h2>Repository</h2>
        <p>
          Source for this site lives at{' '}
          <a href="https://github.com/luisminvielle/content-engineer-notebook">
            github.com/luisminvielle/content-engineer-notebook
          </a>
          . Pull requests welcome, typo reports doubly welcome.
        </p>

        <hr />

        <p>
          <em>
            Contact:{' '}
            <a href="mailto:luisminvielle@gmail.com">luisminvielle@gmail.com</a>{' '}
            ·{' '}
            <a href="https://linkedin.com/in/luisminv">linkedin.com/in/luisminv</a>
          </em>
        </p>
      </div>
    </article>
  );
}
