"use client";

import React, { useMemo, useState } from "react";
import {
  Search,
  LayoutGrid,
  HardDrive,
  ShieldCheck,
  Headphones,
  Laptop,
  Newspaper,
  Wrench,
  Mail,
  MessageCircle,
  ArrowRight,
  X,
  Clock,
} from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  BlogPost,
  COMPANY_INFO,
} from "@/data/mockData";
import { useStore } from "@/context/StoreContext";

const POSTS_PER_PAGE = 6;

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "Data Recovery": HardDrive,
  "Cyber Security": ShieldCheck,
  "IT Support": Headphones,
  "Laptop Tips": Laptop,
  "Tech News": Newspaper,
  "Tips & Tricks": Wrench,
};

export default function BlogPage() {
  const { showToast } = useStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const filteredPosts = useMemo(() => {
    let posts = [...BLOG_POSTS];
    if (selectedCategory) {
      posts = posts.filter((p) => p.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return posts;
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    showToast(`Subscribed ${newsletterEmail} to blog updates!`);
    setNewsletterEmail("");
  };

  return (
    <div className="bg-[#f4f7fc]">
      {/* Dark Navy Blog Hero */}
      <section className="navy-gradient text-white py-10 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-extrabold">Our Blog</h1>
            <p className="text-sm sm:text-base text-blue-100 max-w-xl">
              Expert Tips, Tech Insights and Latest Updates on IT Solutions
            </p>
          </div>
          {selectedCategory && (
            <button
              onClick={() => {
                setSelectedCategory(null);
                setCurrentPage(1);
              }}
              className="self-start px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-xs font-bold cursor-pointer"
            >
              Clear filter: {selectedCategory} &times;
            </button>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 2/3: Articles Grid */}
          <div className="lg:col-span-8 space-y-6">
            {paginatedPosts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#dce6f7] p-10 text-center card-shadow space-y-3">
                <p className="font-bold text-[#0f1e3a]">No articles matched your search.</p>
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSearchQuery("");
                  }}
                  className="px-5 py-2 rounded-full bg-[#0b63e5] text-white text-xs font-bold cursor-pointer"
                >
                  Show All Articles
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {paginatedPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-white rounded-2xl border border-[#dce6f7] card-shadow overflow-hidden flex flex-col hover:border-[#0b63e5] transition"
                  >
                    <div className="relative h-40 bg-slate-100">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3 bg-[#0b63e5] text-white rounded-lg px-2.5 py-1 text-center leading-tight shadow">
                        <div className="text-sm font-extrabold">{post.dateDay}</div>
                        <div className="text-[10px] font-semibold uppercase">
                          {post.dateMonth}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col">
                      <span className="inline-block self-start px-2.5 py-0.5 rounded-full bg-[#eef4ff] text-[#0b63e5] text-[11px] font-bold mb-2">
                        {post.category}
                      </span>
                      <h2 className="font-extrabold text-sm sm:text-[15px] text-[#0f1e3a] leading-snug mb-2">
                        {post.title}
                      </h2>
                      <p className="text-xs text-[#4b5e7c] leading-relaxed line-clamp-3 mb-4 flex-1">
                        {post.excerpt}
                      </p>
                      <button
                        onClick={() => setActivePost(post)}
                        className="self-end inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0b63e5] hover:bg-[#094ec0] text-white text-xs font-bold transition cursor-pointer"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Pagination */}
            <div className="flex items-center gap-2">
              {Array.from({ length: totalPages }).map((_, idx) => {
                const pageNum = idx + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-9 h-9 rounded-lg text-xs font-bold transition cursor-pointer ${
                      currentPage === pageNum
                        ? "bg-[#0b63e5] text-white shadow"
                        : "bg-white border border-[#dce6f7] text-[#1d2d4a] hover:bg-[#eef4ff]"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              {currentPage < totalPages && (
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="px-4 h-9 rounded-lg bg-white border border-[#dce6f7] text-xs font-bold text-[#1d2d4a] hover:bg-[#eef4ff] cursor-pointer"
                >
                  Next &rarr;
                </button>
              )}
            </div>
          </div>

          {/* Right 1/3 Sidebar */}
          <aside className="lg:col-span-4 space-y-5">
            {/* Search Box */}
            <div className="bg-white rounded-2xl border border-[#dce6f7] p-3 card-shadow">
              <div className="flex rounded-xl border border-[#d6e2f5] overflow-hidden">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder="Search articles..."
                  className="flex-1 px-3.5 py-2.5 text-sm outline-none"
                />
                <button
                  type="button"
                  aria-label="Search articles"
                  className="px-4 bg-[#0b63e5] text-white flex items-center justify-center"
                >
                  <Search className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl border border-[#dce6f7] p-5 card-shadow">
              <div className="flex items-center gap-2 pb-3 border-b border-[#eaf1fb] mb-3">
                <LayoutGrid className="w-5 h-5 text-[#0b63e5]" />
                <h3 className="font-extrabold text-base text-[#0f1e3a]">Categories</h3>
              </div>
              <ul className="space-y-1.5">
                {BLOG_CATEGORIES.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat.name] || Wrench;
                  const active = selectedCategory === cat.name;
                  return (
                    <li key={cat.name}>
                      <button
                        onClick={() => {
                          setSelectedCategory(active ? null : cat.name);
                          setCurrentPage(1);
                        }}
                        className={`w-full px-3 py-2 rounded-xl flex items-center justify-between text-xs sm:text-sm font-semibold transition cursor-pointer ${
                          active
                            ? "bg-[#0b63e5] text-white"
                            : "text-[#1d2d4a] hover:bg-[#eef4ff]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={`w-4 h-4 ${
                              active ? "text-white" : "text-[#0b63e5]"
                            }`}
                          />
                          <span>{cat.name}</span>
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-[#eef4ff] text-[#0b63e5]"
                          }`}
                        >
                          {cat.count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Newsletter Card */}
            <div className="bg-[#eef4ff] rounded-2xl border border-[#d6e4fb] p-5 card-shadow space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0b63e5] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <h3 className="font-extrabold text-sm sm:text-base text-[#0f1e3a]">
                  Subscribe to Our Newsletter
                </h3>
              </div>
              <p className="text-xs text-[#4b5e7c] leading-relaxed">
                Get the latest tech tips and updates delivered to your inbox.
              </p>
              <form
                onSubmit={handleNewsletter}
                className="flex rounded-xl bg-white border border-[#d6e2f5] overflow-hidden p-1"
              >
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-2.5 py-2 text-xs outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#0b63e5] hover:bg-[#094ec0] text-white text-xs font-bold transition cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </aside>
        </div>

        {/* Bottom Help Strip */}
        <div className="bg-[#eef4ff] rounded-2xl border border-[#d6e4fb] p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white text-[#0b63e5] flex items-center justify-center shadow-xs shrink-0">
              <Headphones className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <div className="font-extrabold text-[#0f1e3a]">Need Help?</div>
              <div className="text-[#4b5e7c]">Get expert advice from our IT specialists.</div>
            </div>
          </div>

          <a
            href={`https://wa.me/91${COMPANY_INFO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-full bg-white text-[#25D366] flex items-center justify-center shadow-xs shrink-0">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <div className="font-extrabold text-[#0f1e3a]">Chat on WhatsApp</div>
              <div className="font-bold text-[#0b63e5]">{COMPANY_INFO.whatsappDisplay}</div>
            </div>
          </a>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white text-[#0b63e5] flex items-center justify-center shadow-xs shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <div className="font-extrabold text-[#0f1e3a]">Email Us</div>
              <div className="font-bold text-[#0b63e5] break-all">
                {COMPANY_INFO.email}
              </div>
            </div>
          </div>

          <div className="font-script text-3xl text-[#0b63e5] lg:text-right underline decoration-blue-400/70">
            Stay Connected!
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto shadow-2xl border border-[#dce6f7] relative">
            <button
              onClick={() => setActivePost(null)}
              aria-label="Close article"
              className="sticky top-4 float-right mr-4 mt-4 z-10 w-9 h-9 rounded-full bg-white/90 shadow border border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={activePost.image}
              alt={activePost.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="px-3 py-1 rounded-full bg-[#eef4ff] text-[#0b63e5] font-bold">
                  {activePost.category}
                </span>
                <span className="text-[#4b5e7c] font-semibold">
                  {activePost.dateDay} {activePost.dateMonth}
                </span>
                <span className="flex items-center gap-1 text-[#4b5e7c]">
                  <Clock className="w-3.5 h-3.5" />
                  {activePost.readTime}
                </span>
              </div>
              <h2 className="text-2xl font-extrabold text-[#0f1e3a]">
                {activePost.title}
              </h2>
              <div className="space-y-3 text-sm text-[#324566] leading-relaxed">
                {activePost.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
