import type { Metadata } from 'next';
import { EditorialCard, EditorialIndex } from '@/components/EditorialIndex';
import { researchPosts } from '@/lib/content';

const title = 'Research';
const description = 'Source-led distributed operations research.';
const hero = '/images/research-hero-evidence.jpg';
const heroAlt = 'Analysts reviewing workflow evidence, quality checks, and performance charts';
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/research' },
  openGraph: { title, description, url: '/research', type: 'website', images: [{ url: hero, width: 1672, height: 941, alt: heroAlt }] },
  twitter: { card: 'summary_large_image', title, description, images: [hero] },
};

export default function Page() {
  const clusters = new Set(researchPosts.map((post) => post.cluster));
  return <main id="main-content" tabIndex={-1} className="research-index editorial-index"><div dangerouslySetInnerHTML={{__html:"<div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/remote-project-management-prior-experience-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(20, 42, 73);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/remote-project-management-prior-experience-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">30 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Archivo, Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">U.S. project management hiring: 69.7% cite over 2 years of prior experience</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/offshore-project-teams-workload-study-2026\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(20, 42, 73);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/field-research/offshore-project-teams-workload-study-2026.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">29 DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Archivo, Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Offshore project teams: 66.7% of project specialists rate teamwork extremely important</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/what-distributed-teams-need-at-handoff-study\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(20, 42, 73);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/study-heroes/what-distributed-teams-need-at-handoff-study.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Archivo, Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">What distributed teams need at handoff</strong><span>Read the study &rarr;</span></span></a></div><div style=\"margin:32px auto;max-width:1080px;padding:0 5%\"><a href=\"/research/offshore-team-management\" style=\"display:flex;align-items:center;flex-wrap:wrap;gap:24px;color:rgb(20, 42, 73);padding:20px;background:white;border:1px solid #d6dce0;text-decoration:none\"><img src=\"/rs-data/offshore-team-management.webp\" alt=\"\" width=\"1200\" height=\"630\" style=\"width:min(100%,300px);height:auto;margin:0\"><span style=\"flex:1 1 240px;display:grid;gap:10px\"><b style=\"font-size:12px;line-height:1.4;letter-spacing:.1em\">DECEMBER 2026 &nbsp; / &nbsp; RESEARCH</b><strong style=\"font-family:Archivo, Arial, sans-serif;font-size:clamp(22px,3vw,32px);line-height:1.22\">Offshore team management: What happens between time zones?</strong><span>Read the study &rarr;</span></span></a></div>"}}/>
    <EditorialIndex
      eyebrow="Research library"
      title="Evidence for distributed team decisions."
      description="Transparent protocols for testing handoffs, ownership, and operating controls."
      hero={{ src: hero, alt: heroAlt, width: 1672, height: 941 }}
      contextEyebrow="Use the evidence library"
      contextTitle="Move from a broad question to a testable operating choice."
      contextBody="Each brief names its public sources, states a key finding, and connects the evidence to workflow design. Open a brief for its protocol, source list, related reading, and relevant service context."
      countLabel={`${researchPosts.length} briefs across ${clusters.size} research areas`}
    >
      {researchPosts.map((post) => <EditorialCard
        key={post.slug}
        variant="research"
        href={`/research/${post.slug}`}
        image={post.thumbnail}
        imageAlt={`Research illustration for ${post.title}`}
        tag={post.cluster}
        title={post.title}
        summary={post.summary}
        publishedAt={post.publishedAt}
        destination="Review the brief"
      />)}
    </EditorialIndex>
  </main>;
}
