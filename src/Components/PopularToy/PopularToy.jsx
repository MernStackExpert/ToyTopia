import { useEffect, useState } from "react";
import ToyCard from "../ToyCard/ToyCard";
import { Link } from "react-router";
import { FaArrowRight } from "react-icons/fa";

const PopularToy = () => {
    const [toys, setToys] = useState([]);
    const [loading, setLoading] = useState(true);

    const popularToys = toys.slice(0, 8);

    useEffect(() => {
        setLoading(true);
        fetch("/toyData.json")
            .then(res => res.json())
            .then(data => {
                setToys(data);
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="text-center my-20">
                <span className="loading loading-lg loading-spinner text-indigo-600"></span>
            </div>
        );
    }

    return (
        <section className="my-16 md:my-24 container mx-auto px-4">

            {/* TOP SECTION WITH BUTTON */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-12">
                <div className="text-center md:text-left">
                    <h2 className="text-3xl md:text-5xl font-extrabold mb-3">
                        Popular <span className="text-indigo-600">Toys</span>
                    </h2>
                    <p className="text-gray-600 max-w-xl text-lg">
                        Check out the most loved toys in our collection, brought to you by local sellers.
                    </p>
                </div>

                {/* BUTTON RIGHT SIDE */}
                <Link to="/allToys">
                    <button className="mt-6 cursor-pointer  md:mt-0 flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300">
                        All Toys <FaArrowRight className="text-base" />
                    </button>
                </Link>
            </div>

            {/* TOY GRID */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {popularToys.map(toy => (
                    <ToyCard key={toy.toyId} toy={toy} />
                ))}
            </div>
        </section>
    );
};

export default PopularToy;
