import React from 'react';


import Hero from '../../Component/Hero/Hero';
import Work from '../../Component/Hero/Work';
import { useLoaderData } from 'react-router';
import Company from '../Company/Company';
const Home = () => {
    const data = useLoaderData();
   
    return (
        <div>
            <Hero></Hero>
            <Work></Work>
           <div className='bg-hero pt-16 pb-16 mb-20'>
             <div className='w-10/12 grid col-end-1 md:grid-cols-2 lg:grid-cols-4 mx-auto gap-10 '>
                {
                    data.map(data => <Company data={data}></Company>)
                }
            </div>
           </div>
        </div>
    );
};

export default Home;