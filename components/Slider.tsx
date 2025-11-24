"use client";
import React from "react";
import Image from "next/image";

type sliderProps = {
    src : string,
    title:string,
    desc:string,
    btn?:boolean
}

const Slider = ({src, title, desc,btn=true}:sliderProps) => {
    return (
        <section className="p-4 md:p-6 lg:p-8">
            <div className="relative flex min-h-[60vh] md:min-h-[70vh] flex-col gap-6 rounded-xl items-start justify-end px-6 pb-12 md:px-12 md:pb-16 text-left overflow-hidden">

                {/* IMAGE */}
                <Image
                    src={src}
                    alt="Sewing tools flat lay"
                    fill
                    priority
                    className="object-cover object-center"
                />

                {/* GRADIENT OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-black/60" />

                {/* CONTENT */}
                <div className="relative z-10 flex flex-col gap-4 max-w-3xl">
                    <h1 className="text-white text-4xl font-black leading-tight tracking-tighter md:text-6xl">
                        {title}
                    </h1>
                    <h2 className="text-white/90 text-base font-normal leading-normal md:text-lg">
                        {desc}
                    </h2>
                </div>
                {
                    btn ?  <button className="relative z-10 flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-opacity-90 transition-opacity">
                        <span className="truncate">Voir les accessoires</span>
                    </button> : ""
                }


            </div>
        </section>
    );
};

export default Slider;
