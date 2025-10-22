// src/pages/ForgetPassword.jsx

import { useContext } from 'react';
import { Link, useLocation } from 'react-router';
import toast from 'react-hot-toast';
import { AuthContext } from '../Contexts/AuthContext';


const ForgetPassword = () => {
    const { resetPassword, setLoading } = useContext(AuthContext);
    const location = useLocation();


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
                
                window.location.href = 'https://mail.google.com/'; 
                
                
            })
            .catch(error => {
                console.error(error);
                toast.error(error.message);
                setLoading(false);
            });
    };

    return (
        <div className="hero min-h-screen bg-base-200">
            
                <title>ToyTopia | Forget Password</title>
            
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
                    
                    <div className="form-control mt-6 flex justify-between items-center">
                        <button type="submit" className="btn btn-primary">
                            Send Reset Link
                        </button>

                        <Link to={"/login"} type="submit" className="font-semibold text-indigo-600 hover:underline">
                            Go To Login
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ForgetPassword;