import React, { useMemo, useRef, useState } from 'react';
import Footer from '../components/Footer';
import './workshops.css';

const FIRM_LOGOS = [
  { src: '/assets/training/logos/apax.png', alt: 'Apax', height: 30 },
  { src: '/assets/training/logos/ey-parthenon.png', alt: 'EY Parthenon', height: 38 },
  { src: '/assets/training/logos/kpmg.png', alt: 'KPMG', height: 38 },
  { src: '/assets/training/logos/bain.png', alt: 'Bain & Company', height: 32 },
  { src: '/assets/training/logos/pwc.png', alt: 'PwC', height: 40 },
  { src: '/assets/training/logos/baker-tilly.png', alt: 'Baker Tilly', height: 34 },
  { src: '/assets/training/logos/cbre-im.png', alt: 'CBRE Investment Management', height: 24 },
  { src: '/assets/training/logos/rivean-capital.png', alt: 'Rivean Capital', height: 38 },
  { src: '/assets/training/logos/fremman-capital.png', alt: 'Fremman Capital', height: 28 },
  { src: '/assets/training/logos/carlson.png', alt: 'Carlson Private Capital Partners', height: 32 },
  { src: '/assets/training/logos/noro-moseley.png', alt: 'Noro-Moseley Partners', height: 38 },
  { src: '/assets/training/logos/serendipia.png', alt: 'Serendipia Capital Partners', height: 36 },
  { src: '/assets/training/logos/quore-capital.png', alt: 'Quore Capital', height: 36 },
  { src: '/assets/training/logos/itaca.png', alt: 'Itaca', height: 28 },
  { src: '/assets/training/logos/integrity360.png', alt: 'Integrity360', height: 32 },
  { src: '/assets/training/logos/inl.png', alt: 'INL Asset Management', height: 34 },
  { src: '/assets/training/logos/prelude.png', alt: 'Prelude Growth Partners', height: 22 },
];

const BUY_SIDE_END_TO_END = [
  {
    title: 'PE End to End Automation',
    desc: 'An agent workspace covering sourcing, screening, commercial diligence and IC prep.',
    href: 'https://pedealflowworkshop.zite.so',
    dates: [
      { dt: '2027-01-12', label: '12 Jan 2027' },
      { dt: '2027-02-02', label: '2 Feb 2027' },
    ],
  },
  {
    title: 'VC End to End Automation',
    desc: 'From inbound deck triage through IC memo to portfolio monitoring.',
    href: 'https://vcdealflowworkshop.zite.so',
    tbcLabel: 'New dates coming soon',
  },
  {
    title: 'Search Fund and ETA Engine',
    desc: 'A sourced target list and a diligence pack built around owner dependence.',
    href: 'https://commercialdd.fillout.com/searchfund',
    dates: [
      { dt: '2027-01-18', label: '18 Jan 2027' },
      { dt: '2027-02-16', label: '16 Feb 2027' },
    ],
  },
  {
    title: 'Private Credit Underwriting Engine',
    desc: 'An underwriting memo and a live covenant tracker.',
    href: 'https://commercialdd.fillout.com/pvtcredit',
    dates: [{ dt: '2027-01-13', label: '13 Jan 2027' }],
  },
  {
    title: 'Healthcare PE DD Automation',
    desc: 'A healthcare IT platform deal, walked from CIM through IC memo.',
    href: 'https://healthcarepe.zite.so',
    tbcLabel: 'Date to be confirmed',
  },
];

const BUY_SIDE_INDIVIDUAL = [
  {
    title: 'Commercial Due Diligence',
    desc: 'Three workflows to run a full commercial DD on a target company.',
    href: 'https://commercialdd.fillout.com/cdd',
    dates: [
      { dt: '2027-01-07', label: '7 Jan 2027' },
      { dt: '2027-02-15', label: '15 Feb 2027' },
    ],
  },
  {
    title: 'Financial Due Diligence',
    desc: 'A structured financial DD, a populated LBO model and a partner-ready email.',
    href: 'https://commercialdd.fillout.com/financialdd',
    dates: [
      { dt: '2027-01-14', label: '14 Jan 2027' },
      { dt: '2027-02-09', label: '9 Feb 2027' },
    ],
  },
  {
    title: 'Tax DD',
    desc: 'Cross-border tax diligence and management-company tax.',
    href: 'https://commercialdd.fillout.com/tax',
    dates: [{ dt: '2026-12-29', label: '29 Dec 2026' }],
  },
  {
    title: 'Management DD',
    desc: 'Details to follow when registration opens.',
    tbcLabel: 'Date to be confirmed',
  },
  {
    title: 'CIM Screening & Analysis',
    desc: 'Screen and score deals live during the session.',
    href: 'https://commercialdd.fillout.com/cim',
    tbcLabel: 'Date to be confirmed',
  },
  {
    title: 'IC Memo',
    desc: 'A structured IC memo draft and a management assessment against your criteria.',
    href: 'https://commercialdd.fillout.com/icmemoregistration',
    dates: [{ dt: '2027-02-17', label: '17 Feb 2027' }],
  },
  {
    title: 'Portfolio Monitoring',
    desc: 'Portfolio monitoring and LP reporting, set up from scratch.',
    href: 'https://commercialdd.fillout.com/portfolio',
    dates: [{ dt: '2027-01-05', label: '5 Jan 2027' }],
  },
  {
    title: 'Roll-Up and Platform Engine',
    desc: 'A standard add-on profile, synergy case and integration risk read.',
    href: 'https://commercialdd.fillout.com/rollup',
    dates: [{ dt: '2027-01-25', label: '25 Jan 2027' }],
  },
  {
    title: 'LP Stake Pricing Engine',
    desc: 'A defensible price range and a buyer-ready data pack.',
    href: 'https://commercialdd.fillout.com/lpstake',
    dates: [{ dt: '2026-12-30', label: '30 Dec 2026' }],
  },
];

const SELL_SIDE_WORKSHOPS = [
  {
    title: 'Exit Readiness & Preparation',
    desc: 'Exit preparation from six months out to management presentations.',
    href: 'https://commercialdd.fillout.com/exitprep',
    dates: [{ dt: '2027-02-25', label: '25 Feb 2027' }],
  },
  {
    title: 'IB Pitchbook and CIM Engine',
    desc: 'A first-draft pitchbook on your own template, with every number sourced.',
    href: 'https://commercialdd.fillout.com/ibpitch',
    dates: [{ dt: '2027-01-27', label: '27 Jan 2027' }],
  },
  {
    title: 'Continuation Vehicle Prep Engine',
    desc: 'A re-underwriting memo, conflicts register and LP disclosure outline.',
    href: 'https://commercialdd.fillout.com/continuationvehicleprep',
    dates: [{ dt: '2026-12-31', label: '31 Dec 2026' }],
  },
  {
    title: 'Sale-Leaseback Engine',
    desc: 'Source, value and underwrite owner-occupied property deals.',
    href: 'https://commercialdd.fillout.com/sale-leasback',
    dates: [{ dt: '2027-02-03', label: '3 Feb 2027' }],
  },
  {
    title: 'VC Exit and Buyer Surfacing',
    desc: 'A ranked, sourced buyer shortlist with an approach order.',
    href: 'https://commercialdd.fillout.com/vcext',
    dates: [{ dt: '2027-01-11', label: '11 Jan 2027' }],
  },
  {
    title: 'Sell-side Buyer Universe',
    desc: 'A tiered buyer list with an outreach order for your mandate.',
    href: 'https://commercialdd.fillout.com/sell-sidebuyeruniverse',
    dates: [{ dt: '2027-02-23', label: '23 Feb 2027' }],
  },
];

const HEDGE_OTHER_WORKSHOPS = [
  {
    title: 'Hedge Fund Thesis Engine',
    desc: 'A conviction read with the bear case built against it.',
    href: 'https://commercialdd.fillout.com/hedgefund',
    dates: [{ dt: '2027-02-24', label: '24 Feb 2027' }],
  },
  {
    title: 'Wall Street AI Agents',
    desc: 'Diligence, DCF, investment memo and research workflows in four prompts.',
    href: 'https://wallstreet.zite.so',
    tbcLabel: 'Date to be confirmed',
  },
  {
    title: 'Fund CFO Quarter-Close Engine',
    desc: 'Details to follow when registration opens.',
    tbcLabel: 'Date to be confirmed',
  },
  {
    title: 'Fundraising Intelligence',
    desc: 'Investor contacts and an automated outreach system, built live.',
    href: 'https://fundtracker.zite.so',
    tbcLabel: 'Date to be confirmed',
  },
  {
    title: 'Claude Legal Module Workshop',
    desc: 'Details to follow when registration opens.',
    tbcLabel: 'Date to be confirmed',
  },
];

const TOOLKIT_ITEMS = [
  { title: 'Claude root files', desc: 'CLAUDE.md, skill files and scoring rubrics to download.' },
  { title: 'Video tutorials', desc: 'Recorded walkthroughs your analysts can follow without an instructor.' },
  { title: 'Prompt library', desc: 'Prompts for CDD, IC memos, CIM screening and LBO models, organised by workflow.' },
  { title: 'Deal documents', desc: 'Redacted CIMs, IC memos and management presentations to practise on.' },
];

const ALUMNI_LIST = [
  { img: 'eleanor.jpg', name: 'Eleanor Doody', company: 'Cameron Barney Herbst Hilgenfeldt (CBHH)', role: 'Director' },
  { img: 'felix.jpg', name: 'Felix Frick', company: 'UniCredit', role: 'Investment Banking' },
  { img: 'maria.jpg', name: 'Maria Melamed', company: 'Arjun Infrastructure Partners', role: 'Investment Professional' },
  { img: 'jash.jpg', name: 'Jash Rughani', company: 'Trafigura', role: 'Power and Renewables' },
  { img: 'rich.jpg', name: 'Rich Phillips', company: 'Blue River Financial Group', role: 'Chief Operating Officer' },
  { img: 'luka.jpg', name: 'Luka Dinic', company: 'RCL Partners', role: 'Investment Associate' },
  { img: 'leigh.jpg', name: 'Leigh Lommen', company: 'Winterfell Investments', role: 'Partner' },
  { img: 'mark.jpg', name: 'Mark Bernstein ACA', company: 'Diligentsia', role: 'Founder' },
  { img: 'saloni.jpg', name: 'Saloni Gupta', company: 'PE Front Office Solution', role: 'Associate Director' },
  { img: 'jurgen.jpg', name: 'Jürgen Donath', company: 'FAI Group', role: 'Advisor and Investor' },
  { img: 'catherine.jpg', name: 'Catherine Fiddes', role: 'Private Equity and Venture Capital Professional' },
  { img: 'thomas-b.jpg', name: 'Thomas Bergenthuin', role: 'Renewable Energy and Finance, ex-Anglo, ex-McKinsey' },
  { img: 'umair.jpg', name: 'Umair Tariq', role: 'CEO, Private Markets and Islamic Finance, CFA Charterholder' },
  { img: 'rand.jpg', name: 'Rand Ayoub', role: 'CFA, Investment and Corporate Finance' },
  { img: 'fraser.jpg', name: 'Fraser Mckie', role: 'General Counsel, Independent NED' },
  { img: 'lennart.jpg', name: 'Lennart Werner', role: 'SME Investor' },
  { img: 'mohammed.jpg', name: 'Mohammed Irfan Siddiqui', role: 'Corporate Finance Advisory' },
  { img: 'soham.jpg', name: 'Soham B.', role: 'Finance and Strategy Professional' },
  { img: 'dyanand.jpg', name: 'Dyanand (Sean) Bhola', role: 'Business Development' },
];

const REVIEWS_LIST = [
  { img: 'albert.jpg', quote: 'Thank you Abdullah, and also thank you Ayub for the insightful presentation.', name: 'Albert So', company: 'RSM Hong Kong', role: 'Partner, Transaction Advisory', via: 'via Email' },
  { img: 'lucia.jpg', quote: 'Diff bits were quite useful! Especially on the DD part.', name: 'Lucia Rodriguez Lacasa', company: 'AlbionVC', role: 'Investor, London', via: 'via LinkedIn' },
  { img: 'geoff.jpg', quote: 'Thank you for the excellent webinar this morning.', name: 'Geoff Heath', company: 'BarronKent', role: 'GovTech Investor, California', via: 'via LinkedIn' },
  { img: 'saloni.jpg', quote: 'It was a really insightful session. Thanks for organizing the same and sharing insights in the Deal Workflows.', name: 'Saloni Gupta', company: 'PE Front Office Solution', role: 'Associate Director, Product and Key Accounts', via: 'via LinkedIn' },
  { img: 'mauricio.jpg', quote: 'I attended your workshop last Friday and found it very insightful.', name: 'Mauricio Bisker Finkelstein', company: 'Anjos do Brasil', role: 'Startup Analyst, São Paulo', via: 'via LinkedIn' },
  { img: 'thomas.jpg', quote: 'I found the demonstration of the workflow you set up in Claude very impressive.', name: 'Thomas Strahm', company: 'American Gelbvieh Association', role: 'Commercial Marketing, Kansas', via: 'via LinkedIn' },
  { img: 'lukas.jpg', quote: 'Excellent workshop to get started with Claude CoWork on the topic of deal sourcing and deal evaluation. No Claude CoWork experience required.', name: 'Lukas Gerdon', company: 'WHU', role: 'Entrepreneurship through acquisition, Germany', via: 'via Email' },
  { img: 'mark.jpg', quote: 'Enjoyed your presentation yesterday…', name: 'Mark Bernstein ACA', company: 'Diligentsia', role: 'Founder and CEO, United Kingdom', via: 'via Email' },
  { img: 'lennart.jpg', quote: 'Thanks a lot for the really helpful session! Despite it being just 1h, you provided all necessary basics including templates to go from here.', name: 'Lennart Werner', role: 'SME investor, Hamburg', via: 'via Email' },
];

function getTodayIso() {
  const n = new Date();
  const p = (x) => String(x).padStart(2, '0');
  return `${n.getFullYear()}-${p(n.getMonth() + 1)}-${p(n.getDate())}`;
}

function WorkshopRow({ item, today }) {
  const upcomingDates = (item.dates || []).filter((d) => d.dt >= today);
  const hasUpcoming = upcomingDates.length > 0;

  return (
    <li className="ws-row">
      <div className={`ws-date ${hasUpcoming ? '' : 'tbc'}`}>
        {hasUpcoming ? (
          upcomingDates.map((d) => (
            <time key={d.dt} dateTime={d.dt}>
              {d.label}
            </time>
          ))
        ) : (
          item.tbcLabel || 'Date to be confirmed'
        )}
      </div>

      <div className="ws-what">
        <h4>{item.title}</h4>
        <p>{item.desc}</p>
      </div>

      {item.href ? (
        <a
          className="ws-btn"
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Register for ${item.title}`}
        >
          Register
        </a>
      ) : (
        <span className="ws-soon">Opening soon</span>
      )}
    </li>
  );
}

export default function WorkshopsPage() {
  const [activeFilter, setActiveFilter] = useState('');
  const [heroMuted, setHeroMuted] = useState(true);
  const [lessonStarted, setLessonStarted] = useState(false);

  const heroVideoRef = useRef(null);
  const lessonVideoRef = useRef(null);

  const prefersReducedMotion = useMemo(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
    []
  );

  const today = useMemo(() => getTodayIso(), []);

  const nextSessions = useMemo(() => {
    const allWorkshops = [
      ...BUY_SIDE_END_TO_END,
      ...BUY_SIDE_INDIVIDUAL,
      ...SELL_SIDE_WORKSHOPS,
      ...HEDGE_OTHER_WORKSHOPS,
    ];
    const items = [];
    allWorkshops.forEach((w) => {
      if (!w.href || !w.dates) return;
      w.dates.forEach((d) => {
        if (d.dt >= today) {
          items.push({
            dt: d.dt,
            shortLabel: d.label.replace(/ \d{4}$/, ''),
            name: w.title,
            url: w.href,
          });
        }
      });
    });
    items.sort((a, b) => (a.dt < b.dt ? -1 : 1));
    return items.slice(0, 4);
  }, [today]);

  const toggleHeroSound = () => {
    const vid = heroVideoRef.current;
    if (!vid) return;
    const nextMuted = !heroMuted;
    vid.muted = nextMuted;
    if (!nextMuted) {
      vid.currentTime = 0;
      vid.play().catch(() => {});
    }
    setHeroMuted(nextMuted);
  };

  const playSellSideLesson = () => {
    const heroVid = heroVideoRef.current;
    if (heroVid) {
      heroVid.muted = true;
      setHeroMuted(true);
    }
    const lessonVid = lessonVideoRef.current;
    if (lessonVid) {
      lessonVid.controls = true;
      lessonVid.play().catch(() => {});
    }
    setLessonStarted(true);
  };

  return (
    <div className="ws-page">
      {/* ====================================================================
          HERO & FIRMS SECTION
          ==================================================================== */}
      <header className="ws-wrap ws-hero">
        <div>
          <h1>Build Claude agents for your next deal, live with Ayub</h1>
          <p className="ws-lead">
            Hands-on workshops for buy-side, sell-side and hedge fund teams. You leave with the files, prompts and workflows to run on your own deals.
          </p>
          <p className="ws-acts">
            <a className="ws-btn big" href="#workshops">
              See all 25 workshops
            </a>
            <a className="ws-btn line big" href="#reviews">
              Read reviews
            </a>
          </p>
        </div>

        <div className="ws-player">
          <video
            ref={heroVideoRef}
            autoPlay={!prefersReducedMotion}
            muted={heroMuted}
            loop
            playsInline
            poster="/assets/training/ayub-hero-poster.jpg"
            src="/assets/training/ayub-hero.mp4"
          />
          <button
            type="button"
            className="ws-sound"
            aria-pressed={!heroMuted}
            onClick={toggleHeroSound}
          >
            {heroMuted ? 'Play with sound' : 'Mute'}
          </button>
        </div>
      </header>

      <section className="ws-wrap ws-firms" aria-labelledby="firms-h">
        <h2 id="firms-h">
          2,700+ investment professionals trained, from firms representing <em>$246B+</em> in assets
        </h2>
        <ul>
          {FIRM_LOGOS.map((logo) => (
            <li key={logo.alt}>
              <img src={logo.src} alt={logo.alt} style={{ height: logo.height }} loading="lazy" />
            </li>
          ))}
        </ul>
      </section>

      {/* ====================================================================
          WORKSHOPS LISTING & FILTER
          ==================================================================== */}
      <main id="workshops">
        {nextSessions.length > 0 && (
          <section className="ws-wrap ws-next">
            <h2>Next sessions</h2>
            <ol>
              {nextSessions.map((s) => (
                <li key={`${s.dt}-${s.name}`}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    <strong>{s.shortLabel}</strong>
                    <span>{s.name}</span>
                    <i>Register</i>
                  </a>
                </li>
              ))}
            </ol>
          </section>
        )}

        <div className="ws-wrap ws-pick">
          <h2>Find your workshop</h2>
          <div className="ws-tabs" role="group" aria-label="Filter workshops">
            {[
              { key: '', label: 'All 25' },
              { key: 'buy-side', label: 'Buy-side' },
              { key: 'sell-side', label: 'Sell-side' },
              { key: 'hedge-and-other', label: 'Hedge funds and other' },
            ].map((tab) => (
              <button
                key={tab.label}
                type="button"
                aria-pressed={activeFilter === tab.key}
                onClick={() => setActiveFilter(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <p className="ws-note">Dated sessions start at 6:00 PM GST.</p>
        </div>

        {/* Track 1: Buy-side */}
        <section className="ws-track" id="buy-side" hidden={!!activeFilter && activeFilter !== 'buy-side'}>
          <div className="ws-wrap ws-two">
            <header>
              <h3>Buy-side</h3>
              <p>For investment teams screening, diligencing, underwriting and monitoring deals.</p>
              <p className="ws-count">14 workshops</p>
            </header>

            <div>
              <h4 className="ws-grp">End-to-end workshops</h4>
              <ul className="ws-rows">
                {BUY_SIDE_END_TO_END.map((item) => (
                  <WorkshopRow key={item.title} item={item} today={today} />
                ))}
              </ul>

              <h4 className="ws-grp">Single-workflow workshops</h4>
              <ul className="ws-rows">
                {BUY_SIDE_INDIVIDUAL.map((item) => (
                  <WorkshopRow key={item.title} item={item} today={today} />
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Track 2: Sell-side */}
        <section className="ws-track ws-track-sell" id="sell-side" hidden={!!activeFilter && activeFilter !== 'sell-side'}>
          <div className="ws-wrap ws-two">
            <header>
              <h3>Sell-side</h3>
              <p>For sell-side advisors and sponsors preparing assets, exits and continuation vehicles.</p>
              <p className="ws-count">6 workshops</p>
            </header>

            <div>
              <figure className="ws-lesson">
                <div className="ws-player">
                  <video
                    ref={lessonVideoRef}
                    preload="none"
                    playsInline
                    poster="/assets/training/sell-side-tutorial-poster.jpg"
                    src="/assets/training/sell-side-tutorial-first-minute.mp4"
                  />
                  {!lessonStarted && (
                    <button
                      type="button"
                      className="ws-play"
                      onClick={playSellSideLesson}
                      aria-label="Play Ayub's sell-side tutorial"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </button>
                  )}
                </div>
                <figcaption>
                  <strong>See a sell-side engine run</strong>
                  Ayub builds a ranked buyer list with Claude, from one line of instruction to draft emails.
                </figcaption>
              </figure>

              <ul className="ws-rows">
                {SELL_SIDE_WORKSHOPS.map((item) => (
                  <WorkshopRow key={item.title} item={item} today={today} />
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Track 3: Hedge funds and other */}
        <section
          className="ws-track"
          id="hedge-and-other"
          hidden={!!activeFilter && activeFilter !== 'hedge-and-other'}
        >
          <div className="ws-wrap ws-two">
            <header>
              <h3>Hedge funds and other</h3>
              <p>For hedge funds, fund CFOs, IR and GP teams, and cross-strategy operators.</p>
              <p className="ws-count">5 workshops</p>
            </header>

            <div>
              <ul className="ws-rows">
                {HEDGE_OTHER_WORKSHOPS.map((item) => (
                  <WorkshopRow key={item.title} item={item} today={today} />
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          TOOLKIT SECTION
          ==================================================================== */}
      <section className="ws-kit">
        <div className="ws-wrap">
          <h2>You keep the full toolkit</h2>
          <ul>
            {TOOLKIT_ITEMS.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ====================================================================
          ALUMNI REFLECTION & NETWORKING
          ==================================================================== */}
      <section className="ws-alumni" id="community">
        <div className="ws-wrap">
          <h2>Alumni Reflection &amp; Networking</h2>
          <p>We host post-workshop reflection meetups to exchange notes and learn from one another.</p>
          <ul tabIndex={0} aria-label="Workshop alumni">
            {ALUMNI_LIST.map((person) => (
              <li key={person.name}>
                <img
                  src={`/assets/training/alumni/${person.img}`}
                  alt=""
                  width="220"
                  height="220"
                  loading="lazy"
                />
                <strong>{person.name}</strong>
                {person.company && <b>{person.company}</b>}
                <span>{person.role}</span>
              </li>
            ))}
            <li className="ws-join">
              <strong>Join the next workshop</strong>
              <a className="ws-btn" href="#workshops">
                See dates
              </a>
            </li>
          </ul>
        </div>
      </section>

      {/* ====================================================================
          WHAT ATTENDEES SAY (#reviews)
          ==================================================================== */}
      <section className="ws-reviews" id="reviews">
        <div className="ws-wrap">
          <h2>What attendees say</h2>

          <figure className="ws-lead-rev">
            <img src="/assets/training/people/catherine.jpg" alt="" width="112" height="112" loading="lazy" />
            <div>
              <blockquote>
                …hands down one of the best uses of an hour I&apos;ve had in a long time. I can absolutely see the efficiencies this will bring to the deal workflow…
              </blockquote>
              <figcaption>
                <strong>Catherine Fiddes</strong>
                Private equity and venture capital professional, 20+ years’ investment experience in Europe and the Middle East
                <small>via Email</small>
              </figcaption>
            </div>
          </figure>

          <div className="ws-revs">
            {REVIEWS_LIST.map((rev) => (
              <figure className="ws-rev" key={rev.name}>
                <blockquote>{rev.quote}</blockquote>
                <figcaption>
                  <img
                    src={`/assets/training/people/${rev.img}`}
                    alt=""
                    width="60"
                    height="60"
                    loading="lazy"
                  />
                  <span>
                    <strong>{rev.name}</strong>
                    {rev.company && <b>{rev.company}</b>}
                    {rev.role}
                    <small>{rev.via}</small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          TRAIN YOUR WHOLE TEAM WITH AYUB
          ==================================================================== */}
      <section className="ws-team">
        <div className="ws-wrap">
          <img src="/assets/training/ayub-portrait.png" alt="Muhammad Ayub" loading="lazy" />
          <div>
            <h2>Train your whole team with Ayub</h2>
            <p>
              Ayub trained in audit and advisory at KPMG and BDO, then founded and sold a technology company. Get in touch to plan a private workshop for your fund or advisory team.
            </p>
            <p className="ws-acts">
              <a
                className="ws-btn big"
                href="mailto:ayub@morsebridge.tech?subject=Group%20workshop%20inquiry"
              >
                Email ayub@morsebridge.tech
              </a>
              <a
                className="ws-btn ghost big"
                href="https://www.linkedin.com/in/mayubayubi/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Connect on LinkedIn
              </a>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
