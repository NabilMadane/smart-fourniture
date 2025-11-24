import React from 'react';
import Slider from "@/components/Slider";
import Image from "next/image";
import Card from "@/components/Card";
import ProductCard from "@/components/ProductCard";

const categories = [
    {
        title: "Fabrics",
        desc: "A curated selection of quality materials.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDb1ZusYYmebRjut9q4vcDwJWA0T7hJDT5oXNJUGU4_m1wap6xnHcVJdjZURXEcFv98455pL3Y8fXwnV5Uud3xzsCeS0VdbP5tOkHsMTYjPxeykZ-CANfcu58EF_dnGLSlrmgyT7-MmP0gvdC7eCNSGWyE38MNwYXWOd42JXJuEvngVNjmCC4Ffp_Crz_VpzqaO83XsLdJ27AWBV_WJsq14gQloRuCfaRkk2vJ9_k6J2_RSIT73YEdswifwahdrDL-4z3locjG3HHXU",
    },
    {
        title: "Sewing Machines",
        desc: "Power and precision for every project.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBh0MuAtVxjLWzEoJaCSa6RUqzbFCQjM8JaaurFzmo4E30oG5cUr8GzcgtvC-1tL5gWiNLvNJmtT8sYhVBAkG_6B7bRQ0IYC1mJHhyIdI2aRKPe0hJSv230rqRPxd-j8-b6S_hFYOeeAxK9K_VydBH6bblsLN-Oc3voo86FtbWDArTfkt1YmSjyR3Rc-xfuepPbfNVAu9DmxXISuy1R4Cx3CVtUDqyGFUZsX9fKiX6BLZjYXfXNPX-llvcLjq3is79B7_jF6Pmu9Awr",
    },
    {
        title: "Threads & Yarn",
        desc: "The perfect color for every stitch.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAZbkdB9jVNh1FiJKeSGBJjb-PVeL3JPN0K9jSjR2iNoWo2r6ncGaLY19unPomK9NutMJvpvlQQ1QxYr1YoACsjOzJ3fJXL1eJZl4xKGTV3h2h6T9zYt5mrj5lrxd2s-3iuGA7AmHwAtSbk9VIog33bLSucaO65aLMtXrmoS-ahadh-JUS7z5CiTM46apJ610mqgAuGpU6NiQcuWE0dPRb-JIWBOccPnQgEVIiiQnLwKrnYaKgq3165CSvUDEG4i4TrmtdAXrtIRSqr",
    },
    {
        title: "Needles & Pins",
        desc: "Essential tools for precise work.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQq_3a3kix8DrvbtbUW57pNujVtW2A4xW7-4YbFGaBN3UZcTwoZrf45XLD3nC7UZQKoC790t7onrGiM0lo_JrlYVy1QMvzFw9Ki14rEY5Mvb7unXFU2I1TAgnv7xotTyu_bDIkbT21b9NQvZyzVbA6HRh5fktUMeF0HuQAurf9x2m-Jj8O0dpY1Lj90U452oUPjkbC-8L0_Gvn_9GI6CR27eB1E9FvqG2hQ4sAuoxk5PPZ2VO56T-jdqvfwA3Gnd7g0YVMi1M3dfk8",
    },
    {
        title: "Buttons, Zippers & Closures",
        desc: "Find the perfect finishing touch.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB7egj1Ok2N9CtxlyYndP8JffgLs4Etx8NyWVZkIDJTBayTbMd4ZVa5m3eurNW8QaTy3N1oTXbdVzLjUvL7UZlCOzU-qhxcfqHSKrvOUVYBH-8884_z70xWc1806bK-AX3yKomSAAwgTqKIWlxLcbSZX9E1aWjxKOxUAGlpHrRabCXIjkTIccPWVqHgNDygKWGZiLbAoRu3LFhA7LkZpsKW6D_mgxpIOfOKij0ddlvixbtd-XHGA5M5cuS0aj-oIUbTv9PzMy4CdQqJ",
    },
    {
        title: "Measuring & Cutting Tools",
        desc: "Accuracy from start to finish.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDT31Z8XXNbdCjHm7ieltTGeJSDxaV1_uV1JcD4bqLF83o9gCgxjB3ogiveucm_hsVNR72IG4NbLtEmlZ0EW_b5F3J8uJNp5CyFzcxx5OpRHXFAl98NiPl5dli5KaGbqW-6kJzP4nsoXA4DP9WG7v5peLhM_sDAuM_Yb7rYsdl_2E8jQWqL8qssmbSK292Q8Zxx-oq-oliNmz5vMi6IuDf0DxvarCBXCOzd6tnHCL3FWIP7bZwKIotxFkxDrW78jsP-TOMo-Q60wggt",
    },
    {
        title: "Tailoring Accessories",
        desc: "Professional tools for a perfect fit.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCi59uYHU2nla91-YkxKCg2dff-lToBl5jkxLMaAwiMt4ozhnQuYzTJRYQRGH4Te-kOdwDB8iX3iyVIm_jwWxQ9bAS4S_2-pE0VzKSItEJF8iIAtHqmj8VR893LBj5wTfQfqpRx9kTDVPmTSpwh1GWuK0W5_8FOsMqFfn1J1TCoaIwb0eyD6Gd5fxLb7Zay3jeYJK29bcpCBPokUmGaaahSkHWQ5nHu1lBsgXJelm6lMO4gf37fqVRYgQG8o1sDfSiu3TiePxqL-pt2",
    },
    {
        title: "Craft Tools & Kits",
        desc: "All-in-one solutions for your next project.",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDHe-1qsJthtVYtNl8jL3QKN3XzygIgBS45LGE6zqRO3eh-o426ZkwrQWDUsO5zm6h6ILMPiIHs7OxKHQLh2j6gQKJpiWIPnhuJMzcFp68GBijI9vtitkqaNP2MxncB9JQGLlWblxgsdaeCWy-QqKHC31C7s7eS3WaF-vc_UrNg34TNuS-H8AQ9DmGXBMDyuEygxGEtpIXbVPj_WHcjDuDlN6WNYHnJbmL4GsNZhaLdnPg4QQhGsJPQmOyO0tB0A-ap769OwdUFVC4D",
    },
];
const Page = () => {
    return (
        <>
            <Slider btn={false} src="/product/hero.jpg" title="Le Tissu de Notre Histoire"
                    desc="Découvrez notre passion pour la couture, la qualité et le savoir-faire, pensée aussi bien pour les professionnels que pour les passionnés." />

            <div>
                {/* Page Heading */}
                <div className="flex flex-wrap justify-between gap-3 p-4">
                    <p className="text-[#1c120c] text-4xl font-black leading-tight tracking-[-0.033em] min-w-72">
                        Shop by Category
                    </p>
                </div>

                {/* Image Grid */}
                <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 p-4">
                    {categories.map((category, index) => (
                        <ProductCard key={index} image={category.image} title={category.title} desc={category.desc} />
                    ))}
                </div>
            </div>
        </>

    );
};

export default Page;