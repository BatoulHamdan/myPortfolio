import { projects } from "@/data/portfolio";
import FadeIn from "./fadeIn";

export default function Projects() {
    return (
        <section id="projects" className="px-8 md:px-24 py-24">
            <FadeIn>
                <p className="text-indigo-400 font-mono text-sm tracking-widest mb-2">// work</p>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-12">Projects</h2>
            </FadeIn>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, i) => (
                    <FadeIn key ={project.title} delay={i * 0.1}>
                        <div
                            key={project.title}
                            className="group bg-[#162035] border border-indigo-500/20 rounded-xl p-6 hover:border-indigo-500 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                        >
                            <div className="w-11 h-11 rounded-lg bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center text-xl mb-4">
                                {project.icon}
                            </div>
                            <h3 className="text-white font-semibold text-base mb-2">{project.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.stack.map((tech) => (
                                    <span
                                        key={tech}
                                        className="font-mono text-xs text-indigo-300 bg-indigo-500/10 px-2 py-1 rounded"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {project.link && (
                                <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-sm text-indigo-400 hover:text-white font-mono transition mt-auto"
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                                    </svg>
                                    View on GitHub ↗
                                </a>
                            )}
                        </div>
                    </FadeIn>
                ))}
            </div>
        </section >
    );
}