"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const reviews = [
    {
        name: "Youssef A.",
        text: `"La qualité des tissus que j'ai commandés est exceptionnelle, et la livraison a été très rapide ! Je suis impatient de commencer mon prochain projet. Smart Fournitures est désormais mon site préféré."`,
    },
    {
        name: "Layla M.",
        text: `"Une sélection incroyable de fils et d'accessoires. J'ai trouvé exactement ce que je cherchais, et les prix sont très raisonnables. Je recommande vivement !"`
    },
    {
        name: "Omar R.",
        text: `"Le service client est exceptionnel. Ils m'ont aidé à choisir les bonnes aiguilles pour ma machine à coudre et ont été incroyablement serviables. Livraison rapide également !"`
    },
    {
        name: "Nadia S.",
        text: `"Super expérience ! La livraison a été rapide et la qualité des accessoires de couture a dépassé mes attentes."`
    },
    {
        name: "Karim H.",
        text: `"Produits excellents et support incroyable. Je ferai certainement mes prochains achats ici pour mes projets futurs !"`
    },
];


const FeedBack = () => {
    return (
        <section className="bg-card-light py-10 md:py-16">
            <div className="max-w-6xl mx-auto px-4 md:px-6 lg:px-8">
                <div className="flex flex-col gap-4 text-center items-center mb-10">
                    <h2 className="text-text-light text-3xl font-bold leading-tight tracking-tight">
                        Ce que disent nos clients
                    </h2>
                    <p className="text-subtle-text-light text-base font-normal leading-normal max-w-2xl">
                        Nous sommes fiers de bénéficier de la confiance et du soutien d'une communauté créative.
                    </p>
                </div>

                <Swiper
                    effect={"coverflow"}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={3} // show 3 slides at a time
                    spaceBetween={30} // gap between slides
                    loop={true}
                    autoplay={{ delay: 5000, disableOnInteraction: false }}
                    coverflowEffect={{
                        rotate: 30, // rotation of side slides
                        stretch: 0,
                        depth: 150, // distance of side slides
                        modifier: 1,
                        slideShadows: true,
                    }}
                    pagination={{clickable: true }}
                    modules={[Autoplay]}
                    className="w-full py-10"
                    breakpoints={{
                        320: { slidesPerView: 1, spaceBetween: 20 },
                        768: { slidesPerView: 2, spaceBetween: 25 },
                        1024: { slidesPerView: 3, spaceBetween: 30 },
                    }}
                >
                    {reviews.map((review, index) => (
                        <SwiperSlide
                            key={index}
                            className="flex flex-col gap-4 rounded-xl border border-border-light bg-background-light p-6 w-full shadow-lg"
                        >
                            <div className="flex items-center gap-1 text-primary">
                                {Array(5)
                                    .fill(0)
                                    .map((_, i) => (
                                        <span key={i} className="material-symbols-outlined text-lg">
                      star
                    </span>
                                    ))}
                            </div>

                            <blockquote className="text-text-light text-base font-normal leading-relaxed">
                                {review.text}
                            </blockquote>

                            <p className="text-sm font-bold text-text-light">- {review.name}</p>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </section>
    );
};

export default FeedBack;
