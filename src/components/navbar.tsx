"use client";

import { useState, useEffect } from "react";

const links = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-24 py-4 transition-all duration-300 ${scrolled ? "bg-[#0A0F1E]/90 backdrop-blur-md border-b border-indigo-500/20" : "bg-transparent"
            }`}>
            <span className="font-bold text-lg tracking-tight">
                BH<span className="text-indigo-400">.</span>
            </span>

            <ul className="hidden md:flex gap-8">
                {links.map(link => (
                    <li key={link}>
                        <a
                            href={`#${link.toLowerCase()}`}
                            className="text-slate-400 hover:text-white text-sm uppercase tracking-widest transition"
                        >
                            {link}
                        </a>
                    </li>
                ))}
            </ul>

            <a
                href="mailto:batoul.hamdan19@gmail.com"
                className="bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
            >
                Hire Me
            </a>
        </nav>
    );
}