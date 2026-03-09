"use client"
import { useRouter } from 'next/navigation';
import React from 'react';

const Banner = () => {

    const router = useRouter()

    const handlclick = () => {
       const pass = prompt("Enter your password");
       if(pass === '1234')
       {
            router.push('/dashboard')
       }
       else{
        alert("invalid password")
       }
    }

    return (
        <div className='bg-cyan-100 text-center py-6 space-y-3'>
            <h1 className='text-3xl font-semibold '>Welcome to Dev Story </h1>
            <button onClick={handlclick} className='px-3 py-2 font-semibold rounded-xl text-white bg-blue-400 cursor-pointer'>Share Story</button>
        </div>
    );
};

export default Banner;