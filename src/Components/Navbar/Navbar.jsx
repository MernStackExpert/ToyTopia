import React, { use } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../../Contexts/AuthContext";
import toast from "daisyui/components/toast";
const Navbar = () => {

  const {user, loading, logOut} = use(AuthContext)

  console.log(user)
  
  const links = <>
  
  <NavLink to={"/"}>Home</NavLink>
  <NavLink to={"/my-profile"}>My Profile</NavLink>
  </>

  const navigate = useNavigate();

    // ৩. লগআউট হ্যান্ডলার তৈরি করুন
    const handleLogout = () => {
        logOut()
            .then(() => {
                toast.success('Logged out successfully!');
                // লগআউট করার পর ইউজারকে লগইন পেজে বা হোম পেজে পাঠিয়ে দিন
                navigate('/login'); 
            })
            .catch(error => {
                console.error(error);
                toast.error(error.message);
            });
    };

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {" "}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow font-bold space-y-3"
          >
           {
            links
           }
          </ul>
        </div>
        <a className="btn btn-ghost text-xl">ToyTopia</a>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-bold space-x-5">
          {
            links
           }
        </ul>
      </div>
      <div className="navbar-end">

        {
                    loading ? (
                   
                        <span className="loading loading-sm"></span>

                    ) : user ? (
                       
                        <div className="flex items-center gap-3">
                           
                            <div className="tooltip tooltip-bottom" data-tip={user.displayName || 'User Name'}>
                                <div className="avatar">
                                    <div className="w-10 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                                        <img 
                                            src={user.photoURL || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg"} 
                                            alt={user.displayName} 
                                        />
                                    </div>
                                </div>
                            </div>
                          
                            <Link to={"/login"}
                                onClick={handleLogout} 
                                className="btn btn-sm btn-outline"
                            >
                                Logout
                            </Link>
                        </div>

                    ) : (
                        // যদি ইউজার লগইন করা না থাকে
                        <Link to="/login" className="btn btn-sm btn-primary">
                            Login
                        </Link>
                    )
                }
        
      </div>
    </div>
  );
};

export default Navbar;
