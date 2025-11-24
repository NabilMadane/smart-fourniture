import React from 'react';
import Slider from "@/components/Slider";
import Image from "next/image";
import Card from "@/components/Card";
const values = [
    {
        icon: "verified",
        title: "Quality",
        text: "We source only the finest materials and tools to ensure your projects are built to last.",
    },
    {
        icon: "schedule",
        title: "Reliability",
        text: "Count on us for consistent product excellence and dependable service, every single time.",
    },
    {
        icon: "design_services",
        title: "Craftsmanship",
        text: "We celebrate the art of making, supporting traditional techniques with modern innovation.",
    },
    {
        icon: "favorite",
        title: "Customer Satisfaction",
        text: "Your creative success is our priority. We are dedicated to providing an exceptional experience.",
    },
];
const features = [
    {
        title: "Large Sélection",
        description: "Des fils rares aux dernières machines, trouvez tout ce dont vous avez besoin dans notre vaste catalogue.",
        icon: "inventory_2",
    },
    {
        title: "Contrôle de Qualité",
        description: "Chaque article est rigoureusement testé par notre équipe pour garantir qu’il respecte nos standards de qualité élevés.",
        icon: "check_circle",
    },
    {
        title: "Meilleurs Prix",
        description: "Nous croyons que les fournitures haut de gamme doivent rester accessibles. Nous travaillons dur pour vous offrir les meilleurs prix.",
        icon: "sell",
    },
];
const Page = () => {
    return (
        <>
            <Slider src="/about/hero.jpg" title="Le Tissu de Notre Histoire"
                    desc="Découvrez notre passion pour la couture, la qualité et le savoir-faire, pensée aussi bien pour les professionnels que pour les passionnés." />
            <div className="flex flex-col gap-10 px-4 py-10 @container">

                {/* Header */}
                <div className="flex flex-col gap-4 text-center items-center">
                    <h1 className="text-text-light-primary tracking-light text-3xl font-bold leading-tight @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">
                        Our Mission & Story
                    </h1>

                    <p className="text-subtle-text-light text-base font-normal leading-relaxed max-w-[720px]">
                        Smart Fournitures was born from a passion for the timeless craft of sewing.
                        Our mission is to empower creators by providing the highest quality supplies
                        and accessories. From a small workshop to a trusted online destination, our
                        journey is woven with dedication to the sewing community.
                    </p>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-center">

                    {/* Block 1 */}
                    <div className="flex flex-col gap-3">
                        <div className="w-full aspect-video relative rounded-xl overflow-hidden">
                            <Image
                                src="/about/1.png"
                                alt="Vintage sewing machine"
                                fill
                                className="object-cover"
                                sizes="100vw"
                            />
                        </div>

                        <div>
                            <p className="text-text-light-primary text-lg font-bold">
                                Our Mission
                            </p>
                            <p className="text-subtle-text-light text-sm">
                                To provide an unparalleled selection of premium sewing supplies that
                                inspire creativity and elevate craftsmanship for every enthusiast.
                            </p>
                        </div>
                    </div>

                    {/* Block 2 */}
                    <div className="flex flex-col gap-3">
                        <div className="w-full aspect-video relative rounded-xl overflow-hidden">
                            <Image
                                src="/about/2.png" alt="Rustic workshop"
                                fill
                                className="object-cover"
                                sizes="100vw"
                            />
                        </div>

                        <div>
                            <p className="text-text-light-primary text-lg font-bold">
                                Our History
                            </p>
                            <p className="text-subtle-text-light text-sm">
                                Founded in 2015, we started with a simple goal: to make professional-grade
                                tools accessible to all who share our love for sewing.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
            <div className="w-full">
                {/* Title */}
                <div className="px-4 pb-3 pt-10 text-center">
                    <h2 className="text-text-light-primary text-3xl font-bold leading-tight tracking-[-0.015em]">
                        Our Core Values
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">

                    {values.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-1 gap-3 rounded-xl border border-border-light bg-background-light p-6 flex-col"
                        >
                            <div className="text-primary">
                                <span className="material-symbols-outlined">{item.icon}</span>
                            </div>

                            <div className="flex flex-col gap-1">
                                <h2 className="text-text-light-primary text-base font-bold leading-tight">
                                    {item.title}
                                </h2>
                                <p className="text-subtle-text-light text-sm leading-normal">
                                    {item.text}
                                </p>
                            </div>
                        </div>
                    ))}

                </div>
            </div>
            <section className="flex flex-col gap-10 px-4 md:px-6 lg:px-8 py-10 md:py-16">
                <div className="flex flex-col gap-4 text-center items-center">
                    <h1 className="text-text-light text-3xl font-bold leading-tight tracking-tight max-w-2xl">
                        Ce qui nous distingue
                    </h1>
                    <p className="text-subtle-text-light text-base font-normal leading-normal max-w-2xl">
                        Nous nous engageons à être votre partenaire le plus fiable pour tous vos projets créatifs de couture.                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <Card key={index} title={feature.title} icon={feature.icon} desc={feature.description} />

                    ))}
                </div>
            </section>
            <div className="py-10 md:py-16 px-4 bg-primary/10 dark:bg-primary/20 rounded-xl">

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">

                    {/* Founder Image */}
                    <div className="md:col-span-1 flex justify-center md:justify-start">
                        <div className="w-48 h-48 relative rounded-full overflow-hidden">
                            <Image
                                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrDt5s0kwrwX33h2u8UfgmaoSJNGYiA1Au6QDScS4aiOVu8w3ybIWggWBWTV_86-BeSZL6mnkJhnQ56yw7VjMimn1rQOBEBlyfTg_GRZ6LuSEo8LkTyRaWPMZScFuOqXYDEXBJTBDtIYIFJM2n83gJ94LeFIYZaQUX6wtP-OhROhyKVm4tb3Ygu43Vzcxd85fFbzkfkILIzrmb37kxr7K_-BvcABFzf55OJZcg5KRHDMhukj_aA1qHBwN5E8EBSvboGnweQEDrjyAq"
                                alt="Headshot of Jane Doe, founder of Smart Fournitures"
                                fill
                                className="object-cover"
                                sizes="192px"
                            />
                        </div>
                    </div>

                    {/* Founder Text */}
                    <div className="md:col-span-2 text-center md:text-left">
                        <h2 className="text-3xl font-bold tracking-[-0.015em] text-text-light-primary dark:text-text-dark-primary">
                            Rencontrez notre fondatrice
                        </h2>

                        <h3 className="mt-1 text-lg font-semibold text-primary">
                            Wafae Salih
                        </h3>

                        <p className="mt-4 text-base text-text-light-secondary dark:text-text-dark-secondary">
                            "J’ai lancé Smart Fournitures depuis mon atelier à la maison avec un rêve simple : créer un endroit où les couturiers de tous niveaux peuvent trouver de l’inspiration et les meilleurs outils pour leur art. Ma grand-mère m’a appris à coudre, et cette passion pour créer quelque chose de beau et durable à la main est ce qui anime cette entreprise. Nous ne sommes pas seulement un magasin ; nous sommes une communauté dédiée à la préservation et au développement de l’art de la couture."                        </p>
                    </div>

                </div>

            </div>
            <div className="py-16 md:py-24 text-center">

                {/* Title */}
                <h2 className="text-3xl font-bold tracking-[-0.015em] text-text-light-primary dark:text-text-dark-primary">
                    Join Our Community of Creators
                </h2>

                {/* Description */}
                <p className="mt-4 max-w-2xl mx-auto text-base text-text-light-secondary dark:text-text-dark-secondary">
                    Whether you're a seasoned professional or just starting your first project,
                    we're here to support your creative journey. Explore our collection and find
                    the perfect supplies for your next masterpiece.
                </p>

                {/* Buttons */}
                <div className="mt-8 flex justify-center gap-4">
                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em]">
                        Shop Our Collection
                    </button>

                    <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary/20 dark:bg-primary/30 text-text-light-primary dark:text-text-dark-primary text-base font-bold leading-normal tracking-[0.015em]">
                        Contact Us
                    </button>
                </div>
            </div>
        </>

    );
};

export default Page;