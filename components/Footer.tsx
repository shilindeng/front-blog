import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#FAFAFA] py-16 mt-24">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-serif text-2xl mb-4">Lumina.</h3>
          <p className="text-[#A3A3A3] text-sm leading-relaxed max-w-xs">
            Exploring the intersection of design, technology, and mindful
            living. A personal space for thoughts and creations.
          </p>
        </div>
        <div>
          <h4 className="font-medium text-sm tracking-widest uppercase text-[#737373] mb-6">
            Navigation
          </h4>
          <ul className="space-y-3 text-sm text-[#D4D4D4]">
            <li>
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="hover:text-white transition-colors"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/articles"
                className="hover:text-white transition-colors"
              >
                Articles
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-white transition-colors"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium text-sm tracking-widest uppercase text-[#737373] mb-6">
            Connect
          </h4>
          <ul className="space-y-3 text-sm text-[#D4D4D4]">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Twitter
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Instagram
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                GitHub
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 mt-16 pt-8 border-t border-[#333333] flex flex-col md:flex-row items-center justify-between text-xs text-[#737373]">
        <p>&copy; {new Date().getFullYear()} Lumina. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Designed with intention.</p>
      </div>
    </footer>
  );
}
