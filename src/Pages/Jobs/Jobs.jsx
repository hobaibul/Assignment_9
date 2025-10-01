import { useLoaderData } from 'react-router';
import { FaLocationDot } from "react-icons/fa6";
import { MdOutlineAccessTimeFilled } from "react-icons/md";

const Jobs = () => {
    const data = useLoaderData();

    return (
        <div>
            <h1 className="text-2xl font-bold text-center my-6">All Jobs</h1>

            {data.map((company) => company.jobs.map((job) => (
                <div key={job.id}>
                    <div>
                        <div className='w-10/12 mx-auto mb-20'>
                            <div className='flex justify-between items-center  bg-gray-100  p-5'>
                                <div>
                                    <img src={company.logo} alt="" className="w-12 h-12 rounded-full bg-gray-500 mx-auto" />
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
                                    <p>50 min ago</p>
                                </div>
                                <div>
                                    <p>{job.jobType}</p>
                                </div>
                            </div>
                            <div className='flex justify-between bg-hero p-5'>

                                <h1>Experience : 2 - 3 years</h1>
                                <button>Apply Now</button>

                            </div>
                        </div>
                    </div>




                </div>
            )))}
        </div>
    );
};

export default Jobs;

