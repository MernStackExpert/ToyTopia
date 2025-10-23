import { useEffect, useState } from "react";

import { Link, useParams } from "react-router";
import AOS from "aos";
import { Helmet } from "react-helmet";
import { toast } from "react-toastify";

const ToyDetails = () => {
  const { id } = useParams();
  const [toy, setToy] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch("/toyData.json")
      .then((res) => res.json())
      .then((data) => {
        const foundToy = data.find((t) => t.toyId == id);
        setToy(foundToy);
        setLoading(false);

        AOS.refresh();
        // --- --- ---
      })
      .catch((err) => {
        console.error("Error fetching toy details:", err);
        setLoading(false);
      });
  }, [id]);

  const handleTryNowSubmit = (e) => {
    e.preventDefault();

    toast("Your request has been submitted successfully!");

    e.target.reset();
  };

  if (loading) {
    return (
      <div className="text-center my-20">
        <span className="loading loading-lg loading-spinner"></span>
      </div>
    );
  }

  if (!toy) {
    return (
      <div className="text-center my-20">
        <h1 className="text-5xl font-semibold">Toy is Not Found</h1>
        <Link
          to="/"
          className="btn btn-primary btn-lg px-8 shadow-md hover:scale-105 transition-transform duration-300 mt-15"
        >
          Go Back Home
        </Link>
      </div>
    );
  }

  const {
    pictureURL,
    toyName,
    sellerName,
    sellerEmail,
    price,
    rating,
    availableQuantity,
    description,
  } = toy;

  return (
    <div className="container mx-auto px-4 my-12">
      <Helmet>
        <title>ToyTopia | Details: {toyName}</title>
      </Helmet>

      <div
        className="card lg:card-side bg-base-100 shadow-xl border border-gray-200"
        data-aos="fade-in"
        data-aos-duration="1000"
      >
        <figure className="lg:w-1/2 p-6 bg-gray-100">
          <img
            src={pictureURL}
            alt={toyName}
            className="rounded-lg object-contain h-full w-full max-h-[500px]"
          />
        </figure>
        <div className="card-body lg:w-1/2">
          <h2 className="card-title text-3xl font-bold">{toyName}</h2>
          <p className="text-lg text-gray-600 my-4">{description}</p>
          <div className="divider my-0"></div>
          <p className="text-2xl font-semibold text-primary">${price}</p>
          <div className="flex justify-between text-gray-700">
            <p>
              <strong>Rating:</strong> {rating} ★
            </p>
            <p>
              <strong>Available:</strong> {availableQuantity} units
            </p>
          </div>
          <div className="divider my-0"></div>
          <h3 className="text-lg font-semibold">Seller Information</h3>
          <p>
            <strong>Seller:</strong> {sellerName}
          </p>
          <p>
            <strong>Email:</strong> {sellerEmail}
          </p>
        </div>
      </div>

      <div
        className="my-16 p-8 bg-base-200 rounded-lg max-w-3xl mx-auto shadow-lg"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <h3 className="text-2xl font-bold text-center mb-6">
          Want to Try This Toy?
        </h3>
        <p className="text-center text-gray-600 mb-6">
          Submit your info and our local seller will get in touch!
        </p>
        <form onSubmit={handleTryNowSubmit}>
          <div className="form-control">
            <label className="label ">
              <span className="label-text">Your Name</span>
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="input input-bordered w-full"
              required
            />
          </div>
          <div className="form-control mt-4">
            <label className="label">
              <span className="label-text">Your Email</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
              required
            />
          </div>
          <div className="form-control mt-6">
            <button type="submit" className="btn btn-primary btn-block">
              Try Now
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ToyDetails;
