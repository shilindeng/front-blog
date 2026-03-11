import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const featuredPosts = [
  {
    slug: "the-art-of-minimalism",
    title: "The Art of Minimalism in Digital Spaces",
    excerpt:
      "Exploring how reducing clutter can lead to more focused and intentional digital experiences.",
    date: "Oct 12, 2026",
    category: "Design",
    image: "https://picsum.photos/seed/minimal/800/600",
  },
  {
    slug: "finding-focus",
    title: "Finding Focus in a Noisy World",
    excerpt:
      "Practical strategies for maintaining concentration when everything is designed to distract you.",
    date: "Sep 28, 2026",
    category: "Lifestyle",
    image: "https://picsum.photos/seed/focus/800/600",
  },
];

const recentPosts = [
  {
    slug: "typography-matters",
    title: "Why Typography Matters More Than Ever",
    date: "Sep 15, 2026",
    category: "Design",
  },
  {
    slug: "building-habits",
    title: "Building Habits That Actually Stick",
    date: "Aug 30, 2026",
    category: "Productivity",
  },
  {
    slug: "color-theory",
    title: "A Gentle Introduction to Color Theory",
    date: "Aug 12, 2026",
    category: "Design",
  },
];

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6">
      {/* Hero Section */}
      <section className="py-24 md:py-32 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E5E5E5]/50 text-xs font-medium tracking-wide uppercase text-[#525252] mb-8">
          <span className="w-2 h-2 rounded-full bg-[#1A1A1A] animate-pulse"></span>
          New article published
        </div>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight text-[#1A1A1A] max-w-4xl leading-[1.1] mb-8">
          Thoughts on design, <br className="hidden md:block" />
          <span className="italic text-[#737373]">technology</span> & life.
        </h1>
        <p className="text-[#525252] text-lg md:text-xl max-w-2xl leading-relaxed mb-12">
          I write about creating meaningful digital experiences, finding balance
          in a hyper-connected world, and the beauty of simple things.
        </p>
      </section>

      {/* Featured Articles */}
      <section className="py-16 border-t border-[#E5E5E5]">
        <div className="flex items-center justify-between mb-12">
          <h2 className="font-serif text-3xl">Featured Essays</h2>
          <Link
            href="/articles"
            className="text-sm font-medium flex items-center gap-1 hover:text-[#737373] transition-colors"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {featuredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/3] mb-6 overflow-hidden rounded-2xl bg-[#E5E5E5]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-[#737373] mb-3">
                <span>{post.category}</span>
                <span className="w-1 h-1 rounded-full bg-[#D4D4D4]"></span>
                <span>{post.date}</span>
              </div>
              <h3 className="font-serif text-2xl mb-3 group-hover:text-[#737373] transition-colors">
                {post.title}
              </h3>
              <p className="text-[#525252] leading-relaxed line-clamp-2">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Notes */}
      <section className="py-16 border-t border-[#E5E5E5]">
        <h2 className="font-serif text-3xl mb-12">Recent Notes</h2>
        <div className="flex flex-col">
          {recentPosts.map((post, index) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`group py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                index !== 0 ? "border-t border-[#E5E5E5]" : ""
              }`}
            >
              <h3 className="font-serif text-xl group-hover:text-[#737373] transition-colors">
                {post.title}
              </h3>
              <div className="flex items-center gap-4 text-sm text-[#737373]">
                <span className="uppercase tracking-wider text-xs">
                  {post.category}
                </span>
                <span className="hidden md:block w-8 h-px bg-[#E5E5E5]"></span>
                <span>{post.date}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
