import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import AOS from "aos";
import { Helmet } from "react-helmet";
import Swal from "sweetalert2";

const ToyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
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
      })
      .catch((err) => {
        console.error("Error fetching toy details:", err);
        setLoading(false);
      });
  }, [id]);

  const handleTryNowSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      position: "center",
      icon: "success",
      title: "Your request has been submitted successfully!",
      showConfirmButton: false,
      timer: 1500,
    });

    e.target.reset();
  };

  if (loading) {
    return (
      <div className="text-center my-20">
        <span className="loading loading-lg loading-spinner text-indigo-600"></span>
      </div>
    );
  }

  if (!toy) {
    return (
   <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6 py-20">
  {/* Error Image or Icon */}
  <div className="mb-10">
    <img
      src="https://mir-s3-cdn-cf.behance.net/project_modules/1400/66e46030807321.56337239353ec.jpg" // public folder theke image
      alt="Toy Not Found"
      className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-2xl animate-bounce"
    />
  </div>

  {/* Heading */}
  <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-6">
    Toy Not Found
  </h1>

  {/* Description */}
  <p className="text-gray-500 text-lg md:text-xl mb-8 max-w-md text-center">
    Sorry! The toy you are looking for is not available. You can explore other toys or go back home.
  </p>

  {/* Go Home Button */}
  <Link
    to="/"
    className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-blue-700 transform hover:scale-105 transition-transform duration-300"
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
    subCategory,
    ageRange,
    material,
    weight,
    dimensions,
    brand,
    warranty,
    bestSeller,
    colorOptions,
    releaseDate,
  } = toy;

  return (
    <div className="container mx-auto px-4 my-12">
      <Helmet>
        <title>ToyTopia | Details: {toyName}</title>
      </Helmet>

      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-outline btn-sm shadow hover:bg-indigo-600 hover:text-white transition duration-300"
        >
          &larr; Back
        </button>
      </div>

      {/* Toy Info Card */}
      <div
        className="flex flex-col lg:flex-row bg-white shadow-2xl rounded-3xl border border-gray-200 overflow-hidden"
        data-aos="fade-up"
        data-aos-duration="1000"
      >
        <figure className="lg:w-1/2 bg-gray-50 p-6 flex items-center justify-center">
          <img
            src={pictureURL}
            alt={toyName}
            className="rounded-xl object-contain h-full w-full max-h-[500px]"
          />
        </figure>

        <div className="lg:w-1/2 p-8 flex flex-col gap-6">
          <h2 className="text-3xl lg:text-4xl font-bold">{toyName}</h2>
          <p className="text-gray-700 text-lg line-clamp-6">{description}</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-indigo-50 p-5 rounded-2xl border border-indigo-200 shadow-inner">
            <div className="space-y-2">
              <p>
                <strong>Price:</strong>{" "}
                <span className="text-indigo-600 text-xl">${price}</span>
              </p>
              <p>
                <strong>Rating:</strong>{" "}
                <span className="text-yellow-500">{rating} ★</span>
              </p>
              <p>
                <strong>Available:</strong> {availableQuantity} units
              </p>
              <p>
                <strong>Category:</strong> {subCategory}
              </p>
              <p>
                <strong>Age Range:</strong> {ageRange}
              </p>
            </div>

            <div className="space-y-2">
              <p>
                <strong>Brand:</strong> {brand}
              </p>
              <p>
                <strong>Material:</strong> {material}
              </p>
              <p>
                <strong>Weight:</strong> {weight}
              </p>
              <p>
                <strong>Dimensions:</strong> {dimensions}
              </p>
              <p>
                <strong>Warranty:</strong> {warranty}
              </p>
              <p>
                <strong>Release Date:</strong> {releaseDate}
              </p>
              <p>
                <strong>Best Seller:</strong> {bestSeller ? "Yes" : "No"}
              </p>
              <p>
                <strong>Colors:</strong> {colorOptions.join(", ")}
              </p>
            </div>
          </div>

          {/* Seller Info */}
          <div className="mt-4 p-4 bg-white rounded-xl border border-gray-200 shadow-sm">
            <h3 className="text-xl font-semibold mb-2">Seller Information</h3>
            <p>
              <strong>Name:</strong> {sellerName}
            </p>
            <p>
              <strong>Email:</strong> {sellerEmail}
            </p>
          </div>
        </div>
      </div>

      {/* Try Now Form */}
      <div
        className="my-16 p-8 bg-gradient-to-r from-indigo-50 via-white to-indigo-50 rounded-3xl shadow-xl max-w-3xl mx-auto border border-gray-200"
        data-aos="fade-up"
        data-aos-delay="200"
      >
        <h3 className="text-2xl font-bold text-center mb-6">
          Want to Try This Toy?
        </h3>
        <p className="text-center text-gray-600 mb-8">
          Submit your info and our local seller will get in touch!
        </p>

        <form onSubmit={handleTryNowSubmit} className="space-y-5">
          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Your Name</span>
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              className="input input-bordered w-full border-indigo-300 focus:border-indigo-500 focus:ring focus:ring-indigo-200 rounded-lg"
              required
            />
          </div>

          <div className="form-control">
            <label className="label">
              <span className="label-text font-semibold">Your Email</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="input input-bordered w-full border-indigo-300 focus:border-indigo-500 focus:ring focus:ring-indigo-200 rounded-lg"
              required
            />
          </div>

          <button
            type="submit"
            className="btn bg-gradient-to-r from-indigo-500 to-indigo-700 text-white w-full py-3 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
          >
            Try Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default ToyDetails;
