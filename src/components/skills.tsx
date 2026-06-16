import { skills } from "@/data/portfolio";
import FadeIn from "@/components/fadeIn";

export default function Skills() {
    return (
        <section id="skills" className="px-8 md:px-24 py-24">
            <FadeIn>
                <p className="text-indigo-400 font-mono text-sm tracking-widest mb-2">// expertise</p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">Technical Skills</h2>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((group, i) => (
                    <FadeIn key={group.category} delay={i * 0.1}>
                        <div className="bg-[#162035] border border-indigo-500/20 rounded-xl p-6 hover:border-indigo-500 transition-all duration-300">
                            <h3 className="text-indigo-300 text-xs font-semibold uppercase tracking-widest mb-4">
                                {group.category}
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((item) => (
                                    <span key={item} className="font-mono text-xs text-slate-400 bg-indigo-500/10 border border-indigo-500/15 px-3 py-1 rounded-md">
                                        {item}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </section>
    );
}