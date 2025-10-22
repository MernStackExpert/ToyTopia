// src/components/FeaturedSellers.jsx

const FeaturedSellers = () => {
    return (
        <div className="my-16 md:my-24 container mx-auto px-4 py-16 bg-base-200 rounded-lg">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">Meet Our Best Sellers</h2>
            <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
                We are proud to partner with talented local artisans and toy makers.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Seller 1 */}
                <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md text-center">
                    <div className="avatar mb-4">
                        <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                            <img src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.jpg" />
                        </div>
                    </div>
                    <h3 className="text-xl font-bold">Creative Crafts</h3>
                    <p className="text-gray-500 text-sm mb-3">Handmade Wooden Toys</p>
                     <p className="font-semibold">Rating : ⭐⭐⭐⭐⭐</p>
                </div>

                {/* Seller 2 */}
                <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md text-center">
                    <div className="avatar mb-4">
                        <div className="w-24 rounded-full ring ring-secondary ring-offset-base-100 ring-offset-2">
                            <img src="https://img.daisyui.com/images/stock/photo-1507003211169-0a1dd7228f2d.jpg" />
                        </div>
                    </div>
                    <h3 className="text-xl font-bold">ToyTech Innovators</h3>
                    <p className="text-gray-500 text-sm mb-3">Educational Gadgets</p>
                    <p className="font-semibold">Rating : ⭐⭐⭐⭐⭐</p>
                </div>

                {/* Seller 3 */}
                <div className="flex flex-col items-center p-6 bg-white rounded-lg shadow-md text-center">
                    <div className="avatar mb-4">
                        <div className="w-24 rounded-full ring ring-accent ring-offset-base-100 ring-offset-2">
                            <img src="https://img.daisyui.com/images/stock/photo-1494790108377-be9c29b29330.jpg" />
                        </div>
                    </div>
                    <h3 className="text-xl font-bold">Plushie Pals</h3>
                    <p className="text-gray-500 text-sm mb-3">Soft & Cuddly Toys</p>
                    <p className="font-semibold">Rating : ⭐⭐⭐⭐⭐</p>
                </div>

            </div>
        </div>
    );
};

export default FeaturedSellers;