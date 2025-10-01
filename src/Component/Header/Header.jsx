import React, { useContext } from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { MainContext } from '../../RootLayout/RootLayout';

const Header = () => {
    const navigation = useNavigate();

    const { handleLogOut, user } = useContext(MainContext);
    return (

        <div>
            <header className="p-4 dark:bg-gray-100 dark:text-gray-800">
                <div className="container flex justify-between h-16 mx-auto" bis_skin_checked="1">
                    <div className='w-16'>
                        <Link to='/'>
                            <img src="https://img.freepik.com/premium-vector/free-vector-beautiful-flying-hummingbird-design-element-banners-posters-leaflets-brochur_1009653-1.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
                        </Link>
                    </div>


                    <ul className="items-stretch hidden space-x-3 lg:flex">
                        <li className="flex">
                            <NavLink to="/" className="flex items-center px-4 -mb-1 border-b-2">
                                Home
                            </NavLink>
                        </li>
                        <li className="flex">
                            <NavLink to="/companypage" className="flex items-center px-4 -mb-1 border-b-2">
                                Company
                            </NavLink>
                        </li>
                        <li className="flex">
                            <NavLink to="/jobs" className="flex items-center px-4 -mb-1 border-b-2">
                                Jobs
                            </NavLink>
                        </li>
                    </ul>
                    <div className="items-center flex-shrink-0 hidden lg:flex gap-4" bis_skin_checked="1">
                        <div className='w-12 h-12 rounded-full '>
                            <Link to="/Profile">
                                <img src={`${user ? user.photoURL : ""}`} alt="" />
                            </Link>
                        </div>



                        {user ? (
                            <button
                                onClick={handleLogOut}
                                className="self-center px-8 py-3 font-semibold rounded bg-violet-600 text-gray-50 cursor-pointer"
                            >
                                Logout
                            </button>
                        ) : (
                            <>
                                <button
                                    onClick={() => navigation('/login')}
                                    className="self-center px-8 py-3 rounded bg-violet-600 text-gray-50 cursor-pointer"
                                >
                                    Login
                                </button>
                                <button
                                    onClick={() => navigation('/registration')}
                                    className="self-center px-8 py-3 rounded bg-violet-600 text-gray-50 cursor-pointer ml-2"
                                >
                                    Registration
                                </button>
                            </>
                        )}



                    </div>
                    <button className="p-4 lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6 dark:text-gray-800">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
                        </svg>
                    </button>
                </div>
            </header>
        </div>
    );
};

export default Header;