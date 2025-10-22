// src/pages/ForgetPassword.jsx

import { useContext } from 'react';
import { useLocation, useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { AuthContext } from '../Contexts/AuthContext';
import { Helmet } from 'react-helmet';

const ForgetPassword = () => {
    const { resetPassword, setLoading } = useContext(AuthContext);
    const location = useLocation();
    const Navigate = useNavigate();

    // Login পেজ থেকে পাস করা ইমেইলটি নিন (চ্যালেঞ্জ)
    const emailFromLogin = location.state?.email || '';

    const handlePasswordReset = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;

        if (!email) {
            toast.error('Please enter your email address.');
            return;
        }

        resetPassword(email)
            .then(() => {
                toast.success('Password reset link has been sent to your email!');
                setLoading(false);
                
                // রিকোয়ারমেন্ট: ইউজারকে Gmail-এ রিডাইরেক্ট করুন
                // এটি একটি বাহ্যিক লিঙ্ক, তাই window.location.href ব্যবহার করুন
                window.location.href = 'https://mail.google.com/'; 
                
                // অথবা, ইউজারকে লগইন পেজে ফেরত পাঠান (এটি বেটার প্র্যাকটিস)
                // navigate('/login');
            })
            .catch(error => {
                console.error(error);
                toast.error(error.message);
                setLoading(false);
            });
    };

    return (
        <div className="hero min-h-screen bg-base-200">
            <Helmet>
                <title>ToyTopia | Reset Password</title>
            </Helmet>
            <div className="card w-full max-w-md shadow-2xl bg-base-100">
                <form onSubmit={handlePasswordReset} className="card-body">
                    <h1 className="text-3xl font-bold text-center">Forgot Password</h1>
                    <p className="text-center text-gray-600">
                        Enter your email address and we will send you a link to reset your password.
                    </p>
                    
                    <div className="form-control">
                        <label className="label"><span className="label-text">Email</span></label>
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="Your Email" 
                            className="input input-bordered ml-2" 
                            // চ্যালেঞ্জ: Login পেজ থেকে আসা ইমেইলটি এখানে বসান
                            defaultValue={emailFromLogin} 
                            required 
                        />
                    </div>
                    
                    <div className="form-control mt-6">
                        <button type="submit" className="btn btn-primary">
                            Send Reset Link
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ForgetPassword;