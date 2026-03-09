import Title from '@/components/Title';
import Link from 'next/link';
import React from 'react';

const About = () => {
    return (
        <div>
            <nav className='space-x-4 px-5'>
                <Link href={'/about/contact'}>Contact</Link>
                <Link href={'/about/teams'}>Teams</Link>
            </nav>
            <div>
            
             <Title>Welcome to About page</Title>
        </div>
        </div>
        
    );
};

export default About;