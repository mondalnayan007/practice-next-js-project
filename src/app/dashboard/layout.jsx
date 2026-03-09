import Link from 'next/link';
import React from 'react';

const DashboardLayout = ({ children }) => {
    return (
        <div className='grid grid-cols-12 mt-3'>
            <div className='col-span-3 p-4 border-r-2'>
                <h2 className='text-3xl font-semibold'>Navigation</h2>
                <div className='flex flex-col my-5 gap-3'>
                  <Link href={'/dashboard/add-story'} className='p-2 w-full bg-gray-200 font-bold'>Add Story</Link>
                  <Link href={'/dashboard/my-profile'} className='p-2 w-full bg-gray-200 font-bold'>My Profile</Link>
                  <Link href={'/dashboard/settings'} className='p-2 w-full bg-gray-200 font-bold'>Settings</Link>
                </div>
            </div>
            <div className='col-span-9'>{children}</div>
            
            
        </div>
        
    );
};

export default DashboardLayout;