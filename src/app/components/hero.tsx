"use client";

import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "./themeToggle";
import { useState, useEffect } from "react";

type HeroProps = {
    imageUrl?: string;
    name?: string;
    tagline?: string;
};

const NAV_LINKS = [
    { href: "#aureus", label: "Work" },
] as const;

export function Hero({
    imageUrl = "/hero.jpg",
    name = "Akshay Govil",
    tagline = "Entrepreneur. Businessman. Athlete",
}: HeroProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const threshold = 24;
            setIsScrolled(window.scrollY > threshold);
        };
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileMenuOpen]);

    const closeMobileMenu = () => setMobileMenuOpen(false);

    return (
        <>
            {/* Top navigation bar */}
            <nav
                className={`navBar navBarHero ${isScrolled ? "isScrolled" : ""}`}
                aria-label="Main navigation"
            >
                <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                    {/* Logo / Site name */}
                    <Link
                        href="/"
                        className="navBarLogo"
                        onClick={(e) => {
                            if (window.location.pathname === "/" && window.location.hash === "") {
                                e.preventDefault();
                                window.scrollTo({ top: 0, behavior: "smooth" });
                            }
                        }}
                    >
                        Akshay Govil
                    </Link>

                    {/* Desktop nav links */}
                    <ul className="navBarLinks">
                        {NAV_LINKS.map(({ href, label }) => (
                            <li key={href}>
                                <a
                                    href={href}
                                    className="navBarLink"
                                    onClick={closeMobileMenu}
                                >
                                    {label}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Right: theme toggle + mobile menu button */}
                    <div className="navBarRight">
                        <ThemeToggle />
                        <button
                            type="button"
                            className="navBarMenuButton"
                            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={mobileMenuOpen}
                            aria-controls="nav-mobile-menu"
                            onClick={() => setMobileMenuOpen((open) => !open)}
                        >
                            {mobileMenuOpen ? (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <line x1="18" y1="6" x2="6" y2="18" />
                                    <line x1="6" y1="6" x2="18" y2="18" />
                                </svg>
                            ) : (
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <line x1="3" y1="12" x2="21" y2="12" />
                                    <line x1="3" y1="6" x2="21" y2="6" />
                                    <line x1="3" y1="18" x2="21" y2="18" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </nav>

            {/* Mobile menu */}
            <div
                id="nav-mobile-menu"
                className={`navBarMobileMenu ${mobileMenuOpen ? "isOpen" : ""}`}
                aria-hidden={!mobileMenuOpen}
                role="dialog"
                aria-label="Mobile navigation"
            >
                {NAV_LINKS.map(({ href, label }) => (
                    <a
                        key={href}
                        href={href}
                        className="navBarMobileLink"
                        onClick={closeMobileMenu}
                    >
                        {label}
                    </a>
                ))}
            </div>

            {/* Hero section */}
            <header className="hero" aria-label="Hero">
                {/* Photo: slow zoom-in on load, then a barely-there drift */}
                <div className="heroMedia" aria-hidden="true">
                    {/* Desktop: blurred copy of the photo as ambient light */}
                    <div className="heroAmbient">
                        <Image src={imageUrl} alt="" fill sizes="640px" />
                    </div>

                    {/* The photo itself: full-bleed on mobile, a feathered
              portrait panel on the right on desktop */}
                    <div className="heroPhoto">
                        <div className="heroDrift">
                            <Image
                                src={imageUrl}
                                alt=""
                                fill
                                priority
                                quality={85}
                                sizes="(max-width: 899px) 100vw, 64vw"
                                className="heroImg"
                            />
                        </div>
                    </div>
                </div>

                {/* Grade, aura, vignette, grain */}
                <div className="heroTint" aria-hidden="true" />
                <div className="heroAura" aria-hidden="true" />
                <div className="heroShade" aria-hidden="true" />
                <div className="heroGrain" aria-hidden="true" />

                {/* Content */}
                <div className="container heroInner">
                    <div className="heroCopy">
                        <h1 className="heroName">
                            {name.split(" ").map((word, i) => (
                                <span
                                    key={word}
                                    className="heroReveal"
                                    style={{ animationDelay: `${0.7 + i * 0.18}s` }}
                                >
                                    {word}
                                </span>
                            ))}
                        </h1>

                        <p className="heroTagline heroReveal" style={{ animationDelay: "1.15s" }}>
                            {tagline}
                        </p>

                        <a
                            className="heroCta heroReveal"
                            href="#aureus"
                            style={{ animationDelay: "1.35s" }}
                        >
                            View work
                            <span aria-hidden="true">→</span>
                        </a>
                    </div>
                </div>

                <a href="#aureus" className="heroScroll" aria-label="Scroll to work">
                    <span className="heroScrollLine" aria-hidden="true" />
                </a>
            </header>
        </>
    );
}
