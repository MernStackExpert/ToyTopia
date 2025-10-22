// src/components/ShopByCategory.jsx

const ShopByCategory = () => {
    return (
        <div data-aos="fade-left" className="my-16 md:my-24 container mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Shop by Category</h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                Find the perfect toy by browsing our most popular categories.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Category Card 1 */}
                <div className="card bg-base-100 shadow-xl image-full transform transition-transform hover:scale-105">
                    <figure><img src="https://rokbucket.rokomari.io/ProductNew20190903/260X372/LEGO_10696_Classic_Medium_CreaCreative_B-LEGO-a6ab3-434335.png" alt="Building Blocks" className="object-cover w-full h-48" /></figure>
                    <div className="card-body justify-center items-center">
                        <h2 className="card-title text-2xl font-bold text-white">Building Blocks</h2>
                    </div>
                </div>

                {/* Category Card 2 */}
                <div className="card bg-base-100 shadow-xl image-full transform transition-transform hover:scale-105">
                    <figure><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8yDLMiQ2maMwYHRd8rOIFOCFNDO_gxaQrNg&s" alt="Vehicles" className="object-cover w-full h-48" /></figure>
                    <div className="card-body justify-center items-center">
                        <h2 className="card-title text-2xl font-bold text-white">Toy Vehicles</h2>
                    </div>
                </div>

                {/* Category Card 3 */}
                <div className="card bg-base-100 shadow-xl image-full transform transition-transform hover:scale-105">
                    <figure><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAX5KFvvmoIlsWEudm9w53jCrOWQ3lO90x1g&s" alt="Educational Toys" className="object-cover w-full h-48" /></figure>
                    <div className="card-body justify-center items-center">
                        <h2 className="card-title text-2xl font-bold text-white">Educational Toys</h2>
                    </div>
                </div>

                {/* Category Card 4 */}
                <div className="card bg-base-100 shadow-xl image-full transform transition-transform hover:scale-105">
                    <figure><img src="https://m.media-amazon.com/images/I/71twkJjbbFL._AC_UF1000,1000_QL80_.jpg" alt="Dolls" className="object-cover w-full h-48" /></figure>
                    <div className="card-body justify-center items-center">
                        <h2 className="card-title text-2xl font-bold text-white">Dolls & Figures</h2>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ShopByCategory;
