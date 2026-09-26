import { useState } from 'react';
import { BLOG_POSTS, SITE_INFO } from '../data/siteData';
import { BlogPost, PageRoute, ModalType } from '../types';
import { Calendar, Clock, ArrowRight, Tag, BookOpen, X, Heart } from 'lucide-react';

interface BlogPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenModal?: (type: ModalType) => void;
}

export function BlogPage({ onNavigate, onOpenModal }: BlogPageProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="bg-[#49B7C9] text-[#FAF8F4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center space-y-4">
          <span className="inline-block px-4 py-1 rounded-full bg-white/20 text-xs sm:text-sm font-bold tracking-wider uppercase">
            Stories & Community News
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold font-serif leading-tight">
            TOLA Blog & Updates
          </h1>
          <p className="text-lg sm:text-xl text-[#FAF8F4]/95 max-w-2xl mx-auto font-light leading-relaxed">
            Discover community spotlights, inclusive event highlights like Sneakers & Smiles, and
            actionable insights into special needs care and youth mentorship.
          </p>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="bg-[#FAF8F4] py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {/* Featured Post Card */}
          {BLOG_POSTS.length > 0 && (
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-sm border border-stone-200 overflow-hidden hover:shadow-md transition-shadow">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 rounded-2xl overflow-hidden aspect-16/10 shadow-md">
                  <img
                    src={BLOG_POSTS[0].image}
                    alt={BLOG_POSTS[0].title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#0791AE]">
                    <span className="px-3 py-1 rounded-full bg-[#0791AE]/10">
                      {BLOG_POSTS[0].category}
                    </span>
                    <span className="flex items-center gap-1 text-stone-500">
                      <Calendar className="w-3.5 h-3.5" />
                      {BLOG_POSTS[0].date}
                    </span>
                    <span className="flex items-center gap-1 text-stone-500">
                      <Clock className="w-3.5 h-3.5" />
                      {BLOG_POSTS[0].readTime}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-bold font-serif text-stone-900 leading-snug">
                    {BLOG_POSTS[0].title}
                  </h2>

                  <p className="text-stone-600 text-base sm:text-lg font-light leading-relaxed">
                    {BLOG_POSTS[0].excerpt}
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => setSelectedPost(BLOG_POSTS[0])}
                      className="px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider bg-[#D2A933] hover:bg-[#b89025] text-white shadow-xs transition-all flex items-center gap-2"
                    >
                      <span>Read Full Story</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Secondary Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_POSTS.slice(1).map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-stone-200 flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div className="space-y-4">
                  <div className="rounded-2xl overflow-hidden aspect-16/9 bg-stone-100 shadow-inner">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#0791AE]">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0791AE]/10">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-stone-500">
                      <Calendar className="w-3.5 h-3.5" />
                      {post.date}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold font-serif text-stone-900 leading-snug">
                    {post.title}
                  </h3>

                  <p className="text-stone-600 text-sm sm:text-base font-light leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-stone-100 mt-6 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedPost(post)}
                    className="inline-flex items-center gap-1.5 text-[#0791AE] font-bold text-sm hover:underline uppercase tracking-wider"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-stone-400">{post.readTime}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Full Article Reading Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-200">
            {/* Modal Image Header */}
            <div className="relative h-64 sm:h-80 w-full bg-stone-900">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-cover opacity-90"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
                aria-label="Close article modal"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="px-3 py-1 rounded-full bg-[#D2A933] text-xs font-bold uppercase tracking-wider">
                  {selectedPost.category}
                </span>
              </div>
            </div>

            {/* Article Content */}
            <div className="p-6 sm:p-10 space-y-6 max-h-[60vh] overflow-y-auto">
              <div>
                <div className="flex items-center gap-3 text-xs text-stone-500 mb-2">
                  <span>{selectedPost.date}</span>
                  <span>•</span>
                  <span>{selectedPost.readTime}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold font-serif text-stone-900">
                  {selectedPost.title}
                </h2>
              </div>

              <div className="space-y-4 text-stone-700 text-base sm:text-lg leading-relaxed font-light">
                {selectedPost.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPost(null);
                    onOpenModal ? onOpenModal('donate') : onNavigate('donation');
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#D2A933] text-white font-bold hover:bg-[#b89025] flex items-center gap-2 transition-colors text-sm uppercase tracking-wider cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-white" />
                  <span>Support Our Community Events</span>
                </button>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-6 py-2.5 rounded-full border border-stone-300 text-stone-700 font-bold hover:bg-stone-100 transition-colors text-sm"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
