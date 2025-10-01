import React from 'react';


import Hero from '../../Component/Hero/Hero';
import Work from '../../Component/Hero/Work';
import { useLoaderData } from 'react-router';
import Company from '../Company/Company';
import CompanyPage from '../CompanyPage/CompanyPage';
const Home = () => {
    const data = useLoaderData();

    return (
        <div>
            <Hero></Hero>
            <Work></Work>
            <CompanyPage></CompanyPage>
        </div>
    );
};

export default Home;