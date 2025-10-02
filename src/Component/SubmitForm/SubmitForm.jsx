import React from 'react';

const SubmitForm = () => {
    return (
        <div>
            <div className="max-w-lg mx-auto bg-white shadow-lg rounded-2xl p-6 mt-6 mb-10">
                <h2 className="text-2xl font-bold mb-4 text-center">Apply for this Job</h2>

                <form className="space-y-4">
      
                    <div>
                        <label className="block text-sm font-medium mb-1">Full Name</label>
                        <input
                            type="text"
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-400"
                            placeholder="Enter your name"
                        />
                    </div>

       
                    <div>
                        <label className="block text-sm font-medium mb-1">Email Address</label>
                        <input
                            type="email"
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-400"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Resume Link</label>
                        <input
                            type="url"
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-400"
                            placeholder="Paste your resume link"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Cover Letter</label>
                        <textarea
                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-400"
                            placeholder="Write a short cover letter"
                            rows="4"
                        ></textarea>
                    </div>

                 
                    <button
                        type="submit"
                        className="w-full bg-primary text-white py-2 rounded-lg  -700 transition"
                    >
                        Apply Now
                    </button>
                </form>
            </div>

        </div>
    );
};

export default SubmitForm;