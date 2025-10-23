// src/contexts/AuthProvider.jsx

import {useEffect, useState } from 'react';
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    signOut,
    onAuthStateChanged,
    updateProfile,
    sendPasswordResetEmail // Forget Password-এর জন্য
} from 'firebase/auth';

import { auth } from '../Firebase/firebase.config';

import { AuthContext } from './AuthContext';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true); // লোডিং স্টেট

    // ১. নতুন ইউজার তৈরি (Register)
    const createUser = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth, email, password);
    };

    // ২. ইউজার লগইন (Login)
    const signIn = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password);
    };

    // ৩. গুগল দিয়ে সাইন-ইন
    const googleSignIn = () => {
        setLoading(true);
        return signInWithPopup(auth, googleProvider);
    };

    // ৪. ইউজার লগ-আউট
    const logOut = () => {
        setLoading(true);
        return signOut(auth);
    };

    // ৫. প্রোফাইল আপডেট (My Profile পেজের জন্য)
    const updateUserProfile = (name, photo) => {
        return updateProfile(auth.currentUser, {
            displayName: name,
            photoURL: photo
        });
    };

    // ৬. পাসওয়ার্ড রিসেট (Forget Password চ্যালেঞ্জের জন্য)
    const resetPassword = (email) => {
        setLoading(true);
        return sendPasswordResetEmail(auth, email);
    }

    // ৭. ইউজার লগইন আছে কি না তা চেক করা (সবচেয়ে গুরুত্বপূর্ণ)
    // onAuthStateChanged একটি পর্যবেক্ষক সেট করে
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            // console.log('Current User:', currentUser);
            setLoading(false); // লোডিং শেষ
        });

        // কম্পোনেন্ট আনমাউন্ট হলে পর্যবেক্ষক বন্ধ করে দেয়
        return () => {
            return unsubscribe();
        };
    }, []);

    // সব ফাংশন এবং স্টেট এখানে পাস করুন
    const authInfo = {
        user,
        loading,
        setLoading,
        createUser,
        signIn,
        googleSignIn,
        logOut,
        updateUserProfile,
        resetPassword
    };

    return (
        <AuthContext.Provider value={authInfo}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;