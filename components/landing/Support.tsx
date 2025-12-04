import { Activity, PieChart, Command, LucideIcon } from 'lucide-react';
import Image from 'next/image';

interface Feature {
    icon: LucideIcon;
    title: string;
    description: string;
}

interface Rating {
    starsIcon: string;
    score: string;
    company: string;
}

const features: Feature[] = [
    {
        icon: Activity,
        title: "Publishing",
        description: "Plan, collaborate, and publish your content that drives meaningful engagement and growth for your brand"
    },
    {
        icon: PieChart,
        title: "Analytics",
        description: "Analyze your performance and create gorgeous reports"
    },
    {
        icon: Command,
        title: "Engagement",
        description: "Quickly navigate and engage with your audience"
    }
];

const ratings: Rating[] = [
    { starsIcon: "/icons/stars.svg", score: "4.9", company: "Databricks" },
    { starsIcon: "/icons/stars2.svg", score: "4.8", company: "Chainalysis" }
];

function FeatureCard({ icon: Icon, title, description, isLast }: Feature & { isLast: boolean }) {
    return (
        <div className={`flex items-start gap-4 md:gap-6 lg:gap-[30px] ${!isLast ? 'mb-6 md:mb-8 lg:mb-[33px]' : ''}`}>
            <div className="w-[50px] h-[50px] md:w-[60px] md:h-[60px] bg-white rounded-[15px] md:rounded-[20px] shadow-[0_4px_9px_0_rgba(0,0,0,0.05)] flex items-center justify-center shrink-0">
                <Icon className="w-6 h-6 text-[#54BD95]" />
            </div>
            <div className="space-y-2 md:space-y-[10px] flex-1">
                <h3 className="text-[22px] md:text-[24px] lg:text-[28px] font-bold text-[#191A15] font-sans leading-tight md:leading-normal">
                    {title}
                </h3>
                <p className="w-full max-w-[428px] text-[#A6A6A6] text-[14px] md:text-[16px] lg:text-[18px] font-medium leading-[24px] md:leading-[28px] lg:leading-[30px] font-sans">
                    {description}
                </p>
            </div>
        </div>
    );
}

function RatingCard({ starsIcon, score, company }: Rating) {
    return (
        <div className="flex flex-col">
            <Image src={starsIcon} alt="5 stars" width={142} height={26} />
            <p className="mt-4 md:mt-[30px] text-[16px] md:text-[18px] text-[#191A15] font-sans flex items-center gap-1">
                <span className="font-bold">{score}</span>
                <span className="font-normal">/</span>
                <span className="font-medium">5 rating</span>
            </p>
            <p className="mt-3 md:mt-[18px] text-[#A6A6A6] text-[16px] md:text-[18px] font-bold font-sans">
                {company}
            </p>
        </div>
    );
}

export default function Support() {
    return (
        <section className="pt-[60px] pb-20 bg-[#F9F8FE] mt-10 md:mt-[70px]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-[130px]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
                    <div className="space-y-6 md:space-y-8">
                        <h2 className="w-full max-w-[617px] text-[#191A15] font-sans text-[32px] md:text-[40px] lg:text-[50px] font-semibold leading-tight md:leading-normal">
                            How we support our partner all over the world
                        </h2>
                        <p className="w-full max-w-[644px] text-[#A6A6A6] font-sans text-sm md:text-base font-medium leading-[26px] md:leading-[30px]">
                            SaaS become a common delivery model for many business application, including office software, messaging software, payroll processing software, DBMS software, management software
                        </p>

                        <div className="flex flex-col sm:flex-row items-start gap-6 sm:gap-8 md:gap-12 lg:gap-[80px] mt-8 md:mt-12 lg:mt-[72px]">
                            {ratings.map((rating) => (
                                <RatingCard key={rating.company} {...rating} />
                            ))}
                        </div>
                    </div>

                    <div className="mt-8 lg:mt-0">
                        {features.map((feature, index) => (
                            <FeatureCard
                                key={feature.title}
                                {...feature}
                                isLast={index === features.length - 1}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
