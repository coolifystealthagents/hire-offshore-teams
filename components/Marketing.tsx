
import { WorkSample } from '@/components/WorkSample';
import Image from 'next/image';
import Link from 'next/link';
import { site } from '@/lib/site';
import { ArrowIcon, CheckIcon } from './Icons';
import { ReviewMarquee } from './ReviewMarquee';

const CTA = ({ id, children }: { id: string; children: React.ReactNode }) => <Link id={id} className="button primary" href="/contact-us">{children} <ArrowIcon /></Link>;

function ServiceList() {
  return <div className="service-list">{site.services.map((service) => <Link href={`/services/${service.slug}`} key={service.slug}><div><h3>{service.name}</h3><p>{service.short}</p></div><span>View operating scope <ArrowIcon /></span></Link>)}</div>;
}
function Principles() { return <div className="principles">{site.principles.map((item) => <div key={item}><CheckIcon /><span>{item}</span></div>)}</div>; }

const workExamples = [
  {
    service: 'Offshore operations team',
    slug: 'operations-team',
    recurring: 'Maintain approved records, prepare status summaries, and coordinate routine handoffs across owners.',
    handoff: 'Updated records with source links, a clear next owner, and exceptions routed to your process lead.'
  },
  {
    service: 'Offshore customer support team',
    slug: 'customer-support-team',
    recurring: 'Triage incoming requests, answer routine questions from approved guidance, and update ticket history.',
    handoff: 'A documented reply and ticket outcome, with sensitive or out-of-scope cases sent to your owner with context.'
  },
  {
    service: 'Offshore sales support team',
    slug: 'sales-support-team',
    recurring: 'Research accounts against your criteria, maintain CRM records, and prepare meeting context.',
    handoff: 'Source-backed records and briefs, with replies and buying signals routed to the right seller for a decision.'
  },
  {
    service: 'Offshore finance administration team',
    slug: 'finance-admin-team',
    recurring: 'Organize invoice and receipt evidence, prepare status views, and flag missing details or mismatches.',
    handoff: 'A review-ready packet with supporting documents and exceptions. Your authorized finance owner retains approval and release.'
  }
];

function WorkExamples() {
  return <section className="home-work-examples" aria-labelledby="home-work-title">
    <div className="home-work-intro">
      <p className="eyebrow">Work that can move</p>
      <h2 id="home-work-title">Start with a queue you can describe.</h2>
      <p>Good first assignments are repeatable, have a visible finish, and leave decisions with the right internal owner.</p>
    </div>
    <div className="home-work-list">
      {workExamples.map((example) => <article className="home-work-item" key={example.slug}>
        <div className="home-work-name"><p className="eyebrow">Team model</p><h3>{example.service}</h3><Link className="text-link" href={`/services/${example.slug}`}>Review scope <ArrowIcon /></Link></div>
        <div className="home-work-detail"><p><strong>Recurring work</strong>{example.recurring}</p><p><strong>Completed handoff</strong>{example.handoff}</p></div>
      </article>)}
    </div>
  </section>;
}

function HomeFaq() {
  return <section className="home-faq" aria-labelledby="home-faq-title">
    <div className="home-faq-heading"><p className="eyebrow">Before you book</p><h2 id="home-faq-title">A few practical questions.</h2></div>
    <div className="home-faq-list">
      <details><summary>Which workflow should we start with?</summary><p>Choose a recurring queue with stable inputs, a clear accepted output, enough volume to observe, and an internal reviewer who can make time for early samples. Keep policy, priority, and exception decisions with your team.</p></details>
      <details><summary>Can support work inside our tools?</summary><p>Yes, when each tool has an approved purpose, a named account owner, and the least access needed for the role. Your team identifies the source of truth and approves access, security rules, and any sensitive-data boundaries.</p></details>
      <details><summary>How do we communicate day to day?</summary><p>Agree on a work queue, status format, review cadence, and escalation channel. The specialist records progress, completion evidence, and exceptions; your named manager sets priorities and owns approvals.</p></details>
    </div>
  </section>;
}

export function HomePage() {
  return <main data-work-design="hireoffshoreteams" id="main-content" tabIndex={-1} className="home">
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow">For founders and operators</p><h1>Build an offshore team <em>for the work you need to hand off.</em></h1><p className="hero-body">Delegate recurring operations, customer care, sales administration, finance workflows, executive support, and back office tasks to a team built around clear ownership and review.</p><div className="hero-actions"><CTA id="cta-home-hero-bookcall">Plan your offshore team</CTA><Link className="quiet-link" href="/services">Explore team services</Link></div><Principles /></div>
      <figure className="home-hero-image"><Image src="/images/home-hero-team.jpg" alt="Offshore operations specialists coordinating a distributed workflow with a remote teammate" width={1536} height={1024} sizes="(max-width: 980px) 92vw, 52vw" priority /><figcaption>One operating team, connected by a shared queue, review point, and exception route.</figcaption></figure>
    </section>
    <WorkSample />

    <section className="handoff-strip" aria-label="Operating model"><span>Controlled inputs</span><span>Defined role</span><span>Reviewable output</span><span>Human exception route</span></section>

    <section className="section services" id="services"><div className="section-heading"><p className="eyebrow">Six focused team models</p><h2>Find the support your business needs.</h2><p>Choose a team for repeatable work, with scope and handoffs shaped around your actual queue.</p></div><ServiceList /></section>

    <WorkExamples />

    <section className="section home-process" aria-labelledby="home-process-title"><div className="home-process-heading"><p className="eyebrow">How to start</p><h2 id="home-process-title">Prove one handoff before you expand.</h2><p>Your team supplies the workflow context, approved access, and a named reviewer. Scope and acceptance rules make the first handoffs easier to assess.</p></div><ol className="home-process-steps"><li><span>Define the work</span><h3>Bring one recurring queue.</h3><p>Share where requests arrive, current examples or SOPs, required inputs, dependencies, and what an accepted output looks like.</p></li><li><span>Prepare tools and access</span><h3>Name the source of truth.</h3><p>Your owner identifies the approved tools, account owner, minimum access, security rules, and the channel for urgent exceptions.</p></li><li><span>Match support</span><h3>Build the role brief.</h3><p>Use the work, software context, communication needs, and schedule to match a specialist. Your manager remains responsible for priorities and decisions.</p></li><li><span>Review first handoffs</span><h3>Correct before expanding.</h3><p>A named client reviewer checks early samples, resolves exceptions, and approves changes to scope. The specialist records outcomes and the next owner.</p></li></ol></section>

    <HomeFaq />

    <section className="home-proof" aria-label="Approved client feedback"><ReviewMarquee /></section>

    <section className="closing"><p className="eyebrow">Make room for the work only you can do</p><h2>Let us map your first offshore role.</h2><p>A focused conversation can turn recurring work into a clear, reviewable role brief.</p><CTA id="cta-home-closing-schedulecall">Request a consultation</CTA></section>
  </main>;
}
