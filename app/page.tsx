const commitments = [
  {
    number: "01",
    title: "BUILD A STARTUP",
    time: "6–7H / DAY",
    detail:
      "Technical execution first. Learn startup management by doing the uncomfortable, real thing.",
    color: "pink",
  },
  {
    number: "02",
    title: "EARN THE DEGREE",
    time: "8H / WEEK",
    detail:
      "BS in Data Science and Programming at IIT Madras. Mostly protected weekend time.",
    color: "blue",
  },
  {
    number: "03",
    title: "STAY CURIOUS",
    time: "3–4H / MONTH",
    detail:
      "Small side projects for learning—not another excuse to abandon the main thing.",
    color: "yellow",
  },
];

const timeBlocks = [
  { duration: "25", unit: "MIN", label: "START", use: "When resistance is winning." },
  { duration: "50", unit: "MIN", label: "FOCUS", use: "Study, testing and routine work." },
  { duration: "90", unit: "MIN", label: "DEEP", use: "Building and difficult problems." },
];

const targets = [
  "Finish Deep Learning syllabus through Week 4",
  "Complete final testing of the app",
  "Sync the mobile app and web app",
  "Log the first honest focused-work blocks",
];

export default function Home() {
  return (
    <main>
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Ayushman, home">
          AYUSHMAN<span className="wordmark-dot">●</span>
        </a>
        <div className="nav-links">
          <a href="#now">NOW</a>
          <a href="#experiment">EXPERIMENT</a>
          <a href="#proof">PROOF</a>
        </div>
        <span className="live-pill"><span aria-hidden="true">●</span> BASELINE LIVE</span>
      </nav>

      <section className="hero" id="top">
        <div className="hero-kicker">
          <span>PERSONAL R&amp;D LOG</span>
          <span>EST. 01.08.2026</span>
        </div>
        <h1>
          ASPIRING
          <span className="hero-line-two">TO BE A</span>
          <span className="human-highlight">HUMAN.</span>
        </h1>
        <div className="hero-bottom">
          <p className="hero-description">
            A public record of what I&apos;m attempting, what I&apos;m producing,
            and whether it&apos;s actually working.
          </p>
          <div className="hero-stamp" aria-label="No highlight reel">
            NO<br />HIGHLIGHT<br />REEL
          </div>
        </div>
      </section>

      <div className="ticker" aria-label="Site principles">
        <div className="ticker-track">
          <span>PROVE IT, DON&apos;T CLAIM IT ✦</span>
          <span>OUTPUT OVER INTENT ✦</span>
          <span>CLARITY THROUGH ACTION ✦</span>
          <span>FAILURES STAY VISIBLE ✦</span>
          <span aria-hidden="true">PROVE IT, DON&apos;T CLAIM IT ✦</span>
          <span aria-hidden="true">OUTPUT OVER INTENT ✦</span>
        </div>
      </div>

      <section className="section current-section" id="now">
        <div className="section-heading">
          <p className="eyebrow">01 / CURRENT REALITY</p>
          <h2>WHAT GETS MY TIME.</h2>
          <p className="section-note">Direction before diversification.</p>
        </div>

        <div className="commitment-grid">
          {commitments.map((item) => (
            <article className={`commitment-card ${item.color}`} key={item.number}>
              <div className="card-topline">
                <span>{item.number}</span>
                <span>{item.time}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>

        <div className="life-strip">
          <span className="life-label">OFF-SCREEN LIFE</span>
          <span className="life-item">GYM ↗</span>
          <span className="life-item">FLUTE ↗</span>
          <span className="life-copy">Not every meaningful thing needs a KPI.</span>
        </div>
      </section>

      <section className="section experiment-section" id="experiment">
        <div className="section-heading inverse-heading">
          <p className="eyebrow">02 / ACTIVE EXPERIMENT</p>
          <h2>CAN I BUILD A MARKETPLACE THAT WORKS?</h2>
        </div>

        <div className="experiment-layout">
          <article className="experiment-brief">
            <div className="status-row">
              <span className="status-badge">● ACTIVE</span>
              <time dateTime="2026-08-01">STARTED AUG 01, 2026</time>
            </div>
            <p className="experiment-lead">
              I wanted to try a startup precisely because it sits outside my
              comfort zone. The hypothesis is still being tested.
            </p>
            <div className="experiment-facts">
              <div>
                <span>HONEST STATUS</span>
                <strong>Moving slower than intended.</strong>
              </div>
              <div>
                <span>BOTTLENECK</span>
                <strong>Distraction + inconsistent discipline.</strong>
              </div>
              <div>
                <span>NEXT MOVE</span>
                <strong>Finish testing. Sync web + app. Ship.</strong>
              </div>
            </div>
          </article>

          <aside className="week-card">
            <p className="week-label">THIS WEEKEND</p>
            <h3>AUG 01—02</h3>
            <ol>
              {targets.map((target, index) => (
                <li key={target}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {target}
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section className="section tracking-section">
        <div className="section-heading">
          <p className="eyebrow">03 / THE MEASUREMENT</p>
          <h2>FOCUSED TIME, NOT FAKE BUSY.</h2>
          <p className="section-note">Breaks don&apos;t count. Outputs do.</p>
        </div>

        <div className="baseline-banner">
          <span className="baseline-zero">0H</span>
          <div>
            <strong>VERIFIED FOCUS TIME</strong>
            <p>Tracking begins today. No reconstructed history.</p>
          </div>
          <time dateTime="2026-08-01">BASELINE / AUG 01</time>
        </div>

        <div className="time-grid">
          {timeBlocks.map((block) => (
            <article className="time-card" key={block.duration}>
              <div className="time-number">
                {block.duration}<span>{block.unit}</span>
              </div>
              <h3>{block.label}</h3>
              <p>{block.use}</p>
            </article>
          ))}
        </div>
        <p className="log-format">
          <span>THE LOG:</span> CATEGORY → MINUTES → CONCRETE OUTPUT
        </p>
      </section>

      <section className="section proof-section" id="proof">
        <div className="proof-title-row">
          <div className="section-heading">
            <p className="eyebrow">04 / RECEIPTS</p>
            <h2>PROOF OR IT<br />DIDN&apos;T HAPPEN.</h2>
          </div>
          <div className="proof-arrow" aria-hidden="true">↘</div>
        </div>

        <div className="proof-grid">
          <div className="proof-card">
            <span>PROJECT</span>
            <strong>DEMO VIDEO</strong>
            <em>COMING AFTER SHIP</em>
          </div>
          <div className="proof-card">
            <span>CLIENT</span>
            <strong>TESTIMONIAL</strong>
            <em>AWAITING EVIDENCE</em>
          </div>
          <div className="proof-card">
            <span>APPLICATION</span>
            <strong>LIVE LINK</strong>
            <em>AWAITING EVIDENCE</em>
          </div>
          <div className="proof-card failure-card">
            <span>FAILURE</span>
            <strong>PUBLIC NOTE</strong>
            <em>WILL NOT BE DELETED</em>
          </div>
        </div>
      </section>

      <footer>
        <div>
          <p>BUILT IN PUBLIC.<br />UPDATED WEEKLY.</p>
          <span>LAST UPDATED <time dateTime="2026-08-01">01 AUG 2026</time></span>
        </div>
        <a href="#top">BACK TO REALITY ↑</a>
      </footer>
    </main>
  );
}
