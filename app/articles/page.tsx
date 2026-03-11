import Link from "next/link";
import Image from "next/image";

const allPosts = [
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
  {
    slug: "typography-matters",
    title: "Why Typography Matters More Than Ever",
    excerpt:
      "In an era of endless content, the way words are presented is just as important as the words themselves.",
    date: "Sep 15, 2026",
    category: "Design",
    image: "https://picsum.photos/seed/type/800/600",
  },
  {
    slug: "building-habits",
    title: "Building Habits That Actually Stick",
    excerpt:
      "A deep dive into the psychology of habit formation and how to create lasting change.",
    date: "Aug 30, 2026",
    category: "Productivity",
    image: "https://picsum.photos/seed/habit/800/600",
  },
  {
    slug: "color-theory",
    title: "A Gentle Introduction to Color Theory",
    excerpt:
      "Understanding the basics of color and how to use it effectively in your designs.",
    date: "Aug 12, 2026",
    category: "Design",
    image: "https://picsum.photos/seed/color/800/600",
  },
  {
    slug: "the-value-of-boredom",
    title: "The Hidden Value of Boredom",
    excerpt:
      "Why we need to stop filling every empty moment with stimulation and embrace the quiet.",
    date: "Jul 22, 2026",
    category: "Lifestyle",
    image: "https://picsum.photos/seed/bored/800/600",
  },
];

export default function Articles() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-24">
      <header className="mb-20 text-center max-w-2xl mx-auto">
        <h1 className="font-serif text-5xl md:text-6xl mb-6">Writing</h1>
        <p className="text-[#525252] text-lg leading-relaxed">
          A collection of thoughts, essays, and notes on design, technology, and
          the pursuit of a meaningful life.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {allPosts.map((post) => (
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
            <h3 className="font-serif text-2xl mb-3 group-hover:text-[#737373] transition-colors leading-snug">
              {post.title}
            </h3>
            <p className="text-[#525252] leading-relaxed line-clamp-3 text-sm">
              {post.excerpt}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
