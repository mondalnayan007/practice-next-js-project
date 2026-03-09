"use client"
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import Navlink from './Navlink';

const Header = () => {
    const pathname = usePathname();
    console.log(pathname)

    if(pathname.startsWith('/dashboard'))
    {
        return <></>
    }
    return (
        <div className='flex items-center justify-between px-4'>
            <Link href={'/'} className='text-xl font-semibold p-2 '>🐳Dev Story </Link>

            <nav className='space-x-5'>

                <Navlink href={"/login"}>Login</Navlink>
                <Navlink href={"/register"}>Register</Navlink>
                <Navlink href={"/tutorials"}>Tutorials</Navlink>
                <Navlink href={"/stories"}>Stories</Navlink>
                <Navlink href={"/about"}>About</Navlink>
                


            </nav>
        </div>
    );
};

export default Header;