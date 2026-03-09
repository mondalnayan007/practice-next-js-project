import Link from 'next/link';
import React from 'react';

const Header = () => {
    return (
        <div className='flex items-center justify-between px-4'>
            <Link href={'/'} className='text-xl font-semibold p-2 '>🐳Dev Story </Link>

            <nav className='space-x-5'>

                <Link href={"/login"}>Login</Link>
                <Link href={"/register"}>Register</Link>
                <Link href={"/tutorials"}>Tutorials</Link>
                <Link href={"/stories"}>Stories</Link>
                <Link href={"/about"}>About</Link>
                


            </nav>
        </div>
    );
};

export default Header;