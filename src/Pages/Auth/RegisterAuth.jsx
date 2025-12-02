// src/pages/Register.jsx

import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import { AuthContext } from "../../Contexts/AuthContext";
// import { Helmet } from "react-helmet";
import { toast } from "react-toastify";


const RegisterAuth = () => {
  const { createUser, updateUserProfile , googleSignIn } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false); 

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const photoURL = form.photoURL.value;
    const password = form.password.value;

    setError(""); 

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      toast("Password must be at least 6 characters long.");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setError("Password must contain at least one uppercase letter.");
      toast("Password must contain at least one uppercase letter.")
      return;
    }
    if (!/[a-z]/.test(password)) {
      setError("Password must contain at least one lowercase letter.");
      toast("Password must contain at least one lowercase letter.");
      return;
    }

    createUser(email, password)
      .then((result) => {
        result; // just amni likha rakha
        // const loggedUser = result.user;
        // console.log(loggedUser);

        updateUserProfile(name, photoURL)
          .then(() => {
            // console.log("Profile updated!");
            toast.success("Registration Successful!");
            navigate("/"); 
          })
          .catch((profileError) => {
            console.error(profileError);
            setError(profileError.message);
          });
      })
      .catch((err) => {
        console.error(err);
        setError("Email Already In Use . Try Another Email.");
        toast.error("Email Already In Use . Try Another Email.");
      });
  };

  const handleGoogleRegister = () => {
 setError(''); 
googleSignIn()
.then(result => {
  result; // just amni likha rakha
//  const user = result.user;
//  console.log('Google User:', user);
  toast.success('Registration Successful with Google!');
  navigate('/'); 
 })
 .catch(err => {
  console.error('Google Sign-In Error:', err);
  setError(err.message);
  toast.error(err.message);
 });
 };
  return (
    <div className="hero min-h-screen bg-base-200">
        <title>ToyTopia | Register</title>
      <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl font-bold">Register Now!</h1>
            <p className="py-6">
              Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
              excepturi exercitationem quasi. In deleniti eaque aut repudiandae
              et a id nisi.
            </p>
          </div>
          <div className="card bg-base-100 w-full max-w-120  shrink-0 shadow-2xl">
            <div className="card-body">
              <form onSubmit={handleRegister} className="card-body">
                <h1 className="text-3xl font-bold text-center">
                  Register Now!
                </h1>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Name</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    className="input input-bordered w-full"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Email</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    className="input input-bordered w-full"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Photo URL</span>
                  </label>
                  <input
                    type="text"
                    name="photoURL"
                    placeholder="Photo URL"
                    className="input input-bordered w-full"
                    required
                  />
                </div>
                <div className="form-control relative">
                  <label className="label">
                    <span className="label-text">Password</span>
                  </label>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    className="input input-bordered w-full"
                    required
                  />
                  <span
                    className="absolute top-9 right-4 cursor-pointer z-40"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </span>
                </div>
                {error && (
                  <label className="label">
                    <span className="label-text-alt text-red-500">{error}</span>
                  </label>
                )}
                <div className="form-control mt-6">
                  <button type="submit" className="btn btn-primary w-full">
                    Register
                  </button>
                </div>
                <p className="text-center mt-4">
                  Already have an account?{" "}
                  <Link to="/login" className="link link-primary">
                    Login
                  </Link>
                </p>
                <div className="divider">OR</div>
                <button
                  type="button"
                  className="btn btn-outline btn-primary"
                  onClick={handleGoogleRegister}
                >
                  <FaGoogle className="mr-2" /> Register with Google
                </button>{" "}
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterAuth;
