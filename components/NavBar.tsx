"use client"
import React, { useState } from 'react';
import Image from "next/image";
import Link from "next/link";

const NavBar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="relative top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-border-light px-6 py-4 ">
            {/* Logo */}
            <div className="flex items-center">
                <Link href="/">
                    <Image src="/logo.png" alt="Logo Smart" width={300} height={300} />
                </Link>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex items-center gap-9">
                <Link className="text-text-light text-sm font-medium leading-normal hover:text-primary transition-colors" href="/">Accueil</Link>
                <Link className="text-text-light text-sm font-medium leading-normal hover:text-primary transition-colors" href="/product">Accessoires</Link>
                <Link className="text-text-light text-sm font-medium leading-normal hover:text-primary transition-colors" href="/about">À propos</Link>
                <Link className="text-text-light text-sm font-medium leading-normal hover:text-primary transition-colors" href="/service">Services</Link>
                <Link className="text-text-light text-sm font-medium leading-normal hover:text-primary transition-colors" href="/contact">Contact</Link>
            </nav>

            {/* Mobile Hamburger / Close Button */}
            <div className="md:hidden flex items-center">
                <button
                    className="focus:outline-none material-symbols-outlined text-3xl text-text-light hover:cursor-pointer"
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    {menuOpen ? 'close' : 'menu'}
                </button>
            </div>

            {/* Mobile Menu with animation */}
            <div
                className={`absolute top-full left-0 w-full md:hidden bg-white shadow-md border-t border-border-light z-50 overflow-hidden transition-all duration-300 ease-in-out
                    ${menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'}
                `}
            >
                <nav className="flex flex-col items-start gap-4 p-6">
                    <Link className="text-text-light text-sm font-medium leading-normal hover:text-primary transition-colors" href="/" onClick={() => setMenuOpen(false)}>Accueil</Link>
                    <Link className="text-text-light text-sm font-medium leading-normal hover:text-primary transition-colors" href="/product" onClick={() => setMenuOpen(false)}>Accessoires</Link>
                    <Link className="text-text-light text-sm font-medium leading-normal hover:text-primary transition-colors" href="/about" onClick={() => setMenuOpen(false)}>À propos</Link>
                    <Link className="text-text-light text-sm font-medium leading-normal hover:text-primary transition-colors" href="/service" onClick={() => setMenuOpen(false)}>Services</Link>
                    <Link className="text-text-light text-sm font-medium leading-normal hover:text-primary transition-colors" href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
                </nav>
            </div>
        </header>
    );
};

export default NavBar;

