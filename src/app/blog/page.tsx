import { Metadata } from 'next';
import Link from 'next/link';
import { blogPosts } from '@/data/blog-posts';

export const metadata: Metadata = {
  title: 'Fertility & IVF Blog',
  description: 'Expert insights, tips, and guides about fertility treatments, IVF, and reproductive health. Stay informed on your fertility journey.',
};

function calculateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const wordCount = content.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

function getExcerpt(content: string): string {
  // Remove markdown headers and get first 200 chars
  const cleanContent = content.replace(/^#.*$/gm, '').trim();
  return cleanContent.length > 200 ? cleanContent.substring(0, 200) + '...' : cleanContent;
}

export default function BlogPage() {
  // Sort posts by publish date (newest first)
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );

  // Get unique categories for filtering
  const categories = Array.from(new Set(blogPosts.map(post => post.category)));

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        {/* Header */}
        <div className="text-center">
          <h1 className="font-serif text-4xl font-bold text-[#7c5cbf] sm:text-5xl">
            Fertility & IVF Blog
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Expert insights, tips, and guides to help you navigate your fertility journey with confidence.
          </p>
        </div>

        {/* Categories */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {categories.map(category => (
            <span
              key={category}
              className="rounded-full bg-white/60 px-4 py-2 text-sm font-medium text-[#7c5cbf] border border-[#7c5cbf]/20"
            >
              {category}
            </span>
          ))}
        </div>

        {/* Blog Posts Grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {sortedPosts.map((post) => (
            <article
              key={post.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-sm border border-slate-200/60 transition-all hover:shadow-lg hover:-translate-y-1"
            >
              <div className="p-6">
                {/* Category & Read Time */}
                <div className="flex items-center justify-between text-sm">
                  <span className="rounded-full bg-[#c4637e]/10 px-3 py-1 text-[#c4637e] font-medium">
                    {post.category}
                  </span>
                  <span className="text-slate-500">
                    {post.readTime} min read
                  </span>
                </div>

                {/* Title */}
                <h2 className="mt-4 font-serif text-xl font-bold text-slate-800 group-hover:text-[#7c5cbf] transition-colors">
                  <Link href={`/blog/${post.id}`}>
                    {post.title}
                  </Link>
                </h2>

                {/* Excerpt */}
                <p className="mt-3 text-slate-600 text-sm leading-relaxed">
                  {getExcerpt(post.content)}
                </p>

                {/* Meta */}
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="text-sm text-slate-500">
                    <span className="font-medium">{post.author}</span>
                    <span className="mx-2">·</span>
                    <time dateTime={post.publishDate}>
                      {new Date(post.publishDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </time>
                  </div>
                  <Link
                    href={`/blog/${post.id}`}
                    className="text-sm font-medium text-[#7c5cbf] hover:text-[#6949a3] transition-colors"
                  >
                    Read more →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="mx-auto max-w-2xl rounded-2xl bg-gradient-to-br from-[#7c5cbf] to-[#c4637e] p-8 text-white">
            <h3 className="font-serif text-2xl font-bold">
              Ready to Start Your Fertility Journey?
            </h3>
            <p className="mt-4 text-white/90">
              Find the right fertility clinic for your needs and connect with top specialists across the country.
            </p>
            <Link
              href="/clinics"
              className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-[#7c5cbf] transition hover:bg-slate-50"
            >
              Find Fertility Clinics
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}