import Image from "next/image";

const pricingPlans = [
    { src: "/images/freeplan.svg", alt: "Free Plan" },
    { src: "/images/proplan.svg", alt: "Pro Plan" },
    { src: "/images/businessplan.svg", alt: "Business Plan" },
];

export default function Pricing() {
    return (
        <section className="py-20 font-inter relative z-10">
            <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-0 flex flex-col items-center">
                <h2 className="text-[#191A15] text-center font-bold w-full lg:w-[492px] h-auto lg:h-[146px] text-4xl md:text-[40px] lg:text-[50px] leading-[50px] md:leading-[60px] lg:leading-[73px]">
                    Choose Plan
                    <br />
                    That&apos;s Right For You
                </h2>

                <p className="text-[#A6A6A6] text-center font-bold mt-10 w-full lg:w-[519px] text-base md:text-lg">
                    Choose plan that works best for you, feel free to contact us
                </p>

                <div className="mt-10">
                    <Image
                        src="/images/toggle.svg"
                        alt="Toggle Monthly/Yearly"
                        width={340}
                        height={50}
                        className="w-full max-w-[280px] md:max-w-[320px] lg:w-[340px] h-auto"
                    />
                </div>

                <div className="mt-10 flex flex-col lg:flex-row gap-6 lg:gap-8 justify-center items-center w-full">
                    {pricingPlans.map((plan) => (
                        <div
                            key={plan.alt}
                            className="w-full max-w-[350px] hover:scale-105 transition-transform duration-300"
                        >
                            <Image
                                src={plan.src}
                                alt={plan.alt}
                                width={350}
                                height={400}
                                className="w-full h-auto"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
