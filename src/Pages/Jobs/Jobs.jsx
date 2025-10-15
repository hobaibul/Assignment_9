import React from "react";
import { Link, useLoaderData } from "react-router";
import { FaLocationDot } from "react-icons/fa6";
import { MdOutlineArrowRightAlt } from "react-icons/md";

const Jobs = () => {

    const data = useLoaderData();


    if (!data || !Array.isArray(data)) {
        return (
            <div className="text-center mt-20">
                <p className="text-red-500 text-lg">No data available.</p>
            </div>
        );
    }


    const jobs = data.flatMap((company) =>
        (company.jobs || []).map((job) => ({
            ...job,
            companyId: company.id,
            companyName: company.name,
            companyLogo: company.logo,
            companyWebsite: company.website,
        }))
    );

    if (jobs.length === 0) {
        return (
            <div className="text-center mt-20">
                <p className="text-gray-500 text-lg">No jobs found.</p>
            </div>
        );
    }

    return (
        <div className="py-12 bg-hero">
            <h1 className="text-3xl font-bold text-center text-[#7f22fe] mb-10">All Jobs</h1>

            <div className="w-11/12 mx-auto grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                {jobs.map((job) => (
                    <article key={job.id} className="border rounded-lg overflow-hidden shadow-sm bg-white">
                        <div className="flex items-center gap-4 p-4 bg-gray-50">
                            <img
                                src={job.companyLogo || "https://via.placeholder.com/48"}
                                alt={job.companyName}
                                className="w-12 h-12 rounded-full object-cover"
                            />
                            <div className="flex-1">
                                <h2 className="text-lg font-semibold">{job.title}</h2>
                                <p className="text-sm text-gray-600">{job.companyName}</p>
                            </div>

                            <div className="text-sm text-gray-600 flex flex-col items-end">
                                <div className="flex items-center gap-1">
                                    <FaLocationDot />
                                    <span>{job.location || "—"}</span>
                                </div>
                                <div className="flex items-center gap-1 mt-2">


                                </div>
                            </div>
                        </div>

                        <div className="p-4">
                            <p className="text-gray-700 mb-3">{job.description}</p>

                            <div className="flex items-center justify-between mb-3">
                                <div className="text-sm text-gray-700">$ {job.salary || "Negotiable"}</div>
                                <div className="text-sm font-medium text-gray-800">{job.jobType}</div>
                            </div>

                            <div className="mt-4">
                                <h3 className="font-semibold mb-2">Requirements</h3>
                                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                                    {(job.requirements || []).map((r, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-gray-700">
                                            <span className="text-violet-600 mt-1">
                                                <MdOutlineArrowRightAlt />
                                            </span>
                                            <span className="text-sm">{r}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex justify-end mt-4">

                                <Link to="/form">
                                    <button className='btn btn-primary' >Apply Now</button>
                                </Link>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default Jobs;
