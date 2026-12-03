import Link from 'next/link';
import { site } from '@/lib/site';

const needs: Record<string, string> = {
  "operations-team": "Coordinate recurring operations",
  "customer-support-team": "Staff a customer queue",
  "sales-support-team": "Support the sales desk",
  "finance-admin-team": "Prepare finance records",
  "executive-support-team": "Organize executive requests",
  "back-office-team": "Cover back-office processing"
};

export function WorkSample({ directory = false }: { directory?: boolean }) {
  if (directory) return (
    <nav className="scope-index" aria-label="Service directory shortcuts">
      <h2>Build your team around the queue it will own.</h2>
      <ul>{site.services.map(role => <li key={role.slug}><Link href={`/services/${role.slug}`}><div><small>{needs[role.slug]}</small>{role.name}</div><span aria-hidden="true"> ↗</span></Link></li>)}</ul>
    </nav>
  );
  return (
    <section className="work-sample" aria-label="Illustrative workflow">
      <div><small>Team handoff · Example</small><h2>One queue, three clear owners</h2><p>Follow a customer exception across a distributed team, from intake through the client’s decision.</p></div>
      <ol className="handoff"><li><b>Queue specialist</b><span>Collects the request and source records.</span></li><li><b>Team lead</b><span>Checks the packet and flags exceptions.</span></li><li><b>Client owner</b><span>Approves the action and returns the decision.</span></li></ol>
    </section>
  );
}
