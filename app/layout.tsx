import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";

const inter = Inter({
    subsets: ["latin"],
    weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
    title: "Smart Fournitures - Sewing Supplies & Accessories",
    description: "Smart Fournitures - Sewing Supplies & Accessories",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <head>
            {/* Load Material Icons once, globally */}
            <link
                rel="stylesheet"
                href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
            />
        </head>

        <body className={`${inter.className} bg-background-light font-display text-text-light`}>

        {/* PAGE CONTENT */}
        <main className="flex justify-center w-full">
            <div className="w-full max-w-7xl">
                {/* GLOBAL NAVBAR */}
                <NavBar />
                {children}
            </div>
        </main>

        {/* GLOBAL FOOTER */}
        <Footer />
        </body>
        </html>
    );
}
