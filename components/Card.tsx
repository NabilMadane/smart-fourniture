import React from 'react';

type CardProps = {
    icon:string,
    title:string,
    desc:string
}

const Card = ({icon,title,desc} :CardProps) => {

    return (
        <div
            className="flex flex-1 gap-4 rounded-xl border border-border-light  bg-card-light p-6 flex-col text-center items-center"
        >
            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 text-primary">
                          <span className="material-symbols-outlined text-3xl">
                            {icon}
                          </span>
            </div>
            <div className="flex flex-col gap-1">
                <h2 className="text-text-light text-lg font-bold leading-tight">{title}</h2>
                <p className="text-subtle-text-light text-sm font-normal leading-normal">{desc}</p>
            </div>
        </div>
    );
};

export default Card;
