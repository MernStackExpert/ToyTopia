// src/pages/Login.jsx

import { useContext, useState } from 'react';
// --- এই লাইনটি ঠিক করা হয়েছে ---
import { Link, useLocation, useNavigate } from 'react-router'; 
import toast from 'react-hot-toast';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { FaGoogle } from 'react-icons/fa'; // Google আইকন
import { Helmet } from 'react-helmet';
import { auth } from './../../Firebase/firebase.config';
import { AuthContext } from '../../Contexts/AuthContext';

const LoginAuth = () => {
    const { signIn, setLoading } = useContext(AuthContext);
    const [error, setError] = useState('');
    
    // --- ইমেইলের জন্য স্টেট যোগ করা ---
    const [email, setEmail] = useState(''); 
    
    const navigate = useNavigate();
    const location = useLocation();

    // ইউজার যে পেজ থেকে লগইন পেজে এসেছে, লগইন শেষে তাকে সেখানেই ফেরত পাঠানো হবে
    const from = location.state?.from?.pathname || '/';

    // ইমেইল/পাসওয়ার্ড দিয়ে লগইন
    const handleLogin = (e) => {
        e.preventDefault();
        const form = e.target;
        const password = form.password.value;

        setError(''); // এরর রিসেট

        // --- signIn-এ 'email' স্টেট ব্যবহার করা ---
        signIn(email, password) 
            .then(result => {
                const user = result.user;
                console.log(user);
                toast.success('Login Successful!');
                navigate(from, { replace: true }); 
            })
            .catch(err => {
                console.error(err);
                setError(err.message);
                toast.error(err.message);
            });
    };

    // গুগল দিয়ে লগইন (এটি অপরিবর্তিত)
    const handleGoogleSignIn = () => {
        const provider = new GoogleAuthProvider();
        setLoading(true);
        signInWithPopup(auth, provider)
            .then(result => {
                const user = result.user;
                console.log(user);
                toast.success('Google Sign-In Successful!');
                navigate(from, { replace: true });
            })
            .catch(err => {
                console.error(err);
                setError(err.message);
                toast.error(err.message);
                setLoading(false);
            });
    };

    return (
        <div className="hero min-h-screen bg-base-200">
            <Helmet>
                <title>ToyTopia | Login</title>
            </Helmet>
            <div className="card w-full max-w-md shadow-2xl bg-base-100">
                <form onSubmit={handleLogin} className="card-body">
                    <h1 className="text-3xl font-bold text-center">Login Now!</h1>
                    
                    <div className="form-control">
                        <label className="label"><span className="label-text">Email</span></label>
                        <input 
                            type="email" 
                            name="email" 
                            placeholder="Your Email" 
                            className="input input-bordered w-full" 
                            required 
                            // --- ইনপুটটিকে "কন্ট্রোল্ড" করা ---
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    
                    <div className="form-control mt-3">
                        <label className="label"><span className="label-text">Password</span></label>
                        <input type="password" name="password" placeholder="Password" className="input input-bordered w-full" required />
                    </div>

                    {/* Forget Password চ্যালেঞ্জের লিঙ্ক */}
                    <label className="label">
                        {/* --- লিঙ্কে 'email' স্টেট পাস করা --- */}
                        <Link 
                            to="/forget-password" 
                            state={{ email: email }}
                            className="label-text-alt link link-hover"
                        >
                            Forgot password?
                        </Link>
                    </label>

                    {/* এরর মেসেজ */}
                    {error && <label className="label"><span className="label-text-alt text-red-500">{error}</span></label>}

                    <div className="form-control mt-6">
                        <button type="submit" className="btn btn-primary w-full">Login</button>
                    </div>

                    <p className="text-center mt-4">
                        New to ToyTopia? <Link to="/register" className="link link-primary">Register Now</Link>
                    </p>
                    
                    <div className="divider">OR</div>
                    
                    {/* গুগল লগইন বাটন */}
                    <button 
                        type="button" 
                        onClick={handleGoogleSignIn} 
                        className="btn btn-outline btn-primary"
                    >
                        <FaGoogle className="mr-2" /> Sign in with Google
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LoginAuth;