import Image from 'next/image';

interface Logo {
    name: string;
    src: string;
}

const logos: Logo[] = [
    { name: 'Unsplash', src: '/icons/unsplash.svg' },
    { name: 'Notion', src: '/icons/notion.svg' },
    { name: 'INTERCOM', src: '/icons/intercom.svg' },
    { name: 'descript', src: '/icons/descript.svg' },
    { name: 'grammarly', src: '/icons/grammerly.svg' }
];

function LogoItem({ name, src }: Logo) {
    return (
        <div className="flex items-center justify-center gap-2 md:gap-[10px] cursor-pointer hover:scale-110 transition-transform duration-300">
            <Image
                src={src}
                alt={`${name} logo`}
                width={30}
                height={30}
                className="h-5 md:h-[25px] lg:h-[30px] w-auto object-contain"
            />
            <span className="text-[#A6A6A6] text-lg md:text-2xl lg:text-[30px] font-semibold font-sans">
                {name}
            </span>
        </div>
    );
}

export default function LogoStrip() {
    return (
        <section className="pt-[30px] md:pt-[50px]">
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-12 lg:px-[130px]">
                <h3 className="text-center text-[#191A15] text-2xl md:text-[32px] lg:text-[40px] font-bold leading-normal mb-8 md:mb-12 font-sans">
                    More than 25,000 teams use Collabs
                </h3>
                <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8 lg:gap-[50px] opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    {logos.map((logo) => (
                        <LogoItem key={logo.name} {...logo} />
                    ))}
                </div>
            </div>
        </section>
    );
}
