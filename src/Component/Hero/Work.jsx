import React from 'react';
import WorkImg from "../../assets/image/process-01.png"

const Work = () => {
    return (
        <div>
            <section className="dark:bg-gray-100 dark:text-gray-800">
                <div className="container max-w-5xl px-4 py-12 mx-auto md:flex gap-10 justify-between items-center" bis_skin_checked="1">
                    <div className="" bis_skin_checked="1">
                        <div className="col-span-12 sm:col-span-3" bis_skin_checked="1">
                            <div className="text-center sm:text-left mb-14 before:block before:w-24 before:h-3 before:mb-5 before:rounded-md before:mx-auto sm:before:mx-0 dark:bg-violet-600" bis_skin_checked="1">
                                <h3 className="text-3xl font-semibold">How It Work</h3>
                                <span className="text-sm  tracking-wider  text-gray-600">Post a job to tell us about your project. We'll quickly match you with the right freelancers.</span>
                            </div> 
                        </div>
                        <div className="relative col-span-12 px-4 space-y-6 sm:col-span-9" bis_skin_checked="1">
                            <div className="col-span-12 space-y-12 relative px-4 sm:col-span-8 sm:space-y-8 sm:before:absolute sm:before:top-2 sm:before:bottom-0 sm:before:w-0.5 sm:before:-left-3 before:bg-gray-300" bis_skin_checked="1">
                                <div className="flex flex-col sm:relative sm:before:absolute sm:before:top-2 sm:before:w-4 sm:before:h-4 sm:before:rounded-full sm:before:left-[-35px] sm:before:z-[1] before:bg-violet-600" bis_skin_checked="1">
                                    <h3 className="text-xl font-semibold tracking-wide">Register an account </h3>
                                    <p className="mt-3">Due to its widespread use as filler text for layouts, non-readability is of great importance.</p>
                                </div>
                                <div className="flex flex-col sm:relative sm:before:absolute sm:before:top-2 sm:before:w-4 sm:before:h-4 sm:before:rounded-full sm:before:left-[-35px] sm:before:z-[1] before:bg-violet-600" bis_skin_checked="1">
                                    <h3 className="text-xl font-semibold tracking-wide">Find your Company</h3>
                                    <p className="mt-3">There are many variations of passages of avaibookmark-label, but the majority alteration in some form.</p>
                                </div>
                                <div className="flex flex-col sm:relative sm:before:absolute sm:before:top-2 sm:before:w-4 sm:before:h-4 sm:before:rounded-full sm:before:left-[-35px] sm:before:z-[1] before:bg-violet-600" bis_skin_checked="1">
                                    <h3 className="text-xl font-semibold tracking-wide">Apply for job</h3>
                                    <p className="mt-3">It is a long established fact that a reader will be distracted by the readable content of a page.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='h-full mt-32 w-full'>
                        <img className='' src={WorkImg} alt="" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Work;