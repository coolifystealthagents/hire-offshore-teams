import { serviceBySlug } from "@/lib/content";
import handoffs from "./additional-service-handoffs.json";
import Image from "next/image";
import Link from "next/link";
import { serviceBriefs, type ServiceBrief } from "./published-service-data";
import "./published-service-catalog.css";

const groups: Record<string, string> = {"service": "Customer service and technical support", "growth": "Revenue and marketing operations", "finance": "Billing and finance administration", "executive": "Executive and calendar support", "delivery": "Team operations and logistics", "legal": "Legal support"};
const additionalServiceHandoffs: Record<string, (typeof handoffs)[keyof typeof handoffs]> = handoffs;
const catalog = Object.entries(serviceBriefs);
const contact = "/contact-us";

export function PublishedServiceDirectory() {
  return (
    <section className="sp-directory" id="mapped-service-catalog" data-service-catalog="hire">
      <header className="sp-directory-heading">
        <h2>Staffing support by operating team</h2>
        <nav aria-label="Browse service categories">
          {Object.entries(groups).map(([id, name]) => <a key={id} href={`#catalog-${id}`}>{name}</a>)}
        </nav>
      </header>
      {Object.entries(groups).map(([id, name]) => (
        <section id={`catalog-${id}`} className="sp-category" key={id} aria-labelledby={`catalog-${id}-heading`}>
          <h3 id={`catalog-${id}-heading`}>{name}</h3>
          <ul>
            {catalog.filter(([, entry]) => entry.group === id).map(([slug, entry]) => (
              <li key={slug}>
                <Link href={`/services/${slug}`} className="sp-card">
                  <span className="sp-card-photo"><Image src={entry.photo} alt="" width={720} height={480} /></span>
                  <span className="sp-card-copy"><strong>{entry.title}</strong><span>{entry.deliverable}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </section>
  );
}

function ServiceWorkflow({ service }: { service: ServiceBrief }) {
  return (
    <>
      <nav className="sp-jumps" aria-label="Service section links">
        <a href="#mapped-workflow">Workflow</a><a href="#mapped-example">Example</a>
        <a href="#mapped-handoff">Handoff</a><a href="#mapped-faq">FAQ</a>
      </nav>
      <section id="mapped-workflow" className="sp-band" aria-labelledby="mapped-workflow-title">
        <h2 id="mapped-workflow-title">Scope and working sequence</h2>
        <p>{service.intro}</p>
        <ol>{service.workflow.map((item) => <li key={item.title}><strong>{item.title}</strong><p>{item.description}</p></li>)}</ol>
      </section>
      <section id="mapped-example" className="sp-band sp-example" aria-labelledby="mapped-example-title">
        <h2 id="mapped-example-title">A worked example</h2>
        <p>{service.example}</p>
        {service.additionalExample && <p>{service.additionalExample}</p>}
      </section>
      <section id="mapped-handoff" className="sp-band" aria-labelledby="mapped-handoff-title">
        <h2 id="mapped-handoff-title">What comes back to your team</h2>
        <p>{service.deliverable}</p>
        <p>{service.owner}</p>
      </section>
      <ScopeExample id={service.title}/><section id="mapped-faq" className="sp-band sp-faq" aria-labelledby="mapped-faq-title">
        <h2 id="mapped-faq-title">Questions before you start</h2>
        {service.questions.map(({ question, answer }) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </section>
      <section className="sp-band sp-close" aria-labelledby="mapped-cta-title">
        <h2 id="mapped-cta-title">Scope the first handoff</h2>
        <p>{service.start}</p>
        <Link href={contact} className="sp-action">Discuss this service</Link>
      </section>
    </>
  );
}

export function NewPublishedService({ service }: { service: ServiceBrief }) {
  const guide = service.guide;
  const related = guide?.related.flatMap((slug) => {
    const mapped = serviceBriefs[slug];
    if (mapped) return [{ slug, title: mapped.title, description: mapped.deliverable }];
    const original = serviceBySlug(slug);
    return original ? [{ slug, title: original.name, description: original.short }] : [];
  }) ?? [];

  return (
    <main data-service-guide="" id="main-content" tabIndex={-1} className="service-page published-service-guide">
      <header className="service-hero">
        <div>
          <p className="eyebrow"><Link href="/services#service-directory">All services</Link></p>
          <h1>{service.title}</h1>
          <p className="hero-body">{service.deliverable}</p>
          <Link href={contact} className="button primary">Plan your workflow</Link>
        </div>
        <figure className="service-hero-photo">
          <Image
            src={service.photo}
            alt={service.alt}
            width={1000}
            height={700}
            sizes="(max-width: 980px) 90vw, 44vw"
            loading="eager"
          />
        </figure>
      </header>

      <section id="mapped-example" className="field-example" aria-labelledby="mapped-example-title">
        <h2 id="mapped-example-title">{service.reviewExample ? "Worked examples" : "A worked example"}</h2>
        <div className="published-service-examples">
          <div>
            <p>{service.example}</p>
            {service.additionalExample && <p>{service.additionalExample}</p>}
          </div>
          {service.reviewExample && <p>{service.reviewExample}</p>}
        </div>
      </section>

      {guide && (
        <section className="service-handoff-summary" aria-label={`${service.title} handoff overview`}>
          <div><span>Work enters</span><strong>{guide.handoff.queue}</strong></div>
          <div><span>Team processes</span><strong>{guide.handoff.work}</strong></div>
          <div><span>Owner reviews</span><strong>{guide.handoff.review}</strong></div>
          <div><span>Exceptions route to</span><strong>{guide.handoff.exception}</strong></div>
        </section>
      )}

      <nav className="service-jump" aria-label="On this page">
        {guide && <a href="#mapped-audience">Audience</a>}
        <a href="#mapped-scope">Scope</a>
        <a href="#mapped-workflow">Workflow</a>
        <a href="#mapped-example">Example</a>
        <a href="#mapped-handoff">Handoff</a>
        {guide && <a href="#mapped-controls">Controls</a>}
        <a href="#mapped-faq">FAQ</a>
      </nav>

      {guide && (
        <section id="mapped-audience" className="sheet-section service-audience" aria-labelledby="mapped-audience-title">
          <div><h2 id="mapped-audience-title">Who this service is for</h2></div>
          <p>{guide.audience}</p>
        </section>
      )}

      <section id="mapped-scope" className="deep-band service-inputs" aria-labelledby="mapped-scope-title">
        {guide && (
          <div>
            <h2>What to bring</h2>
            <ul className="line-list">{guide.inputs.map((item) => <li key={item}>{item}</li>)}</ul>
          </div>
        )}
        <div><h2 id="mapped-scope-title">Scope and working sequence</h2><p>{service.intro}</p></div>
      </section>

      <section id="mapped-workflow" className="sheet-section service-workflow" aria-labelledby="mapped-workflow-title">
        <div className="section-heading"><h2 id="mapped-workflow-title">Workflow</h2></div>
        <ol className="handoff-flow">
          {service.workflow.map(({ title, description }) => (
            <li key={title}><h3>{title}</h3><p>{description}</p></li>
          ))}
        </ol>
      </section>

      <section id="mapped-handoff" className="sheet-section outputs-boundaries" aria-labelledby="mapped-handoff-title">
        <div>
          <h2 id="mapped-handoff-title">What comes back to your team</h2>
          <p>{service.deliverable}</p>
          {service.acceptanceChecklist && <p>{service.acceptanceChecklist}</p>}
        </div>
        <div><h3>Owner review</h3><p>{service.owner}</p></div>
      </section>

      <ScopeExample id={service.title} />

      {guide && (
        <>
          <section id="mapped-controls" className="deep-band controls-section" aria-labelledby="mapped-controls-title">
            <div><h2 id="mapped-controls-title">Quality controls</h2></div>
            <ul className="control-grid">{guide.controls.map((control) => <li key={control}>{control}</li>)}</ul>
          </section>

          <section className="sheet-section scenarios" aria-labelledby="mapped-scenarios-title">
            <div className="section-heading"><h2 id="mapped-scenarios-title">Common starting scenarios</h2></div>
            <div className="scenario-grid">
              {guide.scenarios.map(({ title, description }) => (
                <article key={title}><h3>{title}</h3><p>{description}</p></article>
              ))}
            </div>
          </section>
        </>
      )}

      <section id="mapped-faq" className="sheet-section faq-section" aria-labelledby="mapped-faq-title">
        <div><p className="eyebrow">Frequently asked questions</p><h2 id="mapped-faq-title">Questions before you start</h2></div>
        <div>
          {service.questions.map(({ question, answer }) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="related-services" aria-labelledby="mapped-related-title">
          <h2 id="mapped-related-title">Related services</h2>
          <div>
            {related.map(({ slug, title, description }) => (
              <Link href={`/services/${slug}`} key={slug}>
                <h3>{title}</h3>
                <p>{description}</p>
                <span>Review this service</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="closing" aria-labelledby="mapped-cta-title">
        <h2 id="mapped-cta-title">Scope the first handoff</h2>
        <p>{service.start}</p>
        <Link href={contact} className="button primary">Discuss this service</Link>
      </section>
    </main>
  );
}

export function MappedServiceBrief({ slug }: { slug: string }) {
  const service = serviceBriefs[slug];
  if (!service) {
    const handoff = additionalServiceHandoffs[slug];
    if (!handoff) return null;

    return (
      <article className="sp-service sp-existing" data-service-catalog="hire" aria-labelledby="additional-handoff-title">
        <section id="additional-handoff" className="sp-band">
          <h2 id="additional-handoff-title">{handoff.heading}</h2>
          <p>{handoff.setup}</p>
          <p>{handoff.review}</p>
        </section>
        <section className="sp-band sp-faq" aria-label="Service handoff question">
          <details><summary>{handoff.question}</summary><p>{handoff.answer}</p></details>
        </section>
      </article>
    );
  }
  if (!service.existing) return null;
  return (
    <article className="sp-service sp-existing" data-service-catalog="hire" aria-label="Detailed service brief">
      <header className="sp-brief-heading"><h2>{service.title}</h2></header>
      <ServiceWorkflow service={service} />
    </article>
  );
}
import ScopeExample from "./ScopeExample";
