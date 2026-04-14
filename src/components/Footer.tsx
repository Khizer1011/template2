import { Instagram, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-100 border-t border-outline/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24">
        <div className="flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="text-2xl font-serif tracking-tighter text-on-surface">
            STUDIO
          </div>

          <div className="flex gap-8 md:gap-12">
            <a
              href="https://www.instagram.com/khizer0101"
              className="text-on-surface/40 hover:text-on-surface transition-colors"
            >
              <Instagram size={20} />
            </a>
            <a
              href="https://www.instagram.com/khizer0101"
              className="text-on-surface/40 hover:text-on-surface transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="#"
              className="text-on-surface/40 hover:text-on-surface transition-colors"
            >
              <Twitter size={20} />
            </a>
          </div>

          <div className="text-[10px] uppercase tracking-[0.2em] text-on-surface/40 font-bold text-center md:text-right">
            © KHIZER AHMED KHAN 2026. <br className="md:hidden" /> INTERIOR
            EXCELLENCE.
          </div>
        </div>

        <div className="mt-24 pt-12 border-t border-outline/5 flex flex-wrap justify-center gap-x-12 gap-y-4">
          {[
            "Privacy Policy",
            "Terms of Service",
            "Cookie Policy",
            "Accessibility",
          ].map((item) => (
            <a
              key={item}
              href="#"
              className="text-[10px] uppercase tracking-widest text-on-surface/30 hover:text-on-surface transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
