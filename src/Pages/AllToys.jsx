import { useEffect, useState } from "react";
import { Link } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";

const AllToys = () => {
  const [toys, setToys] = useState([]);
  const [displayToys, setDisplayToys] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState("asc");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    setLoading(true);
    fetch("/toyData.json")
      .then((res) => res.json())
      .then((data) => {
        setToys(data);
        setDisplayToys(data);
        const uniqueCategories = ["All", ...new Set(data.map((toy) => toy.subCategory))];
        setCategories(uniqueCategories);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let filtered = toys;
    if (selectedCategory !== "All") filtered = filtered.filter((toy) => toy.subCategory === selectedCategory);
    if (searchText.trim()) {
      const q = searchText.trim().toLowerCase();
      filtered = filtered.filter((toy) => toy.toyName.toLowerCase().includes(q));
    }
    const sorted = [...filtered].sort((a, b) => {
      const pa = parseFloat(a.price || 0);
      const pb = parseFloat(b.price || 0);
      return sortOrder === "asc" ? pa - pb : pb - pa;
    });
    setDisplayToys(sorted);
  }, [searchText, toys, sortOrder, selectedCategory]);

  if (loading) {
    return (
      <div className="text-center my-20">
        <span className="loading loading-lg loading-spinner text-indigo-600"></span>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 my-12 flex flex-col lg:flex-row gap-8">
      <aside className="lg:w-1/4 bg-white rounded-2xl shadow-lg p-6 sticky top-18 h-fit w-full lg:block" data-aos="fade-right">
        <h3 className="text-xl font-bold mb-4">Filter by Category</h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat}>
              <button
                onClick={() => setSelectedCategory(cat)}
                className={`w-full text-left px-4 py-2 rounded-lg transition ${
                  selectedCategory === cat
                    ? "bg-indigo-600 text-white"
                    : "hover:bg-indigo-50 text-gray-700"
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <main className="flex-1 bg-white" data-aos="fade-left">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12">
          All <span className="text-indigo-600">Toys</span> Collection
        </h2>

        <div className="bg-white shadow-lg rounded-2xl p-4 sm:p-6 md:p-8 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6 border border-indigo-100 mb-8" data-aos="fade-up">
          <div className="w-full sm:w-1/2 relative">
            <input
              type="text"
              placeholder="Search toys..."
              className="input input-bordered w-full pl-10 sm:pl-12 h-10 sm:h-12 rounded-xl focus:outline-indigo-500 shadow-sm"
              onChange={(e) => setSearchText(e.target.value)}
              value={searchText}
            />
            <svg
              className="w-5 h-5 sm:w-6 sm:h-6 absolute left-3 sm:left-4 top-2.5 sm:top-3 text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m2.1-5.4a7.5 7.5 0 11-15 0 7.5 7.5 0 0115 0z"
              />
            </svg>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
            <span className="font-semibold text-sm sm:text-base">Sort by Price:</span>
            <select
              className="select select-bordered rounded-xl focus:outline-indigo-500 h-10 sm:h-12 w-full sm:w-auto"
              onChange={(e) => setSortOrder(e.target.value)}
              value={sortOrder}
            >
              <option value="asc">Low → High</option>
              <option value="desc">High → Low</option>
            </select>
          </div>
        </div>

        {displayToys.length === 0 ? (
          <div className="text-center text-gray-500 text-lg sm:text-xl py-16" data-aos="fade-up">
            No toys found.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {displayToys.map((toy, idx) => (
              <div
                key={toy.toyId}
                className="bg-white rounded-3xl shadow-xl overflow-hidden transition-transform hover:-translate-y-2 hover:shadow-2xl flex flex-col"
                data-aos="zoom-in"
                data-aos-delay={idx * 100}
              >
                <img
                  src={toy.pictureURL}
                  alt={toy.toyName}
                  className="w-full h-52 sm:h-60 md:h-64 object-cover"
                />
                <div className="p-4 sm:p-6 flex flex-col flex-1">
                  <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">{toy.toyName}</h3>
                  <p className="text-gray-600 mb-2 sm:mb-4 line-clamp-3 text-sm sm:text-base">{toy.description}</p>
                  <div className="mt-auto flex justify-between items-center text-sm sm:text-base">
                    <span className="font-semibold text-indigo-600">${toy.price}</span>
                    <span className="text-yellow-500 font-semibold">{toy.rating} ★</span>
                  </div>
                  <Link
                    to={`/toy/${toy.toyId}`}
                    className="mt-3 sm:mt-4 btn btn-primary w-full py-2 sm:py-3 text-sm sm:text-base"
                  >
                    See More
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AllToys;
