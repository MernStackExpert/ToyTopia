// src/components/PopularToys.jsx
import { useEffect, useState } from "react";
import ToyCard from "../ToyCard/ToyCard";


const PopularToy = () => {
    const [toys, setToys] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        fetch('/toyData.json') 
            .then(res => res.json())
            .then(data => {
                setToys(data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error fetching popular toys:", error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="text-center my-10"><span className="loading loading-lg loading-spinner"></span></div>;
    }

    return (
        <div className="my-16 md:my-24 container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Popular Toys</h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                Check out the most loved toys in our collection, brought to you by local sellers.
            </p>

            {/* খেলনার কার্ডগুলো গ্রিড আকারে দেখানো হচ্ছে */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {toys.map(toy => (
                    <ToyCard
                        key={toy.toyId}
                        toy={toy}
                    />
                ))}
            </div>
        </div>
    );
};

export default PopularToy;