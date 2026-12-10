import { MappedServiceBrief, NewPublishedService } from "../published-service-catalog";
import { publishedSlugs, serviceBriefs } from "../published-service-data";
import { ServiceExample } from '@/components/ServiceCatalog';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { site } from '@/lib/site';
import { serviceBySlug } from '@/lib/content';
import { serviceDetails } from '@/lib/service-details';
import { serviceHeroImages } from '@/lib/service-hero-images';

export function generateStaticParams() { return [...site.services.map(({ slug }) => ({ slug })), ...publishedSlugs.map((slug) => ({ slug }))]; }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const mapped = serviceBriefs[slug]; if (mapped) return {title:mapped.title, description:mapped.deliverable, alternates:{canonical:`https://hireoffshoreteams.com/services/${slug}`}, openGraph:{title:mapped.title, description:mapped.deliverable, images:[{url:`https://hireoffshoreteams.com${mapped.photo}`,alt:mapped.alt}]}};
  const service = serviceBySlug(slug);
  return service ? {
    title: service.name,
    description: `${service.short} Review scope, workflow, outputs, boundaries, and quality controls.`,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: service.name, description: service.short, url: `/services/${service.slug}` }
  } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const brief = serviceBriefs[slug]; if (brief && !brief.existing) return <main id="main-content" tabIndex={-1}><NewPublishedService service={brief} /></main>;
  const service = serviceBySlug(slug);
  const detail = serviceDetails[slug];
  const heroImage = serviceHeroImages[slug];
  if (!service || !detail || !heroImage) notFound();
  const related = detail.related.map((item) => site.services.find((serviceItem) => serviceItem.slug === item)).filter(Boolean);
  return <main data-service-guide="" id="main-content" tabIndex={-1} className="service-page">
    <header className="service-hero">
      <div><p className="eyebrow">Offshore team service</p><h1>{service.name}</h1><p className="hero-body">{service.short}</p><p>{detail.problem}</p><Link id={`cta-services-${service.slug}-bookcall`} className="button primary" href="/contact-us">Discuss this team</Link></div>
      <figure className="service-hero-photo">
        <picture>
          <source type="image/webp" srcSet={brief ? undefined : heroImage.srcSet} sizes="(max-width: 980px) 90vw, 44vw" />
          <Image src={brief?.photo ?? heroImage.src} alt={brief?.alt ?? heroImage.alt} width={1536} height={1024} sizes="(max-width: 980px) 90vw, 44vw" quality={75} loading="eager" />
        </picture>
      </figure>
    </header>
      <ServiceExample slug={slug} />

    <section className="service-handoff-summary" aria-label={`${service.name} handoff overview`}>
      <div><span>Work enters</span><strong>{detail.visual.queue}</strong></div>
      <div><span>Team processes</span><strong>{detail.visual.work}</strong></div>
      <div><span>Owner reviews</span><strong>{detail.visual.review}</strong></div>
      <div><span>Exceptions route to</span><strong>{detail.visual.exception}</strong></div>
    </section>

    <nav className="service-jump" aria-label="On this page"><a href="#audience">Audience</a><a href="#scope">Scope</a><a href="#workflow">Workflow</a><a href="#controls">Controls</a><a href="#faq">Questions</a></nav>

    <section id="audience" className="sheet-section service-audience"><div><p className="eyebrow">Who this team is for</p><h2>A defined queue needs a defined owner.</h2></div><p>{detail.audience}</p></section>

    <section id="scope" className="deep-band service-inputs"><div><p className="eyebrow">Inputs</p><h2>What the team needs before work begins.</h2><ul className="line-list">{detail.inputs.map((item) => <li key={item}>{item}</li>)}</ul></div><div><p className="eyebrow">Scope of work</p><h2>Repeatable work with a visible finish.</h2><ul className="line-list">{detail.scope.map((item) => <li key={item}>{item}</li>)}</ul></div></section>

    <section id="workflow" className="sheet-section service-workflow"><div className="section-heading"><p className="eyebrow">Workflow</p><h2>A controlled route from intake to acceptance.</h2><p>The handoff is explicit at each point. Work does not become complete merely because activity occurred.</p></div><ol className="handoff-flow">{detail.workflow.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.copy}</p></li>)}</ol></section>

    <section className="sheet-section outputs-boundaries"><div><p className="eyebrow">Outputs</p><h2>What comes back to your team.</h2><ul>{detail.outputs.map((item) => <li key={item}>{item}</li>)}</ul></div><div><p className="eyebrow">Boundaries</p><h2>What remains a human decision.</h2><ul>{detail.boundaries.map((item) => <li key={item}>{item}</li>)}</ul></div></section>

    <section id="controls" className="deep-band controls-section"><div><p className="eyebrow">Quality controls</p><h2>Review the evidence, not only the activity.</h2><p>Controls should match the consequence of an error. The team records enough evidence for your owner to inspect the result and improve the procedure.</p></div><ul className="control-grid">{detail.controls.map((item) => <li key={item}>{item}</li>)}</ul></section>

    <section className="sheet-section scenarios"><div className="section-heading"><p className="eyebrow">Common starting scenarios</p><h2>Signals that this team may fit.</h2></div><div className="scenario-grid">{detail.scenarios.map((scenario) => <article key={scenario.title}><h3>{scenario.title}</h3><p>{scenario.copy}</p></article>)}</div></section>

    <section id="faq" className="sheet-section faq-section"><div><p className="eyebrow">Frequently asked questions</p><h2>Decisions to make before launch.</h2></div><div>{detail.faq.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div></section>

    <section className="related-services"><p className="eyebrow">Related services</p><h2>Connect adjacent handoffs.</h2><div>{related.map((item) => item && <Link href={`/services/${item.slug}`} key={item.slug}><h3>{item.name}</h3><p>{item.short}</p><span>Review this team</span></Link>)}</div></section>

    <section className="closing"><p className="eyebrow">Map a controlled first queue</p><h2>Turn recurring work into a clear role brief.</h2><p>Bring one workflow, its current owner, and an example of an accepted output. We will map the handoff and the decisions your team should keep.</p><Link id={`cta-services-${service.slug}-consultation`} className="button primary" href="/contact-us">Plan a consultation</Link></section>

      <MappedServiceBrief slug={slug} />
</main>;
}
