"use client";

import { useEffect, useState } from "react";
import { hero } from "@/data/portfolio";
import Image from "next/image";

export default function Hero() {
    const [titleIndex, setTitleIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);
    const [displayed, setDisplayed] = useState("");

    useEffect(() => {
        const current = hero.titles[titleIndex];
        const timeout = setTimeout(() => {
            if (!deleting) {
                setDisplayed(current.slice(0, charIndex + 1));
                setCharIndex(i => i + 1);
                if (charIndex + 1 === current.length) {
                    setTimeout(() => setDeleting(true), 2000);
                }
            } else {
                setDisplayed(current.slice(0, charIndex - 1));
                setCharIndex(i => i - 1);
                if (charIndex - 1 === 0) {
                    setDeleting(false);
                    setTitleIndex(i => (i + 1) % hero.titles.length);
                }
            }
        }, deleting ? 50 : 80);

        return () => clearTimeout(timeout);
    }, [charIndex, deleting, titleIndex]);

    return (
        <section className="min-h-screen flex items-center px-8 md:px-24 pt-24">
            <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-12 w-full">

                {/* LEFT — text */}
                <div className="flex-1">
                    <span className="text-green-400 text-sm font-mono border border-green-400/30 bg-green-400/10 px-4 py-1 rounded-full">
                        Available for opportunities
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold mt-6 tracking-tight">
                        {hero.name}
                    </h1>
                    <p className="text-indigo-300 text-3xl md:text-5xl font-bold mt-1 h-14">
                        {displayed}<span className="animate-pulse">|</span>
                    </p>
                    <p className="text-slate-400 text-lg max-w-xl mt-6 leading-relaxed">
                        {hero.summary}
                    </p>
                    <div className="flex gap-4 mt-8">
                        <a href="#projects" className="bg-indigo-500 hover:bg-indigo-400 text-white px-6 py-3 rounded-lg font-semibold transition">
                            View Projects
                        </a>
                        <a href="#contact" className="border border-indigo-500/40 hover:border-indigo-300 text-white px-6 py-3 rounded-lg font-semibold transition">
                            Get in Touch
                        </a>
                    </div>
                </div>

                {/* RIGHT — photo */}
                <div className="relative w-56 h-56 md:w-72 md:h-72 flex-shrink-0">
                    <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-2xl" />
                    <Image
                        src="/profile.png"
                        alt="Batoul Hamdan"
                        fill
                        className="rounded-full object-cover border-4 border-indigo-500/30 relative z-10"
                    />
                </div>

            </div>
        </section>
    );
}