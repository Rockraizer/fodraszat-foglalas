"use client";
import React, { useState } from 'react'
import Image from "next/image";
import Link from "next/link";

const Header = () => {
    const [isOpen, setIsOpen] = useState(false);

    const buttonClasses = 'text-[#EEEEEE] font-bold text-sm px-2 py-1 border-2 border-gray-100 hover:bg-[#00ADB5] rounded-lg transition duration-300';
    const buttons = (
        <>
        <Link href="/pages/price" className="flex items-center">
            <button className={buttonClasses}>Árak</button>
        </Link>
        <Link href="/pages/booking" className="flex items-center">
            <button className={buttonClasses}>Időpontfoglalás</button>
        </Link>
        </>
    )
  return (
    <nav className="text-zinc-100 fixed w-full bg-[#222831] shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-24">
                <div className="flex flex-row w-full justify-between items-center">
                    <Link href="/" className="flex items-center">
                        <Image
                            src="/logo_white.png" // A public mappába tedd a logo.png-t!
                            alt="Fodrászat logó"
                            width={85}
                            height={85}
                            className="mr-2"
                            priority
                        />
                        <span className="text-xl font-bold">Fodrászat</span>
                    </Link>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-2">
                            {buttons}
                        </div>
                    </div>
                </div>
                <div className='md:hidden'>
                    <button onClick={()=>{setIsOpen(!isOpen)}} type='button' className="fill-gray-100">
                        <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
        {
            isOpen && (
                <div className="flex flex-col gap-y-2 md:hidden px-4 sm:px-6 pb-2">
                    {buttons}
                </div>
            )
        }
    </nav>
  )
}

export default Header