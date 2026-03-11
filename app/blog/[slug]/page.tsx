import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// This would normally come from a database or CMS
const getPostData = (slug: string) => {
  return {
    slug,
    title: slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
    date: "Oct 12, 2026",
    category: "Design",
    readTime: "5 min read",
    image: `https://picsum.photos/seed/${slug}/1200/800`,
    content: `
      <p class="lead">In a world overflowing with information, the ability to distill complex ideas into simple, elegant solutions is a superpower. Minimalism isn't just about having less; it's about making room for more of what matters.</p>
      
      <h2>The Core Principles</h2>
      <p>When we talk about minimalism in digital spaces, we are referring to the intentional reduction of elements to their most essential forms. This doesn't mean stripping away character or utility. Instead, it's about finding the perfect balance where nothing can be added or removed without diminishing the overall experience.</p>
      
      <p>Consider the interfaces you use daily. The ones that feel the most intuitive are often the ones that present you with the fewest choices at any given moment. They guide your attention rather than demanding it.</p>
      
      <blockquote>"Perfection is achieved, not when there is nothing more to add, but when there is nothing left to take away." — Antoine de Saint-Exupéry</blockquote>
      
      <h2>Designing for Intent</h2>
      <p>Every pixel on a screen should serve a purpose. If an element doesn't contribute to the user's goal or the narrative you're trying to convey, it's noise. By eliminating this noise, we amplify the signal.</p>
      
      <ul>
        <li><strong>Whitespace is active:</strong> It's not just empty space; it's the breathing room that allows content to shine.</li>
        <li><strong>Typography is hierarchy:</strong> A well-chosen typeface and thoughtful sizing can communicate structure more effectively than boxes and borders.</li>
        <li><strong>Color has meaning:</strong> Use color sparingly to draw attention to interactive elements or to convey state, rather than as mere decoration.</li>
      </ul>
      
      <h2>The Psychological Impact</h2>
      <p>Cluttered interfaces increase cognitive load. When users are bombarded with options, pop-ups, and dense text, their ability to process information degrades. A minimalist approach respects the user's cognitive limits, leading to a calmer, more focused interaction.</p>
      
      <p>Ultimately, the art of minimalism is an ongoing practice of editing. It requires discipline to resist the urge to add "just one more feature" and the courage to stand behind a design that feels almost uncomfortably simple.</p>
    `,
  };
};

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const resolvedParams = await params;
  const post = getPostData(resolvedParams.slug);

  return (
    <article className="max-w-3xl mx-auto px-6 py-24">
      <Link
        href="/articles"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#737373] hover:text-[#1A1A1A] transition-colors mb-12"
      >
        <ArrowLeft size={16} /> Back to articles
      </Link>

      <header className="mb-16 text-center">
        <div className="flex items-center justify-center gap-3 text-xs font-medium uppercase tracking-widest text-[#737373] mb-6">
          <span>{post.category}</span>
          <span className="w-1 h-1 rounded-full bg-[#D4D4D4]"></span>
          <span>{post.date}</span>
          <span className="w-1 h-1 rounded-full bg-[#D4D4D4]"></span>
          <span>{post.readTime}</span>
        </div>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1] mb-8">
          {post.title}
        </h1>
      </header>

      <div className="relative w-full aspect-[16/9] md:aspect-[2/1] mb-16 rounded-2xl overflow-hidden bg-[#E5E5E5]">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div
        className="prose prose-lg prose-neutral max-w-none text-[#525252] prose-headings:font-serif prose-headings:text-[#1A1A1A] prose-a:text-[#1A1A1A] prose-a:underline-offset-4 hover:prose-a:text-[#737373] prose-blockquote:border-l-[#1A1A1A] prose-blockquote:text-[#1A1A1A] prose-blockquote:font-serif prose-blockquote:italic prose-li:marker:text-[#A3A3A3]"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <footer className="mt-24 pt-12 border-t border-[#E5E5E5] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#E5E5E5] overflow-hidden relative">
            <Image
              src="https://picsum.photos/seed/avatar/100/100"
              alt="Author"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <p className="font-medium text-[#1A1A1A]">Written by Lumina</p>
            <p className="text-sm text-[#737373]">Designer & Developer</p>
          </div>
        </div>
        <div className="flex gap-4">
          <button className="px-4 py-2 rounded-full border border-[#E5E5E5] text-sm font-medium hover:bg-[#FAFAFA] transition-colors">
            Share on Twitter
          </button>
          <button className="px-4 py-2 rounded-full border border-[#E5E5E5] text-sm font-medium hover:bg-[#FAFAFA] transition-colors">
            Copy Link
          </button>
        </div>
      </footer>
    </article>
  );
}
