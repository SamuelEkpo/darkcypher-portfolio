import PortfolioEffects from "../components/PortfolioEffects";

/**
 * Homepage — the approved DarkCypher portfolio design (Okpala-inspired
 * layout) ported to Next.js. Static markup is server-rendered here;
 * interactive behaviours live in <PortfolioEffects />.
 */
export default function Home() {
  return (
    <>
      <header className="top" id="topbar">
        <div className="wrap top-in">
          <a className="brand" href="#top">
            Samuel Ekpo <span>(DarkCypher)</span>
          </a>
          <nav className="main" aria-label="Main">
            <a href="#adith" data-nav="adith">
              ADITH
            </a>
            <a href="#about" data-nav="about">
              About
            </a>
            <a href="#projects" data-nav="projects">
              Projects
            </a>
            <a href="#skills" data-nav="skills">
              Skills
            </a>
            <a href="#questions" data-nav="questions">
              Questions
            </a>
            <a href="#contact" data-nav="contact">
              Contact
            </a>
          </nav>
          <div className="top-right">
            <button
              className="theme-btn"
              id="themeBtn"
              type="button"
              aria-label="Toggle dark mode"
            >
              <i className="fa-solid fa-moon" id="themeIcon"></i>
              <span id="themeLabel">Dark</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <div className="wrap">
          {/* HERO */}
          <section className="hero">
            <div className="hero-grid">
              <div>
                <p className="badge-avail rise d1">
                  <span className="dot" aria-hidden="true"></span>Available for
                  projects
                </p>
                <p className="roles rise d1">
                  Co-founder of ADITH · CEO of Sterling Technologies
                </p>
                <h1 className="rise d2">Hi, I&rsquo;m Samuel.</h1>
                <p className="intro rise d3">
                  Most people know me as <em>DarkCypher</em>. I&rsquo;m a
                  Nigerian software engineer and technology entrepreneur. I
                  co-founded ADITH with Okpala Samuel and Paul Adamu, I lead
                  Sterling Technologies as CEO, and I&rsquo;m building
                  AetherMind, Skyline Air and Corvo AI while I study in
                  Calabar, Nigeria.
                </p>
                <div className="cta-row rise d4">
                  <a className="btn btn-acc" href="#adith">
                    Meet ADITH
                  </a>
                  <a className="btn btn-ghost" href="#contact">
                    Get in touch
                  </a>
                </div>
                <p className="currently rise d5">
                  <span className="dot" aria-hidden="true"></span>
                  <span>
                    <b>Currently:</b> rounding up Skyline Air for launch and
                    leading Sterling Technologies.
                  </span>
                </p>
              </div>
              <figure className="portrait rise d3">
                <div className="frame">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/portrait.webp"
                    alt="Portrait of Samuel Amos Ekpo in a lime-green traditional outfit, standing against a deep-navy studio backdrop"
                  />
                </div>
                <figcaption>
                  <b>Samuel Amos Ekpo</b> / DarkCypher
                </figcaption>
              </figure>
            </div>
          </section>

          {/* STATS */}
          <div className="stats" id="stats" aria-label="At a glance">
            <div className="stat">
              <p className="n">
                <span data-count="6">6</span>
              </p>
              <p className="l">Projects in the portfolio</p>
            </div>
            <div className="stat">
              <p className="n">
                <span data-count="3">3</span>
              </p>
              <p className="l">Companies under ADITH</p>
            </div>
            <div className="stat">
              <p className="n">
                <span data-count="2">2</span>
              </p>
              <p className="l">Live products you can visit today</p>
            </div>
            <div className="stat">
              <p className="n">
                <span data-count="8">8</span>
              </p>
              <p className="l">
                Skill areas across software, security, AI &amp; cloud
              </p>
            </div>
          </div>

          {/* ADITH */}
          <section className="adith" id="adith">
            <p className="kicker">ADITH, the parent company</p>
            <h2>
              <span className="y">A</span>dvancing{" "}
              <span className="y">D</span>igital <span className="y">I</span>
              nnovation <span className="y">T</span>hrough{" "}
              <span className="y">H</span>uman
            </h2>
            <p>
              <b>ADITH</b> is the parent company of three startups:{" "}
              <b>Sephry Tech</b>, <b>Sterling Technologies</b> and{" "}
              <b>Rizzbase</b>. It was founded by three people:{" "}
              <b>Okpala Samuel</b>, <b>Samuel Amos Ekpo</b> and{" "}
              <b>Paul Adamu</b>.
            </p>
            <p>Samuel Amos Ekpo is CEO of Sterling Technologies.</p>
          </section>

          {/* STERLING TECHNOLOGIES */}
          <section className="sterling" id="sterling">
            <p className="kicker">
              <i className="fa-solid fa-building"></i>Sterling Technologies ·
              his company
            </p>
            <h2>Technology That Moves Business Forward.</h2>
            <p className="lede">
              Sterling Technologies is an <b>online-first technology company</b>{" "}
              built on the belief that technology should create meaningful
              opportunities, solve practical problems, and help businesses move
              forward. It is founded and led by <b>Samuel Amos Ekpo</b>,
              Founder/CEO, and works through three connected pillars:
            </p>
            <div className="pillars">
              <div className="pillar">
                <i className="fa-solid fa-laptop-code"></i>
                <h3>Digital Solutions</h3>
                <p>
                  Technology services helping businesses establish, improve and
                  manage their digital presence and operations.
                </p>
              </div>
              <div className="pillar">
                <i className="fa-solid fa-users"></i>
                <h3>Sterling Professionals</h3>
                <p>
                  A remote professional network connecting clients with skilled
                  digital professionals.
                </p>
              </div>
              <div className="pillar">
                <i className="fa-solid fa-graduation-cap"></i>
                <h3>Sterling Tech Academy</h3>
                <p>
                  Online technology education and practical learning for the
                  next generation of builders.
                </p>
              </div>
            </div>
            <div className="sterling-foot">
              <span className="tag-pill">
                <i className="fa-solid fa-globe"></i>Online-first. Globally
                minded.
              </span>
              <a
                className="tag-pill"
                href="https://www.instagram.com/sterling_tech19"
                target="_blank"
                rel="noopener"
              >
                <i className="fa-brands fa-instagram"></i>@sterling_tech19
              </a>
              <span className="who">
                Founded &amp; led by <b>Samuel Amos Ekpo</b> — Founder/CEO
              </span>
            </div>
          </section>

          {/* 01 ABOUT */}
          <section className="row" id="about">
            <div className="side">
              <p className="num">01 &nbsp;·&nbsp; About</p>
              <h2>About</h2>
            </div>
            <div className="about-grid rv">
              <div className="about-text">
                <p>
                  I am Samuel Ekpo, known professionally as DarkCypher. I am a
                  software engineer and aspiring ethical hacker with a strong
                  interest in understanding how technology works and using that
                  knowledge to solve real-world problems.
                </p>
                <p>
                  My work spans software development, web technologies,
                  artificial intelligence, automation, computer networking and
                  cybersecurity — designing applications, developing backend
                  systems, integrating APIs, and making digital products more
                  useful and reliable.
                </p>
              </div>
              <dl className="facts">
                <div className="fact">
                  <dt>Full name</dt>
                  <dd>Samuel Amos Ekpo</dd>
                </div>
                <div className="fact">
                  <dt>Known as</dt>
                  <dd>DarkCypher</dd>
                </div>
                <div className="fact">
                  <dt>Based in</dt>
                  <dd>Calabar, Nigeria</dd>
                </div>
                <div className="fact">
                  <dt>Focus</dt>
                  <dd>
                    Software engineering, AI engineering, automation and
                    cybersecurity
                  </dd>
                </div>
                <div className="fact">
                  <dt>Co-founder of</dt>
                  <dd>ADITH (with Okpala Samuel and Paul Adamu)</dd>
                </div>
                <div className="fact">
                  <dt>Also leads</dt>
                  <dd>Sterling Technologies (CEO)</dd>
                </div>
              </dl>
            </div>
          </section>

          {/* 02 PROJECTS */}
          <section className="row" id="projects">
            <div className="side">
              <p className="num">02 &nbsp;·&nbsp; Projects</p>
              <h2>Projects</h2>
            </div>
            <div className="rv">
              <article className="proj">
                <span className="ptile">
                  <i className="fa-solid fa-brain"></i>
                </span>
                <h3>AetherMind</h3>
                <p>
                  An AI software-engineering platform with controlled
                  autonomy — Specialist Agents, an Engineering Lab, an SDK
                  &amp; Plugin Ecosystem and Voice Engineering, all live.
                  <a
                    className="chip live"
                    href="https://aethermind-site.onrender.com"
                    target="_blank"
                    rel="noopener"
                  >
                    <span className="cdot"></span>Live{" "}
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </p>
              </article>
              <article className="proj">
                <span className="ptile">
                  <i className="fa-solid fa-spider"></i>
                </span>
                <h3>Sterling Trade Bot</h3>
                <p>
                  An SEC insider-trading intelligence platform: Forms 3/4/5
                  filing ingestion, amendment supersession, ownership
                  tracking, cluster and pattern detection, animated
                  spider-web relationship graphs and AI filing Q&amp;A. It
                  observes and analyses filings only — it never places
                  trades.
                  <a
                    className="chip live"
                    href="https://insider-trades-crawler.onrender.com"
                    target="_blank"
                    rel="noopener"
                  >
                    <span className="cdot"></span>Live{" "}
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </p>
              </article>
              <article className="proj">
                <span className="ptile">
                  <i className="fa-solid fa-chart-line"></i>
                </span>
                <h3>Multi-Market Trading Platform</h3>
                <p>
                  A multi-market (crypto, stocks, forex) trading-intelligence
                  platform with an automatic trading agent: market-data
                  crawlers, a deterministic technical-analysis engine, a
                  Gemini AI advisory layer, an independent risk engine with
                  kill switch, backtesting and paper trading, broker-neutral
                  execution adapters and an MT5 bridge expert advisor.
                  Covered by 314 automated tests. Demo and paper trading
                  only — live trading is locked.
                  <a
                    className="chip live"
                    href="https://sterling-trading-web.onrender.com"
                    target="_blank"
                    rel="noopener"
                  >
                    <span className="cdot"></span>Live demo{" "}
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </p>
              </article>
              <article className="proj">
                <span className="ptile">
                  <i className="fa-solid fa-plane"></i>
                </span>
                <h3>Skyline Air</h3>
                <p>
                  A full airline booking and management system — flights,
                  bookings, ticketing, check-in and real online payments.
                  <a
                    className="chip live"
                    href="https://skyline-air-frontend.onrender.com"
                    target="_blank"
                    rel="noopener"
                  >
                    <span className="cdot"></span>Live{" "}
                    <i className="fa-solid fa-arrow-up-right-from-square"></i>
                  </a>
                </p>
              </article>
              <article className="proj">
                <span className="ptile">
                  <i className="fa-solid fa-crow"></i>
                </span>
                <h3>Corvo AI</h3>
                <p>
                  A business AI assistant built to help business owners and
                  content creators get more done.
                  <span className="chip">In development</span>
                </p>
              </article>
              <article className="proj">
                <span className="ptile">
                  <i className="fa-solid fa-shield-halved"></i>
                </span>
                <h3>SentinelDesk</h3>
                <p>
                  A defensive cybersecurity platform for monitoring authorised
                  assets, vulnerabilities and incidents.
                  <span className="chip">In development</span>
                </p>
              </article>
              <article className="proj">
                <span className="ptile">
                  <i className="fa-solid fa-diagram-project"></i>
                </span>
                <h3>FIOS Grid</h3>
                <p>
                  The FIOS Grid Digital Ecosystem — a full-stack platform
                  connecting clients with digital professionals, with FIOS Grid
                  Tech Academy for technology education.
                  <span className="chip">In development</span>
                </p>
              </article>
              <article className="proj">
                <span className="ptile">
                  <i className="fa-solid fa-calendar-check"></i>
                </span>
                <h3>BookSmart</h3>
                <p>
                  An appointment and scheduling SaaS for service businesses.
                  <span className="chip">In development</span>
                </p>
              </article>
            </div>
          </section>

          {/* SERVICES */}
          <section className="row" id="services">
            <div className="side">
              <p className="num">— &nbsp;·&nbsp; Services</p>
              <h2 className="tight">What I can build for you</h2>
            </div>
            <div className="rv">
              <div className="svc-grid">
                <article className="svc">
                  <span className="stile">
                    <i className="fa-solid fa-code"></i>
                  </span>
                  <h3>Software Engineering</h3>
                  <p>
                    Backend systems, APIs and platforms designed to be secure,
                    maintainable and ready to grow with your product.
                  </p>
                </article>
                <article className="svc">
                  <span className="stile">
                    <i className="fa-solid fa-globe"></i>
                  </span>
                  <h3>Web Development</h3>
                  <p>
                    Fast, responsive websites and web apps — from landing pages
                    to full business platforms — built with modern tooling.
                  </p>
                </article>
                <article className="svc">
                  <span className="stile">
                    <i className="fa-solid fa-shield-halved"></i>
                  </span>
                  <h3>Cybersecurity</h3>
                  <p>
                    Security reviews, secure API design and vulnerability
                    assessment — find weaknesses before attackers do.
                  </p>
                </article>
                <article className="svc">
                  <span className="stile">
                    <i className="fa-solid fa-robot"></i>
                  </span>
                  <h3>AI &amp; Automation</h3>
                  <p>
                    AI assistants, LLM-powered features and workflow automation
                    that save time and cut repetitive work.
                  </p>
                </article>
              </div>
              <div className="svc-cta">
                <p>Have something to build?</p>
                <a
                  className="btn btn-wa"
                  href="https://wa.me/2347078222486"
                  target="_blank"
                  rel="noopener"
                >
                  <i className="fa-brands fa-whatsapp"></i>Discuss a project
                </a>
              </div>
            </div>
          </section>

          {/* 03 SKILLS */}
          <section className="row" id="skills">
            <div className="side">
              <p className="num">03 &nbsp;·&nbsp; Skills</p>
              <h2>Skills and interests</h2>
            </div>
            <div className="rv">
              <div className="skills-grid">
                <div className="skill-col">
                  <h3>Software</h3>
                  <ul>
                    <li>
                      <i className="devicon-typescript-plain colored"></i>
                      TypeScript
                    </li>
                    <li>
                      <i className="devicon-react-original colored"></i>React
                      and Next.js
                    </li>
                    <li>
                      <i className="devicon-nodejs-plain colored"></i>Node.js
                    </li>
                    <li>
                      <i className="devicon-python-plain colored"></i>Python
                    </li>
                    <li>
                      <i className="devicon-postgresql-plain colored"></i>
                      PostgreSQL and Prisma
                    </li>
                    <li>
                      <i className="fa-solid fa-plug"></i>REST APIs
                    </li>
                    <li>
                      <i className="fa-solid fa-bolt"></i>FastAPI
                    </li>
                  </ul>
                </div>
                <div className="skill-col">
                  <h3>Security</h3>
                  <ul>
                    <li>
                      <i className="fa-solid fa-shield-halved"></i>Application
                      security
                    </li>
                    <li>
                      <i className="fa-solid fa-list-ol"></i>OWASP Top 10
                    </li>
                    <li>
                      <i className="fa-solid fa-lock"></i>Secure API design
                    </li>
                    <li>
                      <i className="fa-solid fa-key"></i>Authentication and
                      access control
                    </li>
                    <li>
                      <i className="fa-solid fa-magnifying-glass"></i>
                      Vulnerability assessment
                    </li>
                  </ul>
                </div>
                <div className="skill-col">
                  <h3>AI</h3>
                  <ul>
                    <li>
                      <i className="fa-solid fa-robot"></i>AI agents
                    </li>
                    <li>
                      <i className="fa-solid fa-brain"></i>LLM integration
                    </li>
                    <li>
                      <i className="fa-solid fa-layer-group"></i>RAG
                    </li>
                    <li>
                      <i className="fa-solid fa-link"></i>LangChain
                    </li>
                    <li>
                      <i className="fa-solid fa-gears"></i>Business automation
                    </li>
                    <li>
                      <i className="fa-solid fa-wand-magic-sparkles"></i>Gemini
                      API integration
                    </li>
                    <li>
                      <i className="fa-solid fa-compass"></i>AI advisory
                      systems
                    </li>
                  </ul>
                </div>
                <div className="skill-col">
                  <h3>Cloud</h3>
                  <ul>
                    <li>
                      <i className="fa-brands fa-aws"></i>AWS
                    </li>
                    <li>
                      <i className="devicon-azure-plain colored"></i>Azure
                    </li>
                    <li>
                      <i className="devicon-googlecloud-plain colored"></i>
                      Google Cloud
                    </li>
                    <li>
                      <i className="devicon-docker-plain colored"></i>Docker
                    </li>
                    <li>
                      <i className="fa-solid fa-code-branch"></i>CI/CD
                    </li>
                    <li>
                      <i className="fa-solid fa-cloud-arrow-up"></i>Vercel and
                      Render
                    </li>
                    <li>
                      <i className="fa-brands fa-cloudflare"></i>Cloudflare
                    </li>
                    <li>
                      <i className="fa-solid fa-stream"></i>Redis Streams
                    </li>
                  </ul>
                </div>
                <div className="skill-col">
                  <h3>Trading &amp; Market Data</h3>
                  <ul>
                    <li>
                      <i className="fa-solid fa-chart-line"></i>Algorithmic
                      trading systems
                    </li>
                    <li>
                      <i className="fa-solid fa-shield-halved"></i>Risk-engine
                      design
                    </li>
                    <li>
                      <i className="fa-solid fa-clock-rotate-left"></i>
                      Backtesting &amp; paper trading
                    </li>
                    <li>
                      <i className="fa-solid fa-robot"></i>MT5 / MQL5 expert
                      advisors
                    </li>
                    <li>
                      <i className="fa-solid fa-file-lines"></i>SEC EDGAR data
                      pipelines
                    </li>
                    <li>
                      <i className="fa-solid fa-database"></i>Market-data
                      engineering
                    </li>
                    <li>
                      <i className="fa-solid fa-wave-square"></i>PostgreSQL /
                      TimescaleDB
                    </li>
                  </ul>
                </div>
              </div>
              <p className="skills-note">
                These are working interests and tools, not a claim of mastery
                of every technology listed.
              </p>
            </div>
          </section>

          {/* MARQUEE */}
          <div className="marquee" aria-label="Core technologies">
            <div className="marquee-track">
              <div className="mq-group">
                <span>TypeScript</span>
                <span>React</span>
                <span>Next.js</span>
                <span>Node.js</span>
                <span>Python</span>
                <span>PostgreSQL</span>
                <span>Prisma</span>
                <span>LangChain</span>
                <span>Docker</span>
                <span>AWS</span>
                <span>Azure</span>
                <span>Google Cloud</span>
                <span>Cloudflare</span>
                <span>REST APIs</span>
                <span>FastAPI</span>
                <span>Gemini API</span>
                <span>MT5 / MQL5</span>
                <span>SEC EDGAR</span>
              </div>
              <div className="mq-group" aria-hidden="true">
                <span>TypeScript</span>
                <span>React</span>
                <span>Next.js</span>
                <span>Node.js</span>
                <span>Python</span>
                <span>PostgreSQL</span>
                <span>Prisma</span>
                <span>LangChain</span>
                <span>Docker</span>
                <span>AWS</span>
                <span>Azure</span>
                <span>Google Cloud</span>
                <span>Cloudflare</span>
                <span>REST APIs</span>
                <span>FastAPI</span>
                <span>Gemini API</span>
                <span>MT5 / MQL5</span>
                <span>SEC EDGAR</span>
              </div>
            </div>
          </div>

          {/* 04 MISSION */}
          <section className="row" id="mission">
            <div className="side">
              <p className="num">04 &nbsp;·&nbsp; Mission</p>
              <h2>Mission</h2>
            </div>
            <div className="rv">
              <p className="mission-lede">
                To build useful technology platforms through purposeful
                engineering — and contribute to a safer, more innovative
                digital world.
              </p>
              <div className="goal">
                <h3>Goal</h3>
                <p>
                  Grow Sterling Technologies into a globally competitive
                  technology company.
                </p>
              </div>
              <div className="goal">
                <h3>Goal</h3>
                <p>Ship AI-powered products through AetherMind and Corvo AI.</p>
              </div>
              <div className="goal">
                <h3>Goal</h3>
                <p>
                  Become a highly skilled software engineer and ethical hacker.
                </p>
              </div>
              <div className="goal">
                <h3>Long term</h3>
                <p>
                  Build an ecosystem where digital solutions, professional
                  talent and technology education reinforce each other —
                  Sterling&rsquo;s three pillars: Digital Solutions, Sterling
                  Professionals and Sterling Tech Academy.
                </p>
              </div>
            </div>
          </section>

          {/* 05 QUESTIONS */}
          <section className="row" id="questions">
            <div className="side">
              <p className="num">05 &nbsp;·&nbsp; Questions</p>
              <h2 className="tight">Questions people ask</h2>
            </div>
            <div className="rv">
              <div className="qa open">
                <button
                  className="qa-head"
                  type="button"
                  aria-expanded="true"
                >
                  <span className="q">Who is Samuel Ekpo?</span>
                  <span className="chev">
                    <i className="fa-solid fa-chevron-down"></i>
                  </span>
                </button>
                <div className="qa-panel">
                  <div>
                    <p>
                      Samuel Amos Ekpo, known as DarkCypher, is a Nigerian
                      software engineer and technology entrepreneur,
                      co-founder of ADITH and CEO of Sterling Technologies.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <button
                  className="qa-head"
                  type="button"
                  aria-expanded="false"
                >
                  <span className="q">What is ADITH?</span>
                  <span className="chev">
                    <i className="fa-solid fa-chevron-down"></i>
                  </span>
                </button>
                <div className="qa-panel">
                  <div>
                    <p>
                      ADITH stands for Advancing Digital Innovation Through
                      Human. It is the parent company of Sephry Tech, Sterling
                      Technologies and Rizzbase, founded by Okpala Samuel,
                      Samuel Amos Ekpo and Paul Adamu.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <button
                  className="qa-head"
                  type="button"
                  aria-expanded="false"
                >
                  <span className="q">Who is DarkCypher?</span>
                  <span className="chev">
                    <i className="fa-solid fa-chevron-down"></i>
                  </span>
                </button>
                <div className="qa-panel">
                  <div>
                    <p>
                      DarkCypher is his professional brand name as a software
                      engineer and aspiring ethical hacker.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <button
                  className="qa-head"
                  type="button"
                  aria-expanded="false"
                >
                  <span className="q">What is he building?</span>
                  <span className="chev">
                    <i className="fa-solid fa-chevron-down"></i>
                  </span>
                </button>
                <div className="qa-panel">
                  <div>
                    <p>
                      AetherMind, Skyline Air, Corvo AI, SentinelDesk, FIOS
                      Grid and BookSmart.
                    </p>
                  </div>
                </div>
              </div>
              <div className="qa">
                <button
                  className="qa-head"
                  type="button"
                  aria-expanded="false"
                >
                  <span className="q">Where is he based?</span>
                  <span className="chev">
                    <i className="fa-solid fa-chevron-down"></i>
                  </span>
                </button>
                <div className="qa-panel">
                  <div>
                    <p>
                      Calabar, Cross River State, Nigeria — working online-first
                      with a global outlook.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 06 CONTACT */}
          <section className="contact" id="contact">
            <p className="num">06 &nbsp;·&nbsp; Contact</p>
            <h2>Contact</h2>
            <h2 className="hello disp">Say hello</h2>
            <a className="mail" href="mailto:samueljackie157@gmail.com">
              <i className="fa-solid fa-envelope"></i>
              samueljackie157@gmail.com
            </a>
            <div className="socials">
              <a
                href="https://github.com/SamuelEkpo"
                target="_blank"
                rel="noopener"
              >
                <i className="fa-brands fa-github"></i>GitHub
              </a>
              <a
                href="https://x.com/Sterling_Tech19"
                target="_blank"
                rel="noopener"
              >
                <i className="fa-brands fa-x-twitter"></i>X
              </a>
              <a
                href="https://www.instagram.com/sterling_tech19"
                target="_blank"
                rel="noopener"
              >
                <i className="fa-brands fa-instagram"></i>Instagram
              </a>
              <a
                href="https://wa.me/2347078222486"
                target="_blank"
                rel="noopener"
              >
                <i className="fa-brands fa-whatsapp"></i>WhatsApp
              </a>
            </div>
          </section>
        </div>
      </main>

      <footer>
        <div className="wrap foot-in">
          <div className="foot-top">
            <div>
              <p className="foot-brand">Samuel Ekpo — DarkCypher</p>
              <p className="foot-tag">
                Co-founder of ADITH · CEO of Sterling Technologies. Building
                software in Nigeria.
              </p>
              <a
                className="foot-mail"
                href="mailto:samueljackie157@gmail.com"
              >
                samueljackie157@gmail.com
              </a>
            </div>
            <nav className="foot" aria-label="Footer">
              <a href="#adith">ADITH</a>
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
              <a href="#skills">Skills</a>
              <a href="#questions">Questions</a>
              <a href="#contact">Contact</a>
            </nav>
          </div>
          <div className="foot-bot">
            <span>© 2026 Samuel Amos Ekpo. All rights reserved.</span>
            <span>Built with intent in Calabar, Nigeria</span>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </footer>

      <button
        className="to-top"
        id="toTop"
        type="button"
        aria-label="Back to top"
      >
        <i className="fa-solid fa-arrow-up"></i>
      </button>

      <PortfolioEffects />
    </>
  );
}
