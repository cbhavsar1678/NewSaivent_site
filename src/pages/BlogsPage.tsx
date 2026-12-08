import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import type { BlogPost, ModalMode, PageRoute } from '../types';
import { BLOG_POSTS, buildWhatsAppUrl } from '../data/portalData';
import { ImageWithFallback } from '../components/ImageWithFallback';

interface BlogsPageProps {
  activeSlug: string | null;
  onSelectBlog: (slug: string | null) => void;
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (mode: ModalMode, prefill?: string) => void;
}

const BLOG_CATEGORIES: ('All' | BlogPost['category'])[] = [
  'All',
  'Buying & Legal',
  'Localities',
  'GIFT City & Leasing',
  'NRI Advisory',
];

export function BlogsPage({
  activeSlug,
  onSelectBlog,
  onNavigate,
  onOpenModal,
}: BlogsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | BlogPost['category']
  >('All');
  const [query, setQuery] = useState('');

  const activePost = useMemo(
    () => (activeSlug ? BLOG_POSTS.find((p) => p.slug === activeSlug) : null),
    [activeSlug]
  );

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchCat =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchQ =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [selectedCategory, query]);

  // Dedicated Individual Blog Article Page View
  if (activePost) {
    const relatedPosts = BLOG_POSTS.filter((p) => p.id !== activePost.id).slice(
      0,
      3
    );

    return (
      <article className="max-w-[1000px] mx-auto px-6 pb-20">
        {/* Breadcrumb & Back Link */}
        <div className="pt-10 pb-6 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-stone-500"
          >
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-amber-800 transition-colors cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onSelectBlog(null)}
              className="hover:text-amber-800 transition-colors cursor-pointer"
            >
              Blogs
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-amber-800 font-semibold">
              {activePost.category}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onSelectBlog(null)}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-stone-700 hover:text-amber-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Articles
          </button>
        </div>

        {/* Article Header */}
        <header className="pt-10 pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-3">
            <span className="font-bold text-amber-800 uppercase tracking-[0.12em]">
              {activePost.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{activePost.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{activePost.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>By {activePost.author}</span>
          </div>

          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-stone-900 leading-[1.14] text-balance">
            {activePost.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed max-w-3xl">
            {activePost.excerpt}
          </p>
        </header>

        {/* Feature Image */}
        <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 mb-10 shadow-sm">
          <ImageWithFallback
            src={activePost.image}
            alt={activePost.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Key Takeaways Summary */}
        <section
          aria-label="Key Takeaways"
          className="rounded-2xl bg-white border border-stone-200 p-6 sm:p-8 shadow-xs mb-10"
        >
          <p className="text-xs font-bold tracking-[0.16em] uppercase text-amber-800 mb-4">
            Key Takeaways
          </p>
          <ul className="space-y-3">
            {activePost.keyTakeaways.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm text-stone-700 leading-relaxed"
              >
                <CheckCircle2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Full Article Prose Sections */}
        <div className="space-y-10 max-w-3xl">
          {activePost.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-stone-900 leading-snug">
                {section.heading}
              </h2>
              {section.paragraphs.map((para) => (
                <p
                  key={para}
                  className="text-[15px] sm:text-base text-stone-700 leading-[1.75]"
                >
                  {para}
                </p>
              ))}
              {section.bullets && (
                <ul className="space-y-2.5 pl-5 list-disc text-sm sm:text-[15px] text-stone-700 leading-relaxed">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Independent Legal & Tax Guidance Box */}
        <div className="mt-12 p-5 sm:p-6 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs sm:text-sm text-stone-700 leading-relaxed">
          <ShieldCheck className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" />
          <p>
            <strong className="text-stone-900">Advisory Notice:</strong> This
            article is for general real estate guidance in Gandhinagar and GIFT
            City and does not constitute formal legal, title, or tax advice.
            Always confirm project disclosures on{' '}
            <a
              href="https://gujrera.gujarat.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-900 underline font-medium"
            >
              gujrera.gujarat.gov.in
            </a>{' '}
            and live Jantri values on{' '}
            <a
              href="https://garvi.gujarat.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-amber-900 underline font-medium"
            >
              garvi.gujarat.gov.in
            </a>{' '}
            with an independent property advocate and chartered accountant.
          </p>
        </div>

        {/* Action Strip */}
        <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-stone-900 text-stone-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] uppercase text-amber-400">
              Next Step
            </p>
            <h3 className="font-serif-display text-2xl font-semibold text-white mt-1">
              Have a Question About This Topic?
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate(activePost.relatedRoute)}
              className="px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-white text-xs font-bold tracking-[0.1em] uppercase transition-colors cursor-pointer"
            >
              {activePost.relatedRouteLabel}
            </button>
            <a
              href={buildWhatsAppUrl(
                `Hello Saiven Realty, I read your guide "${activePost.title}" and would like to discuss my requirement.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold tracking-[0.1em] uppercase transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Desk
            </a>
          </div>
        </div>

        {/* Related Articles */}
        <section className="mt-16 pt-12 border-t border-stone-200">
          <div className="flex items-center justify-between gap-4 mb-7">
            <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-stone-900">
              More Guides from Saiven Realty
            </h2>
            <button
              type="button"
              onClick={() => onSelectBlog(null)}
              className="text-xs font-bold tracking-[0.1em] uppercase text-amber-800 hover:text-amber-950 cursor-pointer"
            >
              View All →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-stone-200 rounded-2xl p-5 flex flex-col justify-between shadow-xs hover:border-amber-700/40 transition-colors"
              >
                <div>
                  <p className="text-xs text-stone-500 mb-2">
                    <span className="font-semibold text-amber-800">
                      {post.category}
                    </span>{' '}
                    · {post.readTime}
                  </p>
                  <h3 className="font-serif-display text-xl font-semibold text-stone-900 leading-snug mb-2">
                    <button
                      type="button"
                      onClick={() => onSelectBlog(post.slug)}
                      className="text-left hover:text-amber-800 transition-colors cursor-pointer"
                    >
                      {post.title}
                    </button>
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectBlog(post.slug)}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-amber-800 hover:text-amber-950 cursor-pointer self-start"
                >
                  Read Guide <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </article>
            ))}
          </div>
        </section>
      </article>
    );
  }

  // Blog Directory Index Page
  const featuredPost = BLOG_POSTS[0];

  return (
    <div className="max-w-[1200px] mx-auto px-6 pb-20">
      {/* Hero */}
      <section className="pt-14 pb-10 text-center">
        <p className="text-xs font-bold tracking-[0.2em] uppercase text-amber-800 mb-3">
          Saiven Realty Advisory Journal
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl lg:text-[54px] font-semibold text-stone-900 leading-[1.12] mb-5 text-balance">
          Gandhinagar &amp; GIFT City Real Estate Guides &amp; Blogs
        </h1>
        <p className="text-sm sm:text-base text-stone-600 max-w-3xl mx-auto leading-relaxed">
          Practical buyer due diligence, Gujarat stamp duty and Jantri
          breakdowns, micro-market comparisons, corporate leasing checklists,
          and NRI advisory notes from our Kudasan desk.
        </p>
      </section>

      {/* Featured Article Split */}
      {selectedCategory === 'All' && !query.trim() && (
        <section
          aria-label="Featured Article"
          className="mb-12 bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <button
            type="button"
            onClick={() => onSelectBlog(featuredPost.slug)}
            className="lg:col-span-6 min-h-[260px] lg:h-full overflow-hidden bg-stone-100 text-left cursor-pointer group"
          >
            <ImageWithFallback
              src={featuredPost.image}
              alt={featuredPost.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
          <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-3">
              <span className="font-bold uppercase tracking-[0.12em] text-amber-800">
                Featured · {featuredPost.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{featuredPost.publishedDate}</span>
              <span aria-hidden="true">·</span>
              <span>{featuredPost.readTime}</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold text-stone-900 leading-tight">
              <button
                type="button"
                onClick={() => onSelectBlog(featuredPost.slug)}
                className="text-left hover:text-amber-800 transition-colors cursor-pointer"
              >
                {featuredPost.title}
              </button>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone-600 leading-relaxed">
              {featuredPost.excerpt}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectBlog(featuredPost.slug)}
                className="px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-100 text-xs font-bold tracking-[0.12em] uppercase inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                Read Full Guide <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/buying-guide')}
                className="text-xs font-semibold text-amber-800 hover:underline cursor-pointer"
              >
                Try Stamp Duty Calculator
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Filter & Search Bar */}
      <section
        aria-label="Filter Blog Articles"
        className="bg-white border border-stone-200 rounded-2xl p-5 sm:p-6 shadow-xs mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
      >
        <div
          role="tablist"
          aria-label="Blog topics"
          className="flex flex-wrap gap-2"
        >
          {BLOG_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-stone-900 text-amber-100'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides..."
            aria-label="Search blog guides"
            className="w-full rounded-xl bg-[#FAF8F5] border border-stone-300 pl-10 pr-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-amber-700 focus:outline-none"
          />
        </div>
      </section>

      {/* Articles Grid */}
      {filteredPosts.length > 0 ? (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-stone-200 rounded-2xl overflow-hidden shadow-xs flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md hover:border-amber-700/40"
            >
              <button
                type="button"
                onClick={() => onSelectBlog(post.slug)}
                className="h-48 overflow-hidden bg-stone-100 text-left cursor-pointer group"
              >
                <ImageWithFallback
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>

              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-2.5">
                    <span className="font-semibold text-amber-800">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.publishedDate}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="font-serif-display text-2xl font-semibold text-stone-900 leading-snug mb-3">
                    <button
                      type="button"
                      onClick={() => onSelectBlog(post.slug)}
                      className="text-left hover:text-amber-800 transition-colors cursor-pointer"
                    >
                      {post.title}
                    </button>
                  </h2>

                  <p className="text-sm text-stone-600 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onSelectBlog(post.slug)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.1em] uppercase text-amber-800 hover:text-amber-950 transition-colors cursor-pointer"
                  >
                    Read Full Article <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center shadow-xs mb-16">
          <h2 className="font-serif-display text-2xl font-semibold text-stone-900">
            No articles match your search
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            Try clearing your search term or selecting a different topic.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-stone-900 text-amber-100 text-xs font-semibold uppercase tracking-[0.1em] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Filters
          </button>
        </div>
      )}

      {/* Advisory Consultation Banner */}
      <section className="rounded-2xl bg-white border border-stone-200 p-7 sm:p-10 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-amber-800">
            Tailored Property Shortlisting
          </p>
          <h2 className="font-serif-display text-3xl font-semibold text-stone-900 mt-1.5">
            Want Project-Specific Guidance Before You Visit?
          </h2>
          <p className="mt-2 text-sm text-stone-600 leading-relaxed">
            Share your preferred micro-market, configuration, and budget so our
            Kudasan team can prepare verified options and RERA details for your
            review.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onOpenModal('requirement')}
            className="px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-100 text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer"
          >
            Post Requirement
          </button>
          <a
            href={buildWhatsAppUrl(
              'Hello Saiven Realty, I would like project-specific guidance for Gandhinagar / GIFT City.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold tracking-[0.1em] uppercase transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Support
          </a>
        </div>
      </section>
    </div>
  );
}
