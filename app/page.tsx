import Hero from '@/components/landing/Hero';
import LogoStrip from '@/components/landing/LogoStrip';
import Support from '@/components/landing/Support';
import Features from '@/components/landing/Features';
import Benefits from '@/components/landing/Benefits';
import Pricing from '@/components/landing/Pricing';
import Footer from '@/components/landing/Footer';
import Image from 'next/image';

export default function Home() {
    return (
        <main className="w-full min-h-screen mx-auto overflow-hidden relative">
            <div className="relative bg-[#F9F8FE]">
                <div className="absolute -top-[80px] md:-top-[120px] lg:-top-[150px] -left-[80px] md:-left-[120px] lg:-left-[150px] w-[400px] md:w-[500px] lg:w-[634px] h-[400px] md:h-[500px] lg:h-[634px] bg-[#54BE96] opacity-15 rounded-full blur-[80px] md:blur-[100px] lg:blur-[120px] -z-0" />
                <div className="absolute -bottom-[80px] md:-bottom-[120px] lg:-bottom-[150px] -right-[80px] md:-right-[120px] lg:-right-[150px] w-[400px] md:w-[500px] lg:w-[634px] h-[400px] md:h-[500px] lg:h-[634px] bg-[#54BE96] opacity-15 rounded-full blur-[80px] md:blur-[100px] lg:blur-[120px] -z-0" />
                <Hero />
                <LogoStrip />
                <Support />
            </div>
            <div className="relative bg-white">
                <div className="absolute top-[30%] left-[-50px] md:left-[-80px] lg:left-[-100px] w-[400px] md:w-[500px] lg:w-[634px] h-[400px] md:h-[500px] lg:h-[634px] bg-[#FFD6D6] rounded-full blur-[300px] md:blur-[400px] lg:blur-[500px] z-0 pointer-events-none" />
                <div className="absolute top-[60%] right-0 w-[400px] md:w-[500px] lg:w-[634px] h-[400px] md:h-[500px] lg:h-[634px] z-0 pointer-events-none">
                    <Image
                        src="/icons/background2.svg"
                        alt="Background Decoration"
                        fill
                        className="object-contain opacity-60"
                    />
                </div>
                <Features />
                <Benefits />
                <Pricing />
            </div>
            <Footer />
        </main>
    );
}
