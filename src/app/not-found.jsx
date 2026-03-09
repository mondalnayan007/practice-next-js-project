import Link from 'next/link';
import React from 'react';

const NotFound = () => {
    return (
        <div className='min-h-screen flex flex-col items-center justify-center gap-3'>
            <h2>404 | Page Not Found</h2> 
            <Link href={'/'} className='p-3 font-semibold bg-blue-300 text-white'>Go to Home</Link>
        </div>
    );
};

export default NotFound;