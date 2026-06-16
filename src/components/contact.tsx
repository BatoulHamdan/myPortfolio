import { hero } from "@/data/portfolio";

export default function Contact() {
    return (
    <section id="contact" className="px-8 md:px-24 py-24 text-center border-t border-indigo-500/20">
      <p className="text-indigo-400 font-mono text-sm tracking-widest mb-2">// let's talk</p>
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Get In Touch</h2>
      <p className="text-slate-400 max-w-md mx-auto mb-10">
        Open to full-time roles, freelance projects, and collaborations. Drop me a message — I'd love to connect.
      </p>

      <a
        href={`mailto:${hero.email}`}
        className="inline-block bg-indigo-500 hover:bg-indigo-400 text-white font-semibold px-8 py-4 rounded-lg transition"
      >
        ✉ {hero.email}
      </a>

      <div className="flex justify-center gap-8 mt-10">
        <a href={hero.github} target="_blank" className="text-slate-400 hover:text-indigo-300 font-mono text-sm transition">
          GitHub ↗
        </a>
        <a href={hero.linkedin} target="_blank" className="text-slate-400 hover:text-indigo-300 font-mono text-sm transition">
          LinkedIn ↗
        </a>
        <a href={`tel:${hero.phone}`} className="text-slate-400 hover:text-indigo-300 font-mono text-sm transition">
          {hero.phone}
        </a>
      </div>

      <p className="text-slate-600 font-mono text-xs mt-20">
        designed & built by Batoul Hamdan · 2026
      </p>
    </section >
  );
}