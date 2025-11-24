import React from 'react';
import Slider from "@/components/Slider";
import Card from "@/components/Card";
const services = [
    {
        icon: "build",
        title: "Sewing Machine Repair",
        description:
            "Our expert technicians service a wide variety of brands to ensure a quick turnaround and reliable performance.",
        link: "#",
    },
    {
        icon: "content_cut",
        title: "Fabric Cutting Services",
        description:
            "We offer precision cutting for all types of materials, saving you time with fast and accurate results.",
        link: "#",
    },
    {
        icon: "design_services",
        title: "Custom Tailoring Accessories",
        description:
            "Collaborate with us to design and create bespoke items and unique hardware for your special projects.",
        link: "#",
    },
    {
        icon: "store",
        title: "Bulk Supply for Businesses",
        description:
            "Take advantage of our wholesale pricing and dedicated support for your workshop, studio, or tailoring business.",
        link: "#",
    },
    {
        icon: "support_agent",
        title: "Product Consulting",
        description:
            "Receive personalized advice from our experts to help you find the perfect tools and supplies for your needs.",
        link: "#",
    },
];

const Page = () => {
    return (
        <>
            <Slider btn={false} src="/service/hero.jpg" title="Professional Services for Every Creator"
                    desc="Smart Fournitures supports both hobbyists and professionals with expert care and high-quality supplies." />

            <section className="flex flex-col gap-10 px-4 md:px-6 lg:px-8 py-10 md:py-16">
                <div className="flex flex-col gap-4 text-center items-center">
                    <h1 className="text-text-light text-3xl font-bold leading-tight tracking-tight max-w-2xl">
                        Our Expert Services
                    </h1>
                   </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <Card key={index} title={service.title} icon={service.icon} desc={service.description} />

                    ))}
                </div>
            </section>
        </>

    );
};

export default Page;