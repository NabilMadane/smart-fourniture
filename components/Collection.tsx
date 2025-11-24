"use client";

import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";

const items = [
    { title: "Tissus", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzNF1sWRv27WgYvb2NvO99S-4fXPB-SZBlxaFy5Igh5YRp-Z10fKGefIBGFDqT-Ga8a0cEIMNkvSOlG4X6nWTtG1Np8UuYT3DXhuc190eeG7k_AU0PTrJXVTee-39AbIzXBQtFZqlI3itL1hCEBpmIHXC6fsAIUSB7PdRaq4BJU4HufEzuh0vmJVGyF83BYxqD3lDCQ8iBlllV25q0iV1Z0MaeymqRA0aezr-GyS3vtCm-UjtrKpWZ-h2n6Vct36xveoXsmDBk0gvO" },
    { title: "Fils", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpoGrSxFiQVFVHGSQHziGyRjHCAzumlsy32UJzXhc1Lpp1g00ayLMWPR8oFIC6ZZw-u8dHaaJosvgJ2KwV57i-IXEcIyZDOgcdCOIoVJTOKMEIfdmSok6F_AqFNB0UMudxvqdYD3WbsgfZWILxh2DBNs9NJwAVFC6pA2ob6VDVybwDsJLuaXkrZY7HfDN96bpLMbQb5BatdodHvaZmsvLTWXEqfm7kY_utYt8vMakUBmy0MmoQe2eAye25xeGdKtWGzXYQILEMvCto" },
    { title: "Aiguilles", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5O4yz4QHi_V6zMxvCZE6TuQay6Ix2QW7jfN_HpmLAT16epiXn16xEmAY-s7v1uousJ3SJoBSRAMc_wrtQu95ywYSvk8vBvel7g4j4fuw3k2c7MWlFCjoqrYQ7avtM7eqS1U0lwyguXGNwZ_WenvG-0z8K1Fd8K4khlhWDXuUALZU6Hod3Hcs_IynZlWZ3Pmke4mD3fAABHny0dYrzhbpj1PPDIJi4mkVJBtOWQ4XuUSuFV_kBcRbEwyOciN0HkcOGncA-ecg9ZM8H" },
    { title: "Machines à coudre", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBdQUBF-BoPa99Ttm-XhLx0U_FNqtJpLdB9Q2YhJjTc3vEPA4k6I4sILnrTuSayWN6YqwBMMzahV9BCGNnEv7jjNOWa3zs14dmQKnl0_RLigvbmJPdA7x35mY-eEUbhYChPrTxFfSk2XU4rEinsKM_IvNeg9iXSogK1EwmjpBSE1y8shViEmVAwvpnPi-PVTH28aGNqZgKGvZ2HjdMSvUdkwkD62zxRvVUnq0U8WEOFnQqvd1qPtTvmpIdABxJnDwClZIklM0mYeb4v" },
    { title: "Accessoires de couture", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDpYDq7qm5x-ruCt92BsE7TAYSJm-elpDxMlwGGQOUa9XuPQlSaAlSxSPYQpeTQ7yUuB_RffXouOeeXHbrL0scq8YLZJH6BYZzR-IyJnKEBGMiKw5X1Y0YKrC9f3DpNddTabrWgKaLYe3UbXTIj0HputWcHUgy9k_44K3Jt58n4fL9yge9Pn3Tzr2q1EvrehuBsoHP_AtRqlI0VZWEdLHQWFhI-06GENljSYL4LpXPMM46iNtqF3p8oYbhrn4D2YtwYKmIUu5x_OTRx" },
];

const Collection = () => {
    const swiperRef = useRef<any>(null);

    return (
        <section className="py-10 md:py-16 px-4 md:px-6 lg:px-8">
            <h2 className="text-text-light text-3xl font-bold text-center pb-6">
                Découvrez nos collections
            </h2>

            <Swiper
                modules={[Autoplay, Navigation]}
                spaceBetween={20}
                slidesPerView={1.3}
                breakpoints={{
                    640: { slidesPerView: 2.5 },
                    768: { slidesPerView: 3 },
                    1024: { slidesPerView: 4 },
                }}
                loop={true}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
            >
                {items.map((item, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative group overflow-hidden rounded-lg w-full aspect-square">
                            <div
                                className="bg-cover bg-center flex flex-col justify-end p-4 h-full w-full transition-transform duration-300 group-hover:scale-105"
                                style={{
                                    backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.5), rgba(0,0,0,0)), url("${item.image}")`,
                                }}
                            >
                                <p className="text-white text-base font-bold">{item.title}</p>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>

            {/* Bottom Buttons */}
            <div className="flex justify-center gap-6 mt-6">
                <button
                    onClick={() => swiperRef.current?.slidePrev()}
                    className="bg-white/90 backdrop-blur-md shadow-lg rounded-full w-12 h-12 flex items-center justify-center hover:scale-110 transition-all hover:cursor-pointer"
                >
          <span className="material-symbols-outlined text-gray-800 text-3xl">
            arrow_back
          </span>
                </button>
                <button
                    onClick={() => swiperRef.current?.slideNext()}
                    className="bg-white/90 backdrop-blur-md shadow-lg rounded-full w-12 h-12 flex items-center justify-center hover:scale-110 transition-all hover:cursor-pointer"
                >
          <span className="material-symbols-outlined text-gray-800 text-3xl">
            arrow_forward
          </span>
                </button>
            </div>
        </section>
    );
};

export default Collection;
