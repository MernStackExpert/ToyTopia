import React from 'react';
import { Link } from 'react-router';

const ToyCard = ({toy}) => {
  const { toyId, pictureURL, toyName, price, rating, availableQuantity } = toy;
  return (
   <div className="card w-full bg-base-100 shadow-xl border border-gray-200">
            <figure className="px-10 pt-10 h-56">
                <img src={pictureURL} alt={toyName} className="rounded-xl h-full w-full object-contain" />
            </figure>
            <div className="card-body">
                <h2 className="card-title">{toyName}</h2>
                <p className="font-semibold text-lg text-secondary">${price}</p>
                <div className="flex justify-between text-sm">
                    <span>Rating: {rating} ★</span>
                    <span>Available: {availableQuantity}</span>
                </div>
                <div className="card-actions mt-4">
                    {/* এই বাটনটি প্রোটেক্টেড রুট Toy Details পেজে যাবে */}
                    <Link to={`/toy/${toyId}`} className="btn btn-primary w-full">
                        View More
                    </Link>
                </div>
            </div>
        </div>
  );
};

export default ToyCard;
