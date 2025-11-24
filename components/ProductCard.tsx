import React from 'react';
import Image from "next/image";

type CardProps = {
    image:string,
    title:string,
    desc:string
}

const ProductCard = ({image,title,desc} :CardProps) => {

    return (
        <div className="flex flex-col gap-3 pb-3 group">
            {/* Image */}
            <div className="w-full aspect-[3/4] rounded-lg overflow-hidden relative">
                <Image
                    src={image}
                    alt={title}
                    fill
                    priority

                    className="w-full h-full object-cover transform transition-transform duration-300 ease-in-out group-hover:scale-110"
                />
            </div>

            {/* Text */}
            <div>
                <p className="text-[#1c120c] text-base font-medium leading-normal">
                    {title}
                </p>
                <p className="text-[#a06446] text-sm font-normal leading-normal">
                    {desc}
                </p>
            </div>
        </div>
    );
};

export default ProductCard;
