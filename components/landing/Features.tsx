import React from 'react';
import Image from 'next/image';

interface Feature {
    title: string;
    description: string;
    image: string;
}

const features: Feature[] = [
    {
        title: 'Collaboration Teams',
        description: 'Here you can handle projects together with team virtually',
        image: '/images/feature1.svg',
    },
    {
        title: 'Cloud Storage',
        description: 'No need to worry about storage because we provide storage up to 2 TB',
        image: '/images/feature2.svg',
    },
    {
        title: 'Daily Analytics',
        description: 'We always provide useful information to make it easier for you every day',
        image: '/images/feature3.svg',
    },
];

function FeatureCard({ title, description, image }: Feature) {
    return (
        <div className="flex flex-col items-start hover:-translate-y-3 transition-all duration-300 relative z-0">
            <div className="relative w-full max-w-[364px] h-[300px] md:h-[350px] lg:h-[430px] mb-[30px] mx-auto">
                <Image
                    src={image}
                    alt={title}
                    fill
                    className="object-contain object-left"
                />
            </div>
            <h3 className="w-full lg:w-[282px] h-auto text-[#191A15] font-inter text-2xl md:text-[28px] lg:text-[30px] font-semibold leading-[30px] text-center lg:text-left">
                {title}
            </h3>
            <p className="w-full lg:w-[340px] text-[#A6A6A6] font-inter text-base md:text-lg font-medium leading-6 md:leading-[30px] text-center lg:text-left mt-4 md:mt-5 lg:mt-6">
                {description}
            </p>
        </div>
    );
}

export default function Features() {
    return (
        <section className="w-full py-20 relative">
            <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-0 flex flex-col gap-10 lg:gap-[74px]">

                {/* Header Row */}
                <div className="flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-[113px] text-center lg:text-left">
                    
                    {/* Title */}
                    <h2 className="w-full lg:w-[331px] h-auto lg:h-[122px] text-4xl md:text-[40px] lg:text-[50px] leading-normal font-semibold text-[#191A15] font-inter">
                        Our Features
                        <br />
                        <span className="text-[32px] lg:text-[40px] font-bold">you can get</span>
                    </h2>

                    {/* Description */}
                    <p className="w-full lg:w-[461px] h-auto lg:h-[90px] text-[#A6A6A6] font-inter text-base md:text-lg font-medium leading-6 md:leading-[30px]">
                        We offer a variety of interesting features that you can help increase your productivity at work and manage your project easily
                    </p>

                    {/* Button */}
                    <button className="w-full sm:w-auto min-w-[160px] h-[66px] rounded-[70px] bg-[#54BD95] text-white font-inter text-base md:text-lg font-medium leading-[30px] hover:bg-[#4aa582] transition-colors shadow-lg shadow-[#54BD95]/30 transform hover:scale-105 duration-200 flex items-center justify-center px-8 whitespace-nowrap">
                        Get Started
                    </button>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px] lg:gap-[44px]">
                    {features.map((feature) => (
                        <FeatureCard key={feature.title} {...feature} />
                    ))}
                </div>

            </div>
        </section>
    );
}
