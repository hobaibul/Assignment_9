import React from 'react';


import Hero from '../../Component/Hero/Hero';
import Work from '../../Component/Hero/Work';
import CompanyPage from '../CompanyPage/CompanyPage';
const Home = () => {
   

    return (
        <div>
            <Hero></Hero>
            <Work></Work>
            <CompanyPage></CompanyPage>
        </div>
    );
};

export default Home;