import { createBrowserRouter } from "react-router";
import RootLayout from "../RootLayout/RootLayout.jsx";
import Home from "../Pages/Home/Home.jsx";
import About from "../Pages/About/About.jsx";
import Company from "../Pages/Company/Company.jsx";
import Login from "../Pages/Login/Login.jsx";
import Registration from "../Pages/Registration/Registration.jsx";
import CompanyDetails from "../Pages/CompanyDetails/CompanyDetails.jsx";
import JobDetails from "../Pages/JobDetails/JobDetails.jsx";
import PrivateRoute from "../Component/PrivateRoute/PrivateRoute.jsx";
import Profile from "../Pages/Profile/Profile.jsx";
import CompanyPage from "../Pages/CompanyPage/CompanyPage.jsx";
import Jobs from "../Pages/Jobs/Jobs.jsx";
import SubmitForm from "../Component/SubmitForm/SubmitForm.jsx";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,

        children: [
            {
                path: "/",
                Component: Home,
                loader: () => fetch('/Data.json')
            },
            {
                path: "/jobs",
                loader: () => fetch('/Data.json'),
                element: (
                    <PrivateRoute>
                        <Jobs></Jobs>
                    </PrivateRoute>
                )
            },
            {
                path: "/company",
                Component: Company,
            },
            {
                path: "/login",
                Component: Login,
            },
            {
                path: "/registration",
                Component: Registration,
            },
            {
                path: "/Companydetails/:id",
                element: (
                    <PrivateRoute>
                        <CompanyDetails></CompanyDetails>
                    </PrivateRoute>
                ),
                loader: () => fetch('/Data.json'),

            },
            {
                path: "/profile",
                element: (
                    <PrivateRoute>
                        <Profile></Profile>
                    </PrivateRoute>
                )
            },
            {
                path: "/companypage",
                loader: () => fetch('/Data.json'),
                Component: CompanyPage
            },
            {
                path: "/form",
                Component: SubmitForm
            }


        ]
    },
]);

