// src/pages/MyProfile.jsx

import { useContext } from 'react';
import toast from 'react-hot-toast';
import { AuthContext } from '../Contexts/AuthContext'; 
import { Helmet } from 'react-helmet'; 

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
                
               
                window.location.reload(); 
            })
            .catch(error => {
                console.error(error);
                toast.error(error.message);
            });
    };

    if (!user) {
        return <div className="text-center my-20">Loading profile...</div>;
    }

    return (
        <div className="container mx-auto px-4 my-12 min-h-[calc(100vh-300px)]">
            <Helmet>
                <title>ToyTopia | My Profile</title>
            </Helmet>

            <div className="max-w-2xl mx-auto bg-base-100 shadow-xl border rounded-lg p-8">
                <h2 className="text-3xl font-bold text-center mb-8">My Profile</h2>

                <div className="flex flex-col items-center mb-8">
                    <div className="avatar mb-4">
                        <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                            <img src={user.photoURL || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg"} />
                        </div>
                    </div>
                    <h3 className="text-2xl font-semibold">{user.displayName || "No Name Set"}</h3>
                    <p className="text-gray-500">{user.email || "No Email"}</p>
                    {user.email ? null : <p className="text-red-500">Email not verified or found.</p>}
                </div>

                <div className="divider">Update Information</div>

                <form onSubmit={handleUpdateProfile}>
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text">Your Name</span>
                        </label>
                        <input 
                            type="text" 
                            name="name" 
                            placeholder="Enter your name" 
                            
                            className="input input-bordered ml-2" 
                            defaultValue={user.displayName} 
                            required 
                        />
                    </div>
                    <div className="form-control mt-4">
                        <label className="label">
                            <span className="label-text">New Photo URL</span>
                        </label>
                        <input 
                            type="text" 
                            name="photoURL" 
                            placeholder="Enter new photo URL" 
                            
                            className="input input-bordered ml-2"
                            defaultValue={user.photoURL}
                            required 
                        />
                    </div>
                    <div className="form-control mt-6 flex justify-center items-center">
                        <button type="submit" className="btn btn-primary w-100">Update Profile</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MyProfile;