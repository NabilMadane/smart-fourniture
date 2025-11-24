import Slider from "@/components/Slider";
import Collection from "@/components/Collection";
import Card from "@/components/Card";
import Feedback from "@/components/Feedback";
import React from "react";
const features = [
    {
        title: "Qualité Inégalée",
        description: "Nous sélectionnons uniquement les meilleurs matériaux et outils pour garantir le succès de vos projets.",
        icon: "verified",
    },
    {
        title: "Prix Compétitifs",
        description: "Obtenez le meilleur rapport qualité-prix grâce à nos tarifs justes et compétitifs.",
        icon: "sell",
    },
    {
        title: "Livraison Rapide et Fiable",
        description: "Votre commande arrivera rapidement et en toute sécurité à votre porte, où que vous soyez.",
        icon: "local_shipping",
    },
];
export default function Page() {
    return (
        <>
            <Slider src="/home/hero.jpg" title="Smart Fournitures"
                    desc="Votre source de confiance pour toutes les fournitures et accessoires de couture.
                        Fils de qualité, tissus haut de gamme, outils de précision et tout ce dont vous avez besoin
                        pour donner vie à vos créations." />
            <Collection />
            <section className="flex flex-col gap-10 px-4 md:px-6 lg:px-8 py-10 md:py-16">
                <div className="flex flex-col gap-4 text-center items-center">
                    <h1 className="text-text-light text-3xl font-bold leading-tight tracking-tight max-w-2xl">
                        Pourquoi choisir Smart Fournitures ?
                    </h1>
                    <p className="text-subtle-text-light text-base font-normal leading-normal max-w-2xl">
                        Nous nous engageons à fournir les meilleurs produits et services pour tous vos besoins en couture, afin de vous aider à créer en toute confiance.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <Card key={index} title={feature.title} icon={feature.icon} desc={feature.description} />

                    ))}
                </div>
            </section>

            <Feedback />
        </>
    );
}
