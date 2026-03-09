import Title from '@/components/Title';
import React from 'react';

const TutorialsPage = async ({params}) => {
    const { slug } = await params
    const [technology,topic,page_no,subject] = slug || []
    return (
        <div>
            <Title>{technology} tutorials</Title>
            <div className='px-5 flex justify-between'>
                <h2>In this tutorial, we will learn about {topic}</h2>
                <p>Page no : {page_no}</p>
            </div>
        </div>
    );
};

export default TutorialsPage;