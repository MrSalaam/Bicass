'use client';
import Link from 'next/link';
import Button from './Button';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="absolute left-1/2 -translate-x-1/2 top-[20px] lg:top-[40px] w-full max-w-[1440px] h-[40px] backdrop-blur-md z-50 rounded-[10px] flex items-center transition-all duration-300 px-4 sm:px-6 md:px-12 lg:px-[130px]">
            <div className="w-full flex justify-between lg:justify-start items-center">
                <Link href="/" className="text-[30px] lg:text-[50px] font-semibold leading-[30px] text-primary font-sans flex items-center">
                    Biccas
                </Link>
                <div className="hidden lg:flex items-center gap-[20px] xl:gap-[40px] ml-[100px] xl:ml-[339px]">
                    <Link href="/" className="text-[#000] text-[18px] font-medium leading-normal hover:text-primary transition-colors">Home</Link>
                    <Link href="#" className="text-[#A6A6A6] text-[16px] font-medium leading-normal hover:text-primary transition-colors">Product</Link>
                    <Link href="#" className="text-[#A6A6A6] text-[16px] font-medium leading-normal hover:text-primary transition-colors">FAQ</Link>
                    <Link href="#" className="text-[#A6A6A6] text-[16px] font-medium leading-normal hover:text-primary transition-colors">Blog</Link>
                    <Link href="#" className="text-[#A6A6A6] text-[16px] font-medium leading-normal hover:text-primary transition-colors whitespace-nowrap">About Us</Link>
                </div>

                <div className="hidden lg:flex items-center gap-[20px] xl:gap-[30px] ml-[50px] xl:ml-[130px]">
                    <Link href="/login" className="text-[#A6A6A6] text-[16px] font-medium leading-normal hover:text-primary transition-colors">
                        Login
                    </Link>
                    <Button className="w-[80px] h-[40px] rounded-[10px] bg-primary p-0 flex items-center justify-center text-[#F8F8FA] text-[16px] font-medium leading-normal shadow-none hover:shadow-none whitespace-nowrap">Sign Up</Button>
                </div>
                <div className="lg:hidden">
                    <button onClick={() => setIsOpen(!isOpen)} className="text-secondary">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
            {isOpen && (
                <div className="lg:hidden bg-white absolute top-full left-0 w-full rounded-b-[10px] shadow-lg border-t border-gray-100">
                    <div className="px-6 py-6 flex flex-col gap-4">
                        <Link href="/" onClick={() => setIsOpen(false)} className="text-[#000] text-[16px] font-medium hover:text-primary transition-colors">Home</Link>
                        <Link href="#" onClick={() => setIsOpen(false)} className="text-[#A6A6A6] text-[16px] font-medium hover:text-primary transition-colors">Product</Link>
                        <Link href="#" onClick={() => setIsOpen(false)} className="text-[#A6A6A6] text-[16px] font-medium hover:text-primary transition-colors">FAQ</Link>
                        <Link href="#" onClick={() => setIsOpen(false)} className="text-[#A6A6A6] text-[16px] font-medium hover:text-primary transition-colors">Blog</Link>
                        <Link href="#" onClick={() => setIsOpen(false)} className="text-[#A6A6A6] text-[16px] font-medium hover:text-primary transition-colors">About Us</Link>

                        <div className="h-[1px] w-full bg-gray-100 my-2"></div>

                        <Link href="/login" onClick={() => setIsOpen(false)} className="text-[#A6A6A6] text-[16px] font-medium hover:text-primary transition-colors">
                            Login
                        </Link>
                        <Button onClick={() => setIsOpen(false)} className="w-full h-[40px] rounded-[10px] bg-primary text-[#F8F8FA] text-[16px] font-medium shadow-none hover:shadow-none">
                            Sign Up
                        </Button>
                    </div>
                </div>
            )}
        </nav>
    );
}
