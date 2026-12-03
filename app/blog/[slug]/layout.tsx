import Link from 'next/link';
import editorial from '@/lib/archive-editorial.json';
import { blogBySlug } from '@/lib/content';

const versions: Record<string, string[]> = editorial.families;

export default async function ArticleVersions({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const path = '/blog/' + slug;
  const related = versions[path]?.filter(route => route !== path) ?? [];
  return <>{children}{related.length > 0 && <nav className="article-versions" aria-label="Other published versions">
    <strong>Other published versions</strong>
    {related.map(route => {
      const article = blogBySlug(route.slice('/blog/'.length));
      if (!article) return null;
      return <Link key={route} href={route}>{article.publishedAt.slice(0, 10)}{route === versions[path][0] ? ' · latest' : ''}</Link>;
    })}
  </nav>}</>;
}
