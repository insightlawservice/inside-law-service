"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Navbar() {
    const pathname = usePathname();
    const isHome = pathname === "/";

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        if (!isHome) return;

        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isHome]);

    const showWhiteNavbar = !isHome || scrolled;

    return (
        <header className="fixed top-0 left-0 w-full z-50 transition-all duration-500">
            <div
                className={`transition-all duration-500 flex justify-between items-center ${
                    showWhiteNavbar
                        ? "max-w-6xl mx-auto mt-4 px-8 py-3 bg-white shadow-xl rounded-2xl"
                        : "max-w-full px-8 py-6 bg-transparent"
                }`}
            >
                {/* Logo */}
                <Link
                    href="/"
                    className={`flex items-center gap-2 text-lg md:text-xl font-semibold transition-colors duration-300 ${
                        showWhiteNavbar ? "text-neutral-900" : "text-white"
                    }`}
                >
                    {/* Inside */}
                    <span className="flex items-center">
                        <span>I</span>
                        <span
                            className={`overflow-hidden transition-all duration-700 ${
                                showWhiteNavbar
                                    ? "max-w-0 opacity-0"
                                    : "max-w-[200px] opacity-100 ml-1"
                            }`}
                        >
                            nside
                        </span>
                    </span>

                    {/* Law */}
                    <span className="flex items-center">
                        <span>L</span>
                        <span
                            className={`overflow-hidden transition-all duration-700 ${
                                showWhiteNavbar
                                    ? "max-w-0 opacity-0"
                                    : "max-w-[200px] opacity-100 ml-1"
                            }`}
                        >
                            aw
                        </span>
                    </span>

                    {/* Service */}
                    <span className="flex items-center">
                        <span>S</span>
                        <span
                            className={`overflow-hidden transition-all duration-700 ${
                                showWhiteNavbar
                                    ? "max-w-0 opacity-0"
                                    : "max-w-[200px] opacity-100 ml-1"
                            }`}
                        >
                            ervice
                        </span>
                    </span>
                </Link>

                {/* Links */}
                <nav className="flex gap-8 items-center">
                    <button
                        onClick={() => {
                            const el = document.getElementById("services");
                            if (el) {
                                el.scrollIntoView({ behavior: "smooth" });
                            } else {
                                window.location.href = "/#services";
                            }
                        }}
                        className={`font-medium transition-colors duration-300 ${
                            showWhiteNavbar
                                ? "text-neutral-700 hover:text-[#0B1F3A]"
                                : "text-white/90 hover:text-white"
                        }`}
                    >
                        Services
                    </button>

                    <Link
                        href="/about"
                        className={`font-medium transition-colors duration-300 ${
                            showWhiteNavbar
                                ? "text-neutral-700 hover:text-[#0B1F3A]"
                                : "text-white/90 hover:text-white"
                        }`}
                    >
                        About
                    </Link>

                    <button
                        onClick={() => {
                            const el = document.getElementById("footer-contact");
                            if (el) {
                                el.scrollIntoView({ behavior: "smooth" });
                            } else {
                                window.location.href = "/#footer-contact";
                            }
                        }}
                        className={`px-5 py-2 rounded-xl font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg ${
                            showWhiteNavbar
                                ? "bg-[#0B1F3A] text-white"
                                : "bg-white text-[#0B1F3A]"
                        }`}
                    >
                        Contact
                    </button>
                </nav>
            </div>
        </header>
    );
}