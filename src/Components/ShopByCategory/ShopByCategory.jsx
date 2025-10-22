// src/components/ShopByCategory.jsx

const ShopByCategory = () => {
    return (
        <div className="my-16 md:my-24 container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Shop by Category</h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                Find the perfect toy by browsing our most popular categories.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Category Card 1 */}
                <div className="card bg-base-100 shadow-xl image-full transform transition-transform hover:scale-105">
                    <figure><img src="https://i.ibb.co/3sHz42C/building-blocks.jpg" alt="Building Blocks" className="object-cover w-full h-48" /></figure>
                    <div className="card-body justify-center items-center">
                        <h2 className="card-title text-2xl font-bold text-white">Building Blocks</h2>
                    </div>
                </div>

                {/* Category Card 2 */}
                <div className="card bg-base-100 shadow-xl image-full transform transition-transform hover:scale-105">
                    <figure><img src="https://i.ibb.co/4PwxkLP/vehicles.jpg" alt="Vehicles" className="object-cover w-full h-48" /></figure>
                    <div className="card-body justify-center items-center">
                        <h2 className="card-title text-2xl font-bold text-white">Toy Vehicles</h2>
                    </div>
                </div>

                {/* Category Card 3 */}
                <div className="card bg-base-100 shadow-xl image-full transform transition-transform hover:scale-105">
                    <figure><img src="https://i.ibb.co/C0W2pYd/educational.jpg" alt="Educational Toys" className="object-cover w-full h-48" /></figure>
                    <div className="card-body justify-center items-center">
                        <h2 className="card-title text-2xl font-bold text-white">Educational Toys</h2>
                    </div>
                </div>

                {/* Category Card 4 */}
                <div className="card bg-base-100 shadow-xl image-full transform transition-transform hover:scale-105">
                    <figure><img src="https://i.ibb.co/jGGmF0x/dolls.jpg" alt="Dolls" className="object-cover w-full h-48" /></figure>
                    <div className="card-body justify-center items-center">
                        <h2 className="card-title text-2xl font-bold text-white">Dolls & Figures</h2>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ShopByCategory;
