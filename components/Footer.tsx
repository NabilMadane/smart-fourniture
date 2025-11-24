'use client'
import React from 'react';
import Image from "next/image";
import Link from "next/link";

const Footer = () => {
    return (
        <footer
            className="bg-text-light dark:bg-background-dark text-background-light dark:text-text-dark border-t border-border-light dark:border-border-dark">
            <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8 py-12">

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-3 mb-4">
                            <Link href="/" className="">
                                <Image src="/logo_dark.png"  alt="Logo Smart" width="300" height="300" />
                            </Link>
                        </div>

                        <p className="text-sm text-white/70 dark:text-text-dark/70 mb-4 max-w-md">
                            Your one-stop shop for high-quality sewing supplies, tools, and accessories.
                            Fueling your creativity, one stitch at a time.
                        </p>

                        <div className="flex gap-4">
                            <a href="#"
                               className="text-white/70 dark:text-text-dark/70 hover:text-primary dark:hover:text-primary transition-colors">Instagram</a>
                            <a href="#"
                               className="text-white/70 dark:text-text-dark/70 hover:text-primary dark:hover:text-primary transition-colors">Pinterest</a>
                            <a href="#"
                               className="text-white/70 dark:text-text-dark/70 hover:text-primary dark:hover:text-primary transition-colors">Facebook</a>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4 text-background-light dark:text-text-dark">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><a href="#"
                                   className="text-sm text-white/70 dark:text-text-dark/70 hover:text-primary transition-colors">About
                                Us</a></li>
                            <li><a href="#"
                                   className="text-sm text-white/70 dark:text-text-dark/70 hover:text-primary transition-colors">FAQ</a>
                            </li>
                            <li><a href="#"
                                   className="text-sm text-white/70 dark:text-text-dark/70 hover:text-primary transition-colors">Contact
                                Us</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold mb-4 text-background-light dark:text-text-dark">Policies</h3>
                        <ul className="space-y-2">
                            <li><a href="#"
                                   className="text-sm text-white/70 dark:text-text-dark/70 hover:text-primary transition-colors">Shipping
                                & Returns</a></li>
                            <li><a href="#"
                                   className="text-sm text-white/70 dark:text-text-dark/70 hover:text-primary transition-colors">Privacy
                                Policy</a></li>
                            <li><a href="#"
                                   className="text-sm text-white/70 dark:text-text-dark/70 hover:text-primary transition-colors">Terms
                                of Service</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/20 dark:border-border-dark mt-8 pt-6 text-center text-sm text-white/50 dark:text-text-dark/50 space-y-1">
                    <p>
                        &copy; {new Date().getFullYear()} Smart Fournitures. Tous droits réservés.
                    </p>
                    <p>
                        Développé par{" "}
                        <a
                            href="https://www.linkedin.com/in/nabil-madane/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                        >
                            NBLTECH
                        </a>
                    </p>
                </div>



            </div>
        </footer>

    );
};

export default Footer;