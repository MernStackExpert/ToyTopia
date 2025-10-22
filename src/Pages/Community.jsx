// src/pages/Community.jsx

import { useContext } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
// import { Helmet } from 'react-helmet';
const Community = () => {
    const { user } = useContext(AuthContext);

    return (
        <div className="container mx-auto px-4 my-12 min-h-[calc(100vh-300px)]">
           
                <title>ToyTopia | Community Hub</title>
            

            <div 
                className="text-center bg-base-200 p-10 rounded-lg shadow-lg mb-12"
                data-aos="fade-down"
                data-aos-duration="1000" 
            >
                <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                    Welcome to the ToyTopia Community!
                </h2>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Hi, <span className="font-bold">{user?.displayName || 'Member'}</span>! 
                    This is our exclusive space for parents and toy lovers to connect.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                <div 
                    className="card bg-base-100 shadow-xl border transition-transform hover:-translate-y-2 border-gray-200"
                    data-aos="fade-up"
                    data-aos-delay="100" 
                >
                    <div className="card-body">
                        <h3 className="card-title text-2xl">Discussion Forums</h3>
                        <p>Ask questions, share tips on educational toys, or discuss your favorite local sellers.</p>
                        <div className="card-actions justify-end mt-4">
                            <button className="btn btn-primary">Browse Forums</button>
                        </div>
                    </div>
                </div>

                <div 
                    className="card bg-base-100 shadow-xl border transition-transform hover:-translate-y-2 border-gray-200"
                    data-aos="fade-up" 
                    data-aos-delay="200"
                >
                    <div className="card-body">
                        <h3 className="card-title text-2xl">Upcoming Events</h3>
                        <p>Check out the upcoming local toy fairs, workshops for kids, and community meetups.</p>
                        <div className="card-actions justify-end mt-4">
                            <button className="btn btn-primary btn-outline">View Calendar</button>
                        </div>
                    </div>
                </div>

                <div 
                    className="card bg-base-100 shadow-xl border transition-transform hover:-translate-y-2 border-gray-200"
                    data-aos="fade-up" 
                    data-aos-delay="300"
                >
                    <div className="card-body">
                        <h3 className="card-title text-2xl">Seller Spotlight</h3>
                        <p>This week, we are featuring "Crafty Creations" by Jane Doe. Learn their story!</p>
                        <div className="card-actions justify-end mt-4">
                            <button className="btn btn-primary btn-outline">Read More</button>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Community;