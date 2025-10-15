import React, { createContext, useEffect, useState } from 'react';
import { Outlet } from 'react-router';
import Header from '../Component/Header/Header';
import { auth } from '../firebase/firebase.config';
import { createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import Hero from '../Component/Hero/Hero';
import Footer from '../Pages/Footer/Footer';

export const MainContext = createContext();

const RootLayout = () => {
    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const handleRegistrationWithContext = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }
    const handleLoginWithContext = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }

    const handleForgetPassword = (email) => {
        console.log(email)
        sendPasswordResetEmail(auth, email)
            .then(() => {
                // Password reset email sent!
                // ..
            })
    }

    const handleUpdatedProfile = (updatedData) => {
        return updateProfile(auth.currentUser, updatedData)
    }

    const handleLogOut = () => {
        signOut(auth).then(() => {

            console.log("Logout")
        }).catch((error) => {

            console("Not lgout");
        });
    }


    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (CurrentUser) => {
            if (CurrentUser)

                setUser(CurrentUser);
            setLoading(false);


        });
        return () => {
            unsubscribe();
        }
    }, [])



    const ContextValue = {
        handleRegistrationWithContext,
        handleLoginWithContext,
        handleLogOut,
        setUser,
        loading,
        user,
        handleForgetPassword,
        handleUpdatedProfile
    }
    return (
        <div>
            <MainContext.Provider value={ContextValue}>
                <Header></Header>
                <Outlet></Outlet>
                <Footer></Footer>
            </MainContext.Provider>
        </div>
    );
};

export default RootLayout;