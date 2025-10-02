import React from 'react';
import { FaLocationDot } from 'react-icons/fa6';
import { MdOutlineAccessTimeFilled, MdOutlineArrowRightAlt } from 'react-icons/md';
import { HiH1 } from 'react-icons/hi2';
import { Link, Outlet, useLoaderData, useParams } from 'react-router';

const CompanyDetails = () => {
    const { id } = useParams()
    const data = useLoaderData();

    const CompanyData = data.find(data => data.id == id);


    console.log(CompanyData);

    const { name, logo, location, website, industry, owner, employees, established, salary } = CompanyData;


    return (
        <>
            <div>
                <div className='flex gap-8  w-10/12 mx-auto mb-20 mt-10'>
                    <div className="h-full p-3 space-y-2 w-4/12 bg-hero shadow text-gray-800 " >
                        <div className="mx-auto" >
                            <img src={logo} alt="" className="w-12 h-12 rounded-full bg-gray-500 mx-auto" />
                            <div className='text-center mt-3'>
                                <h2 className="text-lg font-semibold mx-auto">{name}</h2>
                            </div>


                            <div className="flex justify-center gap-3 mt-4 divide-y ">
                                <a rel="noopener noreferrer" href="#" title="Email" className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-50 text-gray-500 hover:bg-violet-600 hover:text-gray-50">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
                                    </svg>
                                </a>
                                <a rel="noopener noreferrer" href="#" title="Twitter" className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-50 text-gray-500 hover:bg-violet-600 hover:text-gray-50">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50" fill="currentColor" className="w-4 h-4">
                                        <path d="M 50.0625 10.4375 C 48.214844 11.257813 46.234375 11.808594 44.152344 12.058594 C 46.277344 10.785156 47.910156 8.769531 48.675781 6.371094 C 46.691406 7.546875 44.484375 8.402344 42.144531 8.863281 C 40.269531 6.863281 37.597656 5.617188 34.640625 5.617188 C 28.960938 5.617188 24.355469 10.21875 24.355469 15.898438 C 24.355469 16.703125 24.449219 17.488281 24.625 18.242188 C 16.078125 17.8125 8.503906 13.71875 3.429688 7.496094 C 2.542969 9.019531 2.039063 10.785156 2.039063 12.667969 C 2.039063 16.234375 3.851563 19.382813 6.613281 21.230469 C 4.925781 21.175781 3.339844 20.710938 1.953125 19.941406 C 1.953125 19.984375 1.953125 20.027344 1.953125 20.070313 C 1.953125 25.054688 5.5 29.207031 10.199219 30.15625 C 9.339844 30.390625 8.429688 30.515625 7.492188 30.515625 C 6.828125 30.515625 6.183594 30.453125 5.554688 30.328125 C 6.867188 34.410156 10.664063 37.390625 15.160156 37.472656 C 11.644531 40.230469 7.210938 41.871094 2.390625 41.871094 C 1.558594 41.871094 0.742188 41.824219 -0.0585938 41.726563 C 4.488281 44.648438 9.894531 46.347656 15.703125 46.347656 C 34.617188 46.347656 44.960938 30.679688 44.960938 17.09375 C 44.960938 16.648438 44.949219 16.199219 44.933594 15.761719 C 46.941406 14.3125 48.683594 12.5 50.0625 10.4375 Z"></path>
                                    </svg>
                                </a>
                                <a rel="noopener noreferrer" href="#" title="GitHub" className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-50 text-gray-500 hover:bg-violet-600 hover:text-gray-50">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-4 h-4">
                                        <path d="M10.9,2.1c-4.6,0.5-8.3,4.2-8.8,8.7c-0.5,4.7,2.2,8.9,6.3,10.5C8.7,21.4,9,21.2,9,20.8v-1.6c0,0-0.4,0.1-0.9,0.1 c-1.4,0-2-1.2-2.1-1.9c-0.1-0.4-0.3-0.7-0.6-1C5.1,16.3,5,16.3,5,16.2C5,16,5.3,16,5.4,16c0.6,0,1.1,0.7,1.3,1c0.5,0.8,1.1,1,1.4,1 c0.4,0,0.7-0.1,0.9-0.2c0.1-0.7,0.4-1.4,1-1.8c-2.3-0.5-4-1.8-4-4c0-1.1,0.5-2.2,1.2-3C7.1,8.8,7,8.3,7,7.6C7,7.2,7,6.6,7.3,6 c0,0,1.4,0,2.8,1.3C10.6,7.1,11.3,7,12,7s1.4,0.1,2,0.3C15.3,6,16.8,6,16.8,6C17,6.6,17,7.2,17,7.6c0,0.8-0.1,1.2-0.2,1.4 c0.7,0.8,1.2,1.8,1.2,3c0,2.2-1.7,3.5-4,4c0.6,0.5,1,1.4,1,2.3v2.6c0,0.3,0.3,0.6,0.7,0.5c3.7-1.5,6.3-5.1,6.3-9.3 C22,6.1,16.9,1.4,10.9,2.1z"></path>
                                    </svg>
                                </a>
                            </div>
                        </div>

                        <div className="divide-y w-10/12 mx-auto" >
                            <ul className="pt-2 pb-4 space-y-1 text-sm">

                            </ul>
                            <div className='pb-10'>
                                <h1 className='text-2xl mt-12'>Profile Overview</h1>
                                <div className='space-y-6 mt-9'>
                                    <div className='flex gap-6'>
                                        <h1 className='font-semibold w-24'>Owner Name</h1>
                                        <p className='text-gray-700'>{owner}</p>
                                    </div>
                                    <div className='flex gap-6'>
                                        <h1 className='font-semibold w-24'>location</h1>
                                        <p className='text-gray-700'>{location}</p>
                                    </div>
                                    <div className='flex gap-6'>
                                        <h1 className='font-semibold w-24'>Employees</h1>
                                        <p className='text-gray-700'>{employees}</p>
                                    </div>
                                    <div className='flex gap-6'>
                                        <h1 className='font-semibold w-24'>Website</h1>
                                        <p className='text-gray-700'>{website}</p>
                                    </div>
                                    <div className='flex gap-6 '>
                                        <h1 className='font-semibold w-24'>Industry</h1>
                                        <p className='text-gray-700'>{industry}</p>
                                    </div>
                                    <div className='flex gap-6'>
                                        <h1 className='font-semibold w-24'>Established</h1>
                                        <p className='text-gray-700'>{established}</p>
                                    </div>

                                </div>

                                <button className='btn bg-[#db4251] hover:bg-[#de1227] text-white w-full mt-16'>Contact </button>
                            </div>
                        </div>
                    </div>

                    <div className='w-8/12 bg-gray-100 shadow text-gray-800'>
                        <div className='p-6'>
                            <h1 className='text-2xl font-semibold mb-6'>About Company</h1>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae odio at nesciunt alias tenetur sunt incidunt ipsam obcaecati aut quasi labore et voluptatum neque dolorum repellat atque accusantium quas suscipit, ab placeat? Ipsa atque veritatis consectetur voluptate magni id voluptatum, suscipit eos magnam architecto delectus, aperiam facilis cum tempore a. Placeat laborum voluptatibus excepturi illum nulla eligendi debitis eius. Fugiat totam nemo aspernatur deserunt repellendus perferendis omnis temporibus consequatur voluptatem.</p>
                        </div>
                    </div>
                </div>


                <div>
                    <h1 className='text-center text-[#7f22fe] font-bold text-3xl mb-10'>Jobs</h1>
                    <div>
                        {CompanyData.jobs.map((job) => (
                            <div key={job.id}>


                                <div>
                                    <div className='w-10/12 mx-auto mb-20'>
                                        <div className='flex justify-between items-center  bg-gray-100  p-5'>
                                            <div>
                                                <img src={logo} alt="" className="w-12 h-12 rounded-full bg-gray-500 mx-auto" />
                                            </div>
                                            <div>
                                                <h1>{job.title}</h1>

                                            </div>
                                            <div className='flex items-center gap-2'>
                                                <span><FaLocationDot /></span>
                                                <p> {job.location}</p>
                                            </div>
                                            <div className='flex gap-2 items-center'>
                                                <span><MdOutlineAccessTimeFilled /></span>
                                                <p>{job.salary}</p>
                                            </div>
                                            <div>
                                                <p>{job.jobType}</p>
                                            </div>
                                        </div>
                                        <div className='flex justify-between bg-hero p-5'>

                                            <h1>Experience : 2 - 3 years</h1>
                                         
                                            <button className="btn" onClick={() => document.getElementById('my_modal_4').showModal()}>Details</button>
                                            <dialog id="my_modal_4" className="modal">
                                                <div className="modal-box w-11/12 max-w-5xl">

                                                    <div className="px-4 py-16 mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20 dark:bg-gray-100 dark:text-gray-800" bis_skin_checked="1">
                                                        <h2 className="mb-8 text-4xl font-bold leading-none text-center">What do we have to offer?</h2>
                                                        <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                                                            <li className="flex items-center space-x-2">
                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-5 h-5 fill-current dark:text-violet-600">
                                                                    <path d="M426.072,86.928A238.75,238.75,0,0,0,88.428,424.572,238.75,238.75,0,0,0,426.072,86.928ZM257.25,462.5c-114,0-206.75-92.748-206.75-206.75S143.248,49,257.25,49,464,141.748,464,255.75,371.252,462.5,257.25,462.5Z"></path>
                                                                    <polygon points="221.27 305.808 147.857 232.396 125.23 255.023 221.27 351.063 388.77 183.564 366.142 160.937 221.27 305.808"></polygon>
                                                                </svg>
                                                                <span>{job.title}</span>
                                                            </li>
                                                            <li className="flex items-center space-x-2">
                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-5 h-5 fill-current dark:text-violet-600">
                                                                    <path d="M426.072,86.928A238.75,238.75,0,0,0,88.428,424.572,238.75,238.75,0,0,0,426.072,86.928ZM257.25,462.5c-114,0-206.75-92.748-206.75-206.75S143.248,49,257.25,49,464,141.748,464,255.75,371.252,462.5,257.25,462.5Z"></path>
                                                                    <polygon points="221.27 305.808 147.857 232.396 125.23 255.023 221.27 351.063 388.77 183.564 366.142 160.937 221.27 305.808"></polygon>
                                                                </svg>
                                                                <span>Salary: {job.salary} </span>
                                                            </li>
                                                            <li className="flex items-center space-x-2">
                                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-5 h-5 fill-current dark:text-violet-600">
                                                                    <path d="M426.072,86.928A238.75,238.75,0,0,0,88.428,424.572,238.75,238.75,0,0,0,426.072,86.928ZM257.25,462.5c-114,0-206.75-92.748-206.75-206.75S143.248,49,257.25,49,464,141.748,464,255.75,371.252,462.5,257.25,462.5Z"></path>
                                                                    <polygon points="221.27 305.808 147.857 232.396 125.23 255.023 221.27 351.063 388.77 183.564 366.142 160.937 221.27 305.808"></polygon>
                                                                </svg>
                                                                <span>{job.jobType}</span>
                                                            </li>
                                                            <li className="flex items-center space-x-2 col-span-3">
                                                                <div>
                                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" className="w-5 h-5 fill-current dark:text-violet-600">
                                                                        <path d="M426.072,86.928A238.75,238.75,0,0,0,88.428,424.572,238.75,238.75,0,0,0,426.072,86.928ZM257.25,462.5c-114,0-206.75-92.748-206.75-206.75S143.248,49,257.25,49,464,141.748,464,255.75,371.252,462.5,257.25,462.5Z"></path>
                                                                        <polygon points="221.27 305.808 147.857 232.396 125.23 255.023 221.27 351.063 388.77 183.564 366.142 160.937 221.27 305.808"></polygon>
                                                                    </svg>
                                                                </div>
                                                                <h2 className="text-lg mb-3 w-5/12 mt-2">Requirements:</h2>
                                                                <br />
                                                                <span>

                                                                    <div className="mt-4">

                                                                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                                            {job.requirements.map((r, index) => (
                                                                                <li
                                                                                    key={index}
                                                                                    className="flex items-start gap-2 text-gray-700"
                                                                                >
                                                                                    <span className="text-violet-600 text-xl mt-1">
                                                                                        <MdOutlineArrowRightAlt />
                                                                                    </span>
                                                                                    <p>{r}</p>
                                                                                </li>
                                                                            ))}
                                                                        </ul>
                                                                    </div>
                                                                </span>
                                                            </li>

                                                        </ul>
                                                        <div className="flex justify-end">


                                                            <Link to="/form">
                                                                <button className='btn btn-primary' >Apply Now</button>
                                                            </Link>

                                                        </div>

                                                    </div>


                                                    <div className="modal-action">
                                                        <form method="dialog">
                                                            {/* if there is a button, it will close the modal */}
                                                            <button className="btn">Close</button>
                                                        </form>
                                                    </div>
                                                </div>
                                            </dialog>

                                        </div>
                                    </div>
                                </div>




                            </div>
                        ))}

                    </div>
                </div>





            </div>
        </>

    );
};

export default CompanyDetails;