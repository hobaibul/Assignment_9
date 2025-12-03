import React, { useContext } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router';
import { MainContext } from '../../RootLayout/RootLayout';

const Registration = () => {
    const { handleRegistrationWithContext, setUser, handleUpdatedProfile } = useContext(MainContext);
    console.log(handleRegistrationWithContext);

    const location = useLocation();
    const from = location?.state?.from;

    const navigation = useNavigate();

    const handleRegistration = (e) => {
        e.preventDefault();

        const name = e.target.name.value;
        const photo = e.target.photo.value;
        const email = e.target.email.value;
        const password = e.target.password.value;
        const Confirm_Password = e.target.Confirm_Password.value;
        console.log(name, email, password);

        if (password.length < 6) {
            alert("At lest 6 charecter password");
            return;
        }

        if (password !== Confirm_Password) {
            alert("Confirm Password Not Match");
            return;
        }

        const regex = /^(?=.*[a-z])(?=.*[A-Z]).+$/

        if (!regex.test(password)) {
            alert("At least One Upper and One LowerCase Latter");
            return;
        }

        handleRegistrationWithContext(email, password)
            .then((result) => {
                const CurrentUser = result.user;

                handleUpdatedProfile({ displayName: name, photoURL: photo }).then(() => {
                    setUser({ ...CurrentUser, displayName: name, photoURL: photo });

                    navigation(from ? from : "/");
                }).catch((error) => {
                    console.log(error);
                    setUser(CurrentUser);
                });



                alert("User Registration Successfully");
            }).catch((error) => {
                const errorMessage = error.message;
                console.log(errorMessage);
            })
    }

    return (
        <div className="flex flex-col max-w-md p-6 rounded-md sm:p-10 mx-auto mt-10 bg-gray-100 dark:text-gray-800 mb-10" bis_skin_checked="1">
            <div className="mb-8 text-center" bis_skin_checked="1">
                <h1 className="my-3 text-4xl font-bold">Registration</h1>
                <p className="text-sm dark:text-gray-600">Registration your new account</p>
            </div>
            <form onSubmit={handleRegistration} className="space-y-12">

                <div className="space-y-4" bis_skin_checked="1">
                    <div bis_skin_checked="1">
                        <label htmlFor="name" className="block mb-2 text-sm">Name</label>
                        <input type="text" name="name" id="name" placeholder="leroy@jenkins.com" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800" />
                    </div>
                    <div bis_skin_checked="1">
                        <label htmlFor="photoc  " className="block mb-2 text-sm">Photo Url</label>
                        <input type="text" name="photo" id="photo" placeholder="photo url" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800" />
                    </div>
                    <div bis_skin_checked="1">
                        <label htmlFor="email" className="block mb-2 text-sm">Email address</label>
                        <input type="email" name="email" id="email" placeholder="leroy@jenkins.com" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800" />
                    </div>
                    <div bis_skin_checked="1">
                        <div className="flex justify-between mb-2" bis_skin_checked="1">
                            <label htmlFor="password" className="text-sm">Password</label>

                        </div>
                        <input type="password" name="password" id="password" placeholder="*****" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800" />
                    </div>
                    <div bis_skin_checked="1">
                        <div className="flex justify-between mb-2" bis_skin_checked="1">
                            <label htmlFor="password" className="text-sm">Confirm Password</label>

                        </div>
                        <input type="password" name="Confirm_Password" id="Confirm_Password" placeholder="*****" className="w-full px-3 py-2 border rounded-md dark:border-gray-300 dark:bg-gray-50 dark:text-gray-800" />
                    </div>
                </div>
                <div className="space-y-2" bis_skin_checked="1">
                    <div bis_skin_checked="1">
                        <button type="submit" className="w-full px-8 py-3 font-semibold rounded-md bg-violet-600 text-gray-50 cursor-pointer">Registration</button>
                    </div>
                    <p className="px-6 text-sm text-center dark:text-gray-600">Don't have an account yet?
                        <NavLink to="/login" className="hover:underline dark:text-violet-600 cursor-pointer">Login</NavLink>.
                    </p>
                </div>
            </form>
        </div>
    );
};

export default Registration;

