import React from 'react';

const Title = ({children}) => {
    return (
        <div className='bg-blue-200 text-2xl text-black font-semibold py-4 px-5 m-3 rounded-lg'>
            <h1>{children}</h1>
        </div>
    );
};

export default Title;