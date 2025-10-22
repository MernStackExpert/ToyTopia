// src/pages/MyProfile.jsx

import { useContext } from 'react';

import { AuthContext } from '../Contexts/AuthContext'; 
import { Helmet } from 'react-helmet'; 
import { toast } from 'react-toastify';
const MyProfile = () => {
    const { user, updateUserProfile } = useContext(AuthContext);

    // ফর্ম সাবমিট হ্যান্ডলার
    const handleUpdateProfile = (e) => {
        e.preventDefault();
        const form = e.target;
        const name = form.name.value;
        const photoURL = form.photoURL.value;

        updateUserProfile(name, photoURL)
            .then(() => {    
                toast.success('Profile Updated Successfully!');
                window.location.reload(); // পেজ রিলোড করে নতুন ডেটা দেখানোর জন্য
            })
            .catch(error => {
                console.error(error);
                toast.error(error.message);
            });
    };

    if (!user) {
        // user লোড হওয়া পর্যন্ত একটি লোডিং স্পিনার দেখানো যেতে পারে
        return (
            <div className="flex justify-center items-center my-20 min-h-[calc(100vh-300px)]">
                <span className="loading loading-lg loading-spinner text-primary"></span>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 my-12 min-h-[calc(100vh-300px)]">
            <Helmet>
                <title>ToyTopia | My Profile</title>
            </Helmet>

            {/* --- অ্যানিমেশন ১: পুরো প্রোফাইল কার্ডটি (Fade In) --- */}
            <div 
                className="max-w-2xl mx-auto bg-base-100 shadow-xl border rounded-lg p-8"
                data-aos="fade-in"
                data-aos-duration="1000"
            >
                <h2 className="text-3xl font-bold text-center mb-8">My Profile</h2>

                <div className="flex flex-col items-center mb-8">
                    <div className="avatar mb-4">
                        <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                            <img src={user.photoURL || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg"} alt="User Profile" />
                        </div>
                    </div>
                    <h3 className="text-2xl font-semibold">{user.displayName || "No Name Set"}</h3>
                    <p className="text-gray-500">{user.email || "No Email"}</p>
                    {user.email ? null : <p className="text-red-500">Email not verified or found.</p>}
                </div>

                <div className="divider">Update Information</div>

                <form onSubmit={handleUpdateProfile}>
                    {/* --- অ্যানিমেশন ২: নাম ইনপুট ফিল্ড (Fade Up) --- */}
                    <div className="form-control" data-aos="fade-up" data-aos-delay="100">
                        <label className="label">
                            <span className="label-text">Your Name</span>
                        </label>
                        <input 
                            type="text" 
                            name="name" 
                            placeholder="Enter your name" 
                            className="input input-bordered w-full" // ml-2 ছিল, w-full করে দিলাম যাতে পুরো প্রস্থ নেয়
                            defaultValue={user.displayName} 
                            required 
                        />
                    </div>
                    {/* --- অ্যানিমেশন ৩: ফটো URL ইনপুট ফিল্ড (Fade Up) --- */}
                    <div className="form-control mt-4" data-aos="fade-up" data-aos-delay="200">
                        <label className="label">
                            <span className="label-text">New Photo URL</span>
                        </label>
                        <input 
                            type="text" 
                            name="photoURL" 
                            placeholder="Enter new photo URL" 
                            className="input input-bordered w-full" // ml-2 ছিল, w-full করে দিলাম
                            defaultValue={user.photoURL}
                            required 
                        />
                    </div>
                    {/* --- অ্যানিমেশন ৪: আপডেট বাটন (Fade Up) --- */}
                    <div className="form-control mt-6 flex justify-center items-center">
                        <button type="submit" className="btn btn-primary w-full max-w-xs">Update Profile</button> 
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MyProfile;