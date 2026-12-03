import Link from 'next/link';
import { site } from '@/lib/site';

type Service = (typeof site.services)[number];
type Example = [string, string, string, string];

const examples: Record<string, Example> = {
  "operations-team": [
    "The next shift inherits an unfinished order",
    "Dispatch closes with several orders awaiting carrier confirmation.",
    "Build a shift handoff with order references, cutoffs and named next owners.",
    "The operations lead changes priorities when deadlines conflict."
  ],
  "customer-support-team": [
    "A queue crosses time zones",
    "A customer replies after the local support team has signed off.",
    "The offshore desk picks up the thread with the prior promise and escalation path visible.",
    "Your support lead owns policy exceptions."
  ],
  "sales-support-team": [
    "A warm lead changes owner",
    "A prospect requests a demo while the account executive is traveling.",
    "Log the request, confirm scheduling options and prepare the account brief.",
    "Sales leadership owns pricing and commitments."
  ],
  "finance-admin-team": [
    "A close packet is missing receipts",
    "The finance team receives an expense export without complete support.",
    "Pair available receipts to entries and isolate the unmatched items for review.",
    "The controller approves classifications and postings."
  ],
  "executive-support-team": [
    "Two executive commitments overlap",
    "A travel change puts a client call in conflict with an internal review.",
    "Prepare revised slots, time zones and briefing notes for both commitments.",
    "The executive selects the priority."
  ],
  "back-office-team": [
    "A batch contains duplicate requests",
    "Two intake channels deliver copies of the same administrative request.",
    "Index the batch, link duplicates and hand off a clean work queue.",
    "The process owner resolves ambiguous matches."
  ]
};

export function ServiceExample({ slug }: { slug: string }) {
  const [title, ...steps] = examples[slug];
  const labels = ["Shift intake", "Team delivery", "Client ownership"];
  return (
    <section className="field-example" aria-label="Illustrative service assignment">
      <div><small>Example assignment</small><h2>{title}</h2></div>
      <dl>{steps.map((step, i) => <div key={labels[i]}><dt>{labels[i]}</dt><dd>{step}</dd></div>)}</dl>
    </section>
  );
}

function Entry({ service, directory, note }: { service: Service; directory: boolean; note?: string }) {
  return (
    <Link className="studio-entry" href={`/services/${service.slug}`}>
      <img loading="lazy" decoding="async" src={`/service-studio/${service.slug}.webp`} width="640" height="360" alt="" />
      <div className="studio-copy"><h3>{service.name}</h3><p>{service.short}</p>
        {directory && <p className="studio-output"><b>Example assignment</b>{examples[service.slug][0]}</p>}
        {note && <p>{note}</p>}
        <span className="studio-link">Explore team <span aria-hidden="true">→</span></span>
      </div>
    </Link>
  );
}

export function ServiceCatalog({ directory = false, notes }: { directory?: boolean; notes?: Record<string, string> }) {
  const entry = (service: Service) => <Entry key={service.slug} service={service} directory={directory} note={notes?.[service.slug]} />;
  return (
    <section className="studio-catalog atlas" id="services" aria-label="Service catalog">
      <header><h2>Which team will own the work?</h2><p>Choose the desk that shares your systems, working hours and escalation path.</p></header>
      <div className="team-gallery">{site.services.map(entry)}</div>
    </section>
  );
}

export function SelectionGuide() {
  return (
    <section className="selection-guide">
      <header><h2>Design the shift around the handoff</h2><p>Pick one queue that crosses a shift boundary. Identify who receives it tomorrow and what they need to see before they can act.</p></header>
      <div><h3>When requests are customer-facing</h3><p>A support desk can carry the conversation across shifts. Give it the last response, the promise made and the escalation contact.</p></div>
      <div><h3>When requests are internal</h3><p>An operations or back-office desk needs the source record, due time and completion rule. Keep priority changes with the client lead.</p></div>
    </section>
  );
}
