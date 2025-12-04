import React from 'react';
import Image from 'next/image';

interface SubBenefit {
    className: string;
    src: string;
    alt: string;
    width: string;
    height: string;
    innerImage?: {
        src: string;
        alt: string;
        className: string;
        width: string;
        height: string;
    };
}

const benefits: string[] = [
    "Free Consulting With Expert",
    "Online Banking",
    "Investment Report Every Month",
    "Saving Money For The Future",
    "Online Transaction"
];

const subBenefits: SubBenefit[] = [
    {
        className: "absolute top-[36px] right-[270px]",
        src: "/images/subbenefit1.svg",
        alt: "Benefit Detail 1",
        width: "w-[304px]",
        height: "h-[82px]",
        innerImage: {
            src: "/images/profile.svg",
            alt: "Profile",
            className: "absolute top-1/2 -translate-y-1/2 left-4",
            width: "w-[264px]",
            height: "h-[58px]"
        }
    },
    {
        className: "absolute top-[121px] left-[320px]",
        src: "/images/subbenefit2.svg",
        alt: "Benefit Detail 2",
        width: "w-[138px]",
        height: "h-[70px]",
        innerImage: {
            src: "/images/income.svg",
            alt: "Income",
            className: "absolute top-1/2 -translate-y-1/2 left-4",
            width: "w-[140px]",
            height: "h-[70px]"
        }
    },
    {
        className: "absolute top-[475px] right-[254px]",
        src: "/images/subbenefit3.svg",
        alt: "Benefit Detail 3",
        width: "w-[302px]",
        height: "h-[68px]",
        innerImage: {
            src: "/images/money.svg",
            alt: "Money",
            className: "absolute top-1/2 -translate-y-1/2 left-6",
            width: "w-[252px]",
            height: "h-[24px]"
        }
    }
];

function BenefitItem({ text }: { text: string }) {
    return (
        <div className="flex items-center gap-3">
            <div className="w-6 h-6 flex-shrink-0 relative">
                <Image
                    src="/icons/tick.svg"
                    alt="Check"
                    fill
                    className="object-contain"
                />
            </div>
            <span className="text-lg font-medium text-[#191A15]">{text}</span>
        </div>
    );
}

function SubBenefitCard({ className, src, alt, width, height, innerImage }: SubBenefit) {
    return (
        <div className={`hidden xl:block ${className} ${width} ${height}`}>
            <Image
                src={src}
                alt={alt}
                fill
                className="object-contain"
            />
            {innerImage && (
                <div className={`${innerImage.className} ${innerImage.width} ${innerImage.height}`}>
                    <Image
                        src={innerImage.src}
                        alt={innerImage.alt}
                        fill
                        className="object-contain"
                    />
                </div>
            )}
        </div>
    );
}

function GalleryIcon() {
    return (
        <div className="hidden lg:flex absolute top-[284px] -left-[60px] w-10 h-10 -rotate-[15deg] rounded-[10px] bg-[#74C9A9] items-center justify-center">
            <div className="relative w-9 h-9">
                <Image
                    src="/images/gallery.svg"
                    alt="Gallery"
                    fill
                    className="object-contain"
                />
            </div>
        </div>
    );
}

export default function Benefits() {
    return (
        <section className="py-20">
            <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-0">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-[100px] xl:gap-[301px] items-center">
                    
                    {/* Left Content */}
                    <div className="flex flex-col gap-8">
                        <h2 className="w-full lg:w-[429px] text-4xl md:text-[40px] lg:text-[50px] font-bold text-[#191A15] font-inter leading-normal">
                            What Benefit Will You Get
                        </h2>
                        <div className="flex flex-col gap-6">
                            {benefits.map((benefit) => (
                                <BenefitItem key={benefit} text={benefit} />
                            ))}
                        </div>
                    </div>


                    <div className="relative w-full h-[300px] md:h-[400px] lg:h-[600px] flex items-center justify-center">
                        <div className="relative w-full max-w-[300px] sm:max-w-[350px] md:max-w-[400px] lg:w-[450px] h-[250px] sm:h-[300px] md:h-[400px] lg:h-[529px] mx-auto">
                            <Image
                                src="/images/benefit.svg"
                                alt="Benefits illustration"
                                fill
                                className="object-contain"
                            />

                            
                            {subBenefits.map((subBenefit) => (
                                <SubBenefitCard key={subBenefit.alt} {...subBenefit} />
                            ))}

                            
                            <GalleryIcon />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
