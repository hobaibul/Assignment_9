import React, { useContext, useState } from 'react';
import HeroImg from "../../assets/image/Hero.jpg"
import { BiSolidQuoteLeft } from 'react-icons/bi';
import { Link } from 'react-router';
import { MainContext } from '../../RootLayout/RootLayout';

const Hero = () => {

    const { user } = useContext(MainContext);
    return (
        <div>
            <div>
                <section className="bg-hero text-gray-800">
                    <div className="container flex flex-col justify-center p-6 mx-auto sm:py-12 lg:py-24 lg:flex-row lg:justify-between" bis_skin_checked="1">
                        <div className="flex flex-col justify-center p-6 text-center rounded-sm lg:max-w-md xl:max-w-2xl lg:text-left" bis_skin_checked="1">
                            <h1 className="text-5xl font-bold leading-none sm:text-6xl text-gray-700">Hundred of
                                <span className="text-violet-600"> Jobs </span> is Waiting for you
                            </h1>
                            <p className="mt-6 mb-8 text-xl text-gray-500 sm:mb-12">Find jobs, create trackable resumes and enrich your applications.Carefully crafted after analyzing the needs of different industries.
                            </p>
                            <div className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start" bis_skin_checked="1">
                                {user ? "" : <>
                                    <Link to="/login" rel="noopener noreferrer" href="#" className="px-8 py-3 text-lg font-semibold rounded bg-violet-600 text-gray-50">Login</Link>
                                    <Link to="/registration" rel="noopener noreferrer" href="#" className="px-8 py-3 text-lg font-semibold border rounded border-gray-800">Registration</Link>
                                </>}
                            </div>
                        </div>
                        <div className="flex items-center justify-center p-6 mt-8 lg:mt-0 sm:h-80 lg:h-96 xl:h-112 2xl:h-128 relative" bis_skin_checked="1">
                            <img src={HeroImg} className="object-contain h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128" />
                            <span className='absolute top-2 left-0 text-5xl bs-primary '><BiSolidQuoteLeft /></span>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Hero;