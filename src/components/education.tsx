import { education, certifications } from "@/data/portfolio";
import FadeIn from "./fadeIn";

export default function Education() {
    return (
        <section id="education" className="px-8 md:px-24 py-24">
            <FadeIn>
                <p className="text-indigo-400 font-mono text-sm tracking-widest mb-2">// academic</p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">Education</h2>
            </FadeIn>

            <div className="flex flex-col gap-4 mb-16">
                {education.map((edu, i) => (
                    <FadeIn key={edu.degree} delay={i * 0.1}>
                        <div
                            key={edu.degree}
                            className="flex items-start gap-6 bg-[#162035] border border-indigo-500/20 rounded-xl px-6 py-5 hover:border-indigo-500 transition-all duration-300"
                        >
                            <span className="font-mono text-xs text-indigo-400 mt-1 min-w-[80px]">{edu.year}</span>
                            <div>
                                <p className="text-white font-semibold">{edu.degree}</p>
                                <p className="text-slate-400 text-sm mt-0.5">{edu.school}</p>
                            </div>
                        </div>
                    </FadeIn>
                ))}
            </div>

            <p className="text-indigo-400 font-mono text-sm tracking-widest mb-6">// certifications</p>
            <div className="flex flex-col gap-3">
                {certifications.map((cert, i) => (
                    <FadeIn key={cert.title} delay={i * 0.1}>
                        <div
                            key={cert.title}
                            className="flex items-center gap-4 bg-[#162035] border border-indigo-500/20 rounded-xl px-6 py-4 hover:border-indigo-500 transition-all duration-300"
                        >
                            <span className="w-2 h-2 rounded-full bg-indigo-500 flex-shrink-0" />
                            <span className="text-slate-400 text-sm flex-1">{cert.title}</span>
                            <span className="font-mono text-xs text-indigo-400">{cert.year}</span>
                        </div>
                    </FadeIn>
                ))}
            </div>
        </section >
    );
}