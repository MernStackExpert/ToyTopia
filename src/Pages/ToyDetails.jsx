
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { useParams } from 'react-router';
import NotFound from './NotFound';
import { toast } from 'react-toastify';
 // successful message দেখানোর জন্য

const ToyDetails = () => {
    const { id } = useParams(); // ১. URL থেকে id নেওয়া
    const [toy, setToy] = useState(null);
    const [loading, setLoading] = useState(true);

    // ২. ডেটা fetch করা
    useEffect(() => {
        setLoading(true);
        fetch('/toyData.json') // public ফোল্ডার থেকে fetch
            .then(res => res.json())
            .then(data => {
                // ৩. নির্দিষ্ট খেলনাটি খুঁজে বের করা
                // URL-এর id (string) এবং JSON-এর toyId (number) তুলনা করার জন্য '==' ব্যবহার করা ভালো
                const foundToy = data.find(t => t.toyId == id); 
                setToy(foundToy);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching toy details:", err);
                setLoading(false);
            });
    }, [id]); // id পরিবর্তন হলে যেন আবার fetch হয়

    // "Try Now" ফর্ম সাবমিট হ্যান্ডলার
    const handleTryNowSubmit = (e) => {
        e.preventDefault(); // পেজ রিলোড বন্ধ করা
        
        // রিকোয়ারমেন্ট অনুযায়ী: কোনো ডেটা সেভ করার দরকার নেই
        // শুধু একটি সফল বার্তা দেখান
        toast('Your request has been submitted successfully!');
        
        // ফর্মটি রিসেট করুন
        e.target.reset();
    };


    // লোডিং স্টেট
    if (loading) {
        return <div className="text-center my-20"><span className="loading loading-lg loading-spinner"></span></div>;
    }

    // যদি খেলনা খুঁজে না পাওয়া যায়
    if (!toy) {
        return <div className="text-center my-20"><NotFound></NotFound></div>;
    }

    // ৪. ডেটা এবং ফর্ম দেখানো
    const { pictureURL, toyName, sellerName, sellerEmail, price, rating, availableQuantity, description } = toy;

    return (
        <div className="container mx-auto px-4 my-12">
            <Helmet>
                {/* ডাইনামিক টাইটেল */}
                <title>ToyTopia | Details: {toyName}</title>
            </Helmet>

            {/* খেলনার বিস্তারিত তথ্য */}
            <div className="card lg:card-side bg-base-100 shadow-xl border border-gray-200">
                <figure className="lg:w-1/2 p-6 bg-gray-100">
                    <img src={pictureURL} alt={toyName} className="rounded-lg object-contain h-full w-full max-h-[500px]" />
                </figure>
                <div className="card-body lg:w-1/2">
                    <h2 className="card-title text-3xl font-bold">{toyName}</h2>
                    <p className="text-lg text-gray-600 my-4">{description}</p>
                    <div className="divider my-0"></div>
                    <p className="text-2xl font-semibold text-primary">${price}</p>
                    <div className="flex justify-between text-gray-700">
                        <p><strong>Rating:</strong> {rating} ★</p>
                        <p><strong>Available:</strong> {availableQuantity} units</p>
                    </div>
                    <div className="divider my-0"></div>
                    <h3 className="text-lg font-semibold">Seller Information</h3>
                    <p><strong>Seller:</strong> {sellerName}</p>
                    <p><strong>Email:</strong> {sellerEmail}</p>
                </div>
            </div>

            {/* "Try Now" ফর্ম সেকশন */}
            <div className="my-16 p-8 bg-base-200 rounded-lg max-w-3xl mx-auto shadow-lg">
                <h3 className="text-2xl font-bold text-center mb-6">Want to Try This Toy?</h3>
                <p className="text-center text-gray-600 mb-6">Submit your info and our local seller will get in touch!</p>
                <form onSubmit={handleTryNowSubmit}>
                    <div className="form-control">
                        <label className="label ">
                            <span className="label-text">Your Name</span>
                        </label>
                        <input type="text" name="name" placeholder="Enter your name" className="input input-bordered ml-2" required />
                    </div>
                    <div className="form-control mt-4">
                        <label className="label">
                            <span className="label-text">Your Email</span>
                        </label>
                        <input type="email" name="email" placeholder="Enter your email" className="input input-bordered ml-2" required />
                    </div>
                    <div className="form-control mt-6">
                        <button type="submit" className="btn btn-primary btn-block">Try Now</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ToyDetails;