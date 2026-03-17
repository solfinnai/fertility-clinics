import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, BlogPost } from '@/data/blog-posts';

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = blogPosts.find((post) => post.id === params.slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: post.title,
    description: post.metaDescription,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.metaDescription,
      type: 'article',
      publishedTime: post.publishDate,
      authors: [post.author],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.metaDescription,
    },
  };
}

function renderMarkdownContent(content: string) {
  return content.split('\n').map((line, index) => {
    // Handle headers
    if (line.startsWith('### ')) {
      return (
        <h3 key={index} className="mt-8 mb-4 font-serif text-xl font-bold text-slate-800">
          {line.replace('### ', '')}
        </h3>
      );
    }
    if (line.startsWith('## ')) {
      return (
        <h2 key={index} className="mt-10 mb-6 font-serif text-2xl font-bold text-[#7c5cbf]">
          {line.replace('## ', '')}
        </h2>
      );
    }
    if (line.startsWith('# ')) {
      return (
        <h1 key={index} className="mt-8 mb-6 font-serif text-3xl font-bold text-slate-800">
          {line.replace('# ', '')}
        </h1>
      );
    }
    
    // Handle empty lines
    if (line.trim() === '') {
      return <br key={index} />;
    }
    
    // Handle bold text (**text**)
    const boldRegex = /\*\*(.*?)\*\*/g;
    let processedLine = line;
    const boldMatches = line.match(boldRegex);
    
    if (boldMatches) {
      boldMatches.forEach(match => {
        const boldText = match.replace(/\*\*/g, '');
        processedLine = processedLine.replace(match, `<strong>${boldText}</strong>`);
      });
    }

    // Handle list items
    if (line.startsWith('- ')) {
      return (
        <li key={index} className="mb-2 text-slate-700">
          <span dangerouslySetInnerHTML={{ __html: processedLine.replace('- ', '') }} />
        </li>
      );
    }
    
    // Regular paragraphs
    return (
      <p key={index} className="mb-4 text-slate-700 leading-relaxed">
        <span dangerouslySetInnerHTML={{ __html: processedLine }} />
      </p>
    );
  });
}

function getRelatedPosts(currentPost: BlogPost, limit = 3): BlogPost[] {
  return blogPosts
    .filter(post => post.id !== currentPost.id && post.category === currentPost.category)
    .slice(0, limit);
}

export default function BlogPostPage({ params }: PageProps) {
  const post = blogPosts.find((post) => post.id === params.slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post);

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        {/* Back to Blog */}
        <Link
          href="/blog"
          className="inline-flex items-center text-sm font-medium text-[#7c5cbf] hover:text-[#6949a3] transition-colors mb-8"
        >
          ← Back to Blog
        </Link>

        {/* Article Header */}
        <header className="mb-12">
          <div className="mb-4">
            <span className="rounded-full bg-[#c4637e]/10 px-4 py-2 text-sm font-medium text-[#c4637e]">
              {post.category}
            </span>
          </div>
          
          <h1 className="font-serif text-4xl font-bold text-slate-800 sm:text-5xl">
            {post.title}
          </h1>
          
          <div className="mt-6 flex items-center gap-4 text-sm text-slate-600">
            <span className="font-medium">{post.author}</span>
            <span>·</span>
            <time dateTime={post.publishDate}>
              {new Date(post.publishDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </time>
            <span>·</span>
            <span>{post.readTime} min read</span>
          </div>
        </header>

        {/* Article Content */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/60">
            {renderMarkdownContent(post.content)}
          </div>
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="mt-12 pt-8 border-t border-slate-200">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">
              Tags
            </h3>
            <div className="flex flex-wrap gap-2">
              {post.tags.map(tag => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Lead Gen CTA */}
        <div className="mt-12">
          <div className="rounded-2xl bg-gradient-to-br from-[#7c5cbf] to-[#c4637e] p-8 text-center text-white">
            <h3 className="font-serif text-2xl font-bold">
              Find a Clinic Near You
            </h3>
            <p className="mt-3 text-white/90 max-w-md mx-auto">
              Ready to take the next step? Connect with fertility specialists who can help you on your journey.
            </p>
            <a
              href="mailto:sol@executiveintelligence.ai?subject=Fertility Clinic Inquiry"
              className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-[#7c5cbf] transition hover:bg-slate-50"
            >
              Get Personal Recommendations
            </a>
          </div>
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mt-16">
            <h2 className="font-serif text-2xl font-bold text-slate-800 mb-8">
              Related Articles
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedPosts.map(relatedPost => (
                <Link
                  key={relatedPost.id}
                  href={`/blog/${relatedPost.id}`}
                  className="group block"
                >
                  <article className="rounded-xl bg-white p-6 shadow-sm border border-slate-200/60 transition-all hover:shadow-md hover:-translate-y-1">
                    <div className="mb-3">
                      <span className="rounded-full bg-[#c4637e]/10 px-3 py-1 text-xs font-medium text-[#c4637e]">
                        {relatedPost.category}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-slate-800 group-hover:text-[#7c5cbf] transition-colors">
                      {relatedPost.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">
                      {relatedPost.metaDescription.length > 100
                        ? relatedPost.metaDescription.substring(0, 100) + '...'
                        : relatedPost.metaDescription}
                    </p>
                    <div className="mt-4 text-xs text-slate-500">
                      {relatedPost.readTime} min read
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Medical Disclaimer */}
        <div className="mt-16 p-6 bg-slate-50 rounded-xl border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-2">Medical Disclaimer</h3>
          <p className="text-sm text-slate-600">
            This content is for informational purposes only and not medical advice. 
            Please consult with a qualified healthcare provider for personalized medical guidance.
          </p>
        </div>
      </article>
    </div>
  );
}