import Image from "next/image";

export default function About() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-24">
      <h1 className="font-serif text-5xl md:text-6xl mb-12">About Me</h1>

      <div className="relative w-full aspect-[16/9] mb-12 rounded-2xl overflow-hidden bg-[#E5E5E5]">
        <Image
          src="https://picsum.photos/seed/workspace/1200/800"
          alt="Workspace"
          fill
          className="object-cover"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="prose prose-lg prose-neutral max-w-none text-[#525252]">
        <p className="lead text-xl text-[#1A1A1A] font-medium mb-8">
          Hello. I&apos;m a designer and developer exploring the intersection of
          technology, art, and mindful living.
        </p>

        <p className="mb-6">
          My work focuses on creating digital experiences that feel natural,
          intuitive, and respectful of the user&apos;s time and attention. I
          believe that good design should be invisible, guiding you seamlessly
          toward your goals without unnecessary friction.
        </p>

        <p className="mb-6">
          Over the past decade, I&apos;ve had the privilege of working with
          startups, non-profits, and established brands to build products that
          matter. When I&apos;m not pushing pixels or writing code, you can find
          me reading, hiking, or experimenting with analog photography.
        </p>

        <h2 className="font-serif text-3xl text-[#1A1A1A] mt-16 mb-6">
          My Approach
        </h2>

        <p className="mb-6">
          I approach every project with a beginner&apos;s mind. I strive to
          understand the core problem before jumping to solutions. My process is
          highly iterative, relying on continuous feedback and refinement.
        </p>

        <ul className="list-disc pl-6 space-y-3 mb-12">
          <li>
            <strong>Simplicity:</strong> Removing the non-essential to highlight
            what truly matters.
          </li>
          <li>
            <strong>Empathy:</strong> Designing for real people with real needs
            and constraints.
          </li>
          <li>
            <strong>Craftsmanship:</strong> Paying attention to the smallest
            details that elevate an experience from good to great.
          </li>
        </ul>

        <h2 className="font-serif text-3xl text-[#1A1A1A] mt-16 mb-6">
          Get in Touch
        </h2>

        <p>
          I&apos;m currently available for freelance projects and consulting. If
          you have a project in mind, or just want to say hello, feel free to
          reach out.
        </p>

        <p className="mt-8">
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center justify-center px-6 py-3 bg-[#1A1A1A] text-white rounded-full font-medium hover:bg-[#333333] transition-colors"
          >
            Send me an email
          </a>
        </p>
      </div>
    </div>
  );
}
