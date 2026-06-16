import { experience } from "@/data/portfolio";
import FadeIn from "./fadeIn";

export default function Experience() {
    return (
        <section id="experience" className="px-8 md:px-24 py-24">
            <FadeIn>
                <p className="text-indigo-400 font-mono text-sm tracking-widest mb-2">// career</p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">Experience</h2>
            </FadeIn>

            <div className="relative border-l border-indigo-500/20 pl-10 flex flex-col gap-12">
                {experience.map((job, i) => (
                    <FadeIn key={job.company} delay={i * 0.1}>
                        <div key={job.company} className="relative">
                            {/* dot */}
                            <span className="absolute -left-[2.85rem] top-1 w-3 h-3 rounded-full bg-indigo-500 shadow-[0_0_10px_#6366f1]" />

                            <p className="font-mono text-xs text-indigo-400 mb-1">{job.year} · Internship</p>
                            <h3 className="text-xl font-semibold text-white">{job.role}</h3>
                            <p className="text-slate-400 text-sm mb-4">{job.company}</p>

                            <ul className="flex flex-col gap-2">
                                {job.bullets.map((b, i) => (
                                    <li key={i} className="flex gap-3 text-slate-400 text-sm">
                                        <span className="text-indigo-400 mt-0.5">▸</span>
                                        {b}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </section>
    );
}