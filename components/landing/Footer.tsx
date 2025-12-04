import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface FooterLink {
    label: string;
    href: string;
}

interface FooterSection {
    title: string;
    links: FooterLink[];
}

const footerSections: FooterSection[] = [
    {
        title: 'Support',
        links: [
            { label: 'Help center', href: '#' },
            { label: 'Account information', href: '#' },
            { label: 'About', href: '#' },
            { label: 'Contact us', href: '#' }
        ]
    },
    {
        title: 'Help and Solution',
        links: [
            { label: 'Talk to support', href: '#' },
            { label: 'Support docs', href: '#' },
            { label: 'System status', href: '#' },
            { label: 'Covid response', href: '#' }
        ]
    },
    {
        title: 'Product',
        links: [
            { label: 'Update', href: '#' },
            { label: 'Security', href: '#' },
            { label: 'Beta test', href: '#' },
            { label: 'Pricing product', href: '#' }
        ]
    }
];

const avatars = [
    { src: '/images/avatar1.svg', alt: 'Avatar 1' },
    { src: '/images/avatar2.svg', alt: 'Avatar 2' },
    { src: '/images/avatar3.svg', alt: 'Avatar 3' },
    { src: '/images/avatar4.svg', alt: 'Avatar 4' },
    { src: '/images/footerplay.svg', alt: 'Play' }
];

function FooterLinkSection({ title, links, className = '' }: FooterSection & { className?: string }) {
    return (
        <div className={className}>
            <h4 className="mb-3 md:mb-5 lg:mb-8 font-inter text-white text-sm md:text-base lg:text-lg font-medium">
                {title}
            </h4>
            <ul className="space-y-2 md:space-y-4 lg:space-y-6 font-inter text-[#A6A6A6] text-xs md:text-[15px] lg:text-lg font-medium">
                {links.map((link) => (
                    <li key={link.label}>
                        <Link href={link.href} className="hover:text-white transition-colors">
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

function EmailSubscription() {
    return (
        <div className="w-full max-w-[500px] mb-8">
            <div className="flex flex-col gap-3 md:gap-4 lg:gap-6">
                <div className="flex items-center gap-3 mb-1 md:mb-2">
                    <span className="text-[28px] md:text-4xl lg:text-[50px] font-semibold font-inter text-[#54BD95]">
                        Biccas
                    </span>
                </div>
                <p className="text-[#A6A6A6] font-inter w-full max-w-[286px] text-[13px] md:text-[15px] lg:text-lg font-medium leading-5 md:leading-6 lg:leading-[30px]">
                    Get started now try our product
                </p>

                <div className="relative w-full">
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full bg-transparent border border-[#545454] rounded-full py-2.5 md:py-3 lg:py-4 pl-4 md:pl-5 lg:pl-6 pr-12 md:pr-14 lg:pr-16 text-white placeholder:text-[#A6A6A6] focus:outline-none focus:border-[#54BE96] font-inter text-[13px] md:text-sm lg:text-base"
                    />
                    <button 
                        type="submit"
                        aria-label="Subscribe"
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-[#54BE96] rounded-full flex items-center justify-center hover:bg-[#4aa885] transition-colors"
                    >
                        <ArrowRight className="text-white w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6" />
                    </button>
                </div>
            </div>
        </div>
    );
}

function Testimonial() {
    return (
        <div className="mb-8 md:mb-12">
            <Image 
                src="/images/quote.svg" 
                alt="Quote" 
                width={45} 
                height={38}
                className="mb-6 md:mb-8 w-[35px] md:w-[45px] h-[30px] md:h-[38px]" 
            />
            <p className="text-[#A6A6A6] text-sm md:text-base lg:text-lg mb-6 md:mb-8 w-full max-w-[461px] font-inter leading-relaxed">
                I am very helped by this E-wallet application, my days are very easy to use this application and it&apos;s very helpful in my life, even I can pay in a short time 😍
            </p>
            <p className="text-[#A6A6A6] font-inter text-sm md:text-base lg:text-lg font-medium leading-[26px] md:leading-[30px]">
                — Aria Zinanrio
            </p>
        </div>
    );
}

function AvatarGroup() {
    return (
        <div className="flex items-center gap-3 md:gap-4 mb-12 md:mb-16 lg:mb-20 flex-wrap">
            {avatars.map((avatar) => (
                <Image
                    key={avatar.alt}
                    src={avatar.src}
                    alt={avatar.alt}
                    width={50}
                    height={50}
                    className="w-10 md:w-auto"
                />
            ))}
        </div>
    );
}

function FooterBottom() {
    return (
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 md:gap-4 w-full pt-4 md:pt-6 lg:pt-8 border-t border-[#2A2F3C] mt-6 md:mt-8 lg:mt-12">
            <p className="font-inter text-white text-[11px] md:text-[13px] lg:text-lg font-medium leading-[18px] md:leading-[22px] lg:leading-[30px] text-center md:text-left">
                © 2022 Biccas Inc. Copyright and rights reserved
            </p>
            <div className="flex items-center gap-2 md:gap-4 lg:gap-8 flex-wrap justify-center">
                <Link 
                    href="#" 
                    className="hover:text-white transition-colors font-inter text-white text-[11px] md:text-[13px] lg:text-lg font-medium leading-[18px] md:leading-[22px] lg:leading-[30px] whitespace-nowrap"
                >
                    Terms and Conditions
                </Link>
                <span className="w-1 h-1 bg-white rounded-full hidden md:block" aria-hidden="true" />
                <Link 
                    href="#" 
                    className="hover:text-white transition-colors font-inter text-white text-[11px] md:text-[13px] lg:text-lg font-medium leading-[18px] md:leading-[22px] lg:leading-[30px] whitespace-nowrap"
                >
                    Privacy Policy
                </Link>
            </div>
        </div>
    );
}

export default function Footer() {
    return (
        <footer className="mx-auto mt-[60px] md:mt-20 lg:mt-[100px] text-white pt-[60px] md:pt-[100px] lg:pt-[130px] px-4 sm:px-6 md:px-12 lg:px-[100px] overflow-hidden max-w-[1440px] w-full min-h-auto bg-[#161C28]">
            <div className="flex flex-col justify-between pb-8 md:pb-12 lg:pb-[50px]">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                    
                    {/* Left Column */}
                    <div className="flex flex-col">
                        <h2 className="text-[32px] md:text-[40px] lg:text-[50px] font-semibold mb-4 md:mb-6 font-inter text-white w-full max-w-[444px] leading-tight md:leading-normal">
                            People are Saying
                            <br />
                            About DoWhith
                        </h2>
                        <p className="text-[#A6A6A6] mb-8 md:mb-12 font-inter w-full max-w-[461px] text-sm md:text-base lg:text-lg font-medium leading-6 md:leading-7 lg:leading-[30px] mt-4 md:mt-5">
                            Everything you need to accept payment and grow your money or manage anywhere on the planet
                        </p>

                        <Testimonial />
                        <AvatarGroup />
                        <EmailSubscription />
                    </div>

                    {/* Right Column */}
                    <div className="flex flex-col items-start lg:items-end">
                        <div className="mb-12 md:mb-16 lg:mb-20 w-full max-w-[300px] md:max-w-[400px] lg:max-w-none">
                            <Image 
                                src="/images/rightfooter.svg" 
                                alt="Footer Illustration" 
                                width={500}
                                height={400}
                                className="w-full h-auto" 
                            />
                        </div>

                        <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-6 md:gap-8 mb-8 mt-8 md:mt-16 lg:mt-32">
                            {footerSections.map((section, index) => (
                                <FooterLinkSection
                                    key={section.title}
                                    {...section}
                                    className={index === 2 ? 'col-span-2 sm:col-span-1' : ''}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <FooterBottom />
            </div>
        </footer>
    );
}
