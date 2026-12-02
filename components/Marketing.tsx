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
export function HomePage() {
  return <main id="main-content" tabIndex={-1} className="home">
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow">For founders and operators</p><h1>Build an offshore team <em>for the work you need to hand off.</em></h1><p className="hero-body">Delegate recurring operations, customer care, sales administration, finance workflows, executive support, and back office tasks to a team built around clear ownership and review.</p><div className="hero-actions"><CTA id="cta-home-hero-bookcall">Plan your offshore team</CTA><Link className="quiet-link" href="/services">Explore team services</Link></div><Principles /></div>
      <figure className="home-hero-image"><Image src="/images/home-hero-team.jpg" alt="Offshore operations specialists coordinating a distributed workflow with a remote teammate" width={1536} height={1024} sizes="(max-width: 980px) 92vw, 52vw" priority /><figcaption>One operating team, connected by a shared queue, review point, and exception route.</figcaption></figure>
    </section>

    <section className="handoff-strip" aria-label="Operating model"><span>Controlled inputs</span><span>Defined role</span><span>Reviewable output</span><span>Human exception route</span></section>

    <section className="section services" id="services"><div className="section-heading"><p className="eyebrow">Six focused team models</p><h2>Find the support your business needs.</h2><p>Choose a team for repeatable work, with scope and handoffs shaped around your actual queue.</p></div><ServiceList /></section>

    <section className="section home-process" aria-labelledby="home-process-title"><div className="home-process-heading"><p className="eyebrow">How it works</p><h2 id="home-process-title">From recurring work to a reliable handoff.</h2><p>Start with one real workflow. Define the ownership and review before the team takes on more.</p></div><ol className="home-process-steps"><li><span>Scope the work</span><h3>Bring a real queue.</h3><p>Map where work arrives, its systems and dependencies, the current owner, and what a complete output looks like.</p></li><li><span>Match the support</span><h3>Meet candidates for the role.</h3><p>Use the role brief to match functional context, software familiarity, communication needs, and schedule.</p></li><li><span>Start the handoff</span><h3>Launch one controlled workflow.</h3><p>Set access and acceptance rules, review early work and exceptions, then adjust the instructions before expanding.</p></li></ol></section>

    <section className="home-proof" aria-label="Approved client feedback"><ReviewMarquee /></section>

    <section className="closing"><p className="eyebrow">Make room for the work only you can do</p><h2>Let us map your first offshore role.</h2><p>A focused conversation can turn recurring work into a clear, reviewable role brief.</p><CTA id="cta-home-closing-schedulecall">Request a consultation</CTA></section>
  </main>;
}
