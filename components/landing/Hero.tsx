'use client';

import Image from 'next/image';
import Button from '../common/Button';

export default function Hero() {
    return (
        <section className="relative w-full min-h-screen flex items-start justify-center pt-[120px] sm:pt-[120px] md:pt-[150px] lg:pt-[210px] pb-12 sm:pb-12 md:pb-16 lg:pb-20 overflow-hidden">
            <div className="w-full max-w-[1292px] h-auto lg:h-[578px] mx-auto xl:ml-[130px] relative flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-0 px-6 lg:px-0">
                
                
                <div className="w-full lg:w-[555px] h-auto lg:h-[578px] relative flex flex-col items-center lg:items-start text-center lg:text-left">
                    
                    
                    <div className="relative mb-[50px]">
                        <h1 className="w-full lg:w-[555px] h-auto lg:h-[270px] text-5xl md:text-6xl lg:text-[80px] font-bold leading-[60px] md:leading-[75px] lg:leading-[90px] text-[#191A15] relative z-10">
                            We&apos;re here to Increase your Productivity
                        </h1>
                        <Image
                            src="/images/curve.svg"
                            alt="Curve decoration"
                            width={479}
                            height={26}
                            className="mt-[30px] mx-auto lg:mx-0"
                        />
                    </div>

            
                    <p className="w-full lg:w-[461px] h-auto lg:h-[90px] text-base md:text-lg font-medium leading-6 md:leading-[30px] text-black">
                        Let&apos;s make your work more organize and easily using the Biccas Dashboard with many of the latest features in managing work every day.
                    </p>

                
                    <div className="flex flex-row items-center justify-center lg:justify-start gap-6 md:gap-10 mt-[50px]">
                        <Button className="inline-flex justify-center items-center gap-2.5 rounded-[40px] px-6 md:px-[30px] py-4 md:py-5 bg-[#54BD95] text-white text-base md:text-lg font-medium leading-normal whitespace-nowrap">
                            Try free trial
                        </Button>
                        
                        <button className="flex items-center gap-3 group cursor-pointer hover:opacity-80 transition-opacity">
                            <Image 
                                src="/images/Play.svg" 
                                alt="Play" 
                                width={32} 
                                height={32} 
                            />
                            <span className="font-semibold text-secondary text-base whitespace-nowrap">
                                View Demo
                            </span>
                        </button>
                    </div>
                </div>

                <div className="w-full lg:w-[700px] h-auto lg:h-[559px] relative mt-8 lg:mt-0">
                    <div className="relative w-full h-[300px] md:h-[400px] lg:h-[559px]">
                        <Image
                            src="/images/RightSide.png"
                            alt="Hero Illustration"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}
