import { useContext } from 'react';
import { AuthContext } from '../Contexts/AuthContext';
import { FaUsers, FaCalendarAlt, FaStar } from 'react-icons/fa';

const Community = () => {
  const { user } = useContext(AuthContext);

  const features = [
    {
      icon: <FaUsers className="text-indigo-600 text-5xl mb-6 mx-auto" />,
      title: 'Discussion Forums',
      description: 'Engage in meaningful conversations, ask questions, and share your experience with educational toys.',
    },
    {
      icon: <FaCalendarAlt className="text-yellow-500 text-5xl mb-6 mx-auto" />,
      title: 'Upcoming Events',
      description: 'Stay updated with local toy fairs, workshops, and meetups for kids and parents.',
    },
    {
      icon: <FaStar className="text-red-500 text-5xl mb-6 mx-auto" />,
      title: 'Seller Spotlight',
      description: 'Discover featured sellers and learn about their creative stories and unique toy collections.',
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      
      <section className="bg-indigo-50 py-32 px-4 text-center rounded-b-3xl shadow-md">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
          Welcome to the <span className="text-indigo-600">ToyTopia Community</span>
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-gray-700">
          Hi, <span className="font-bold">{user?.displayName || 'Member'}</span>! Connect with parents, toy enthusiasts, and local sellers in our vibrant community space.
        </p>
      </section>

      <section className="py-28 px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-20">
          Explore <span className="text-indigo-600">Community Features</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-12 hover:shadow-2xl transform hover:-translate-y-6 transition-all border border-gray-100"
            >
              {feature.icon}
              <h3 className="text-3xl font-bold mb-4 text-center">{feature.title}</h3>
              <p className="text-gray-700 text-center text-lg">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-28 px-4 text-center bg-indigo-600 text-white rounded-t-3xl shadow-inner">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Join <span className="text-yellow-400">Our Community</span>
        </h2>
        <p className="max-w-2xl mx-auto mb-10 text-lg md:text-xl">
          Be a part of ToyTopia! Share, learn, and enjoy the joy of toys with fellow parents and enthusiasts.
        </p>
        <a
          href="/register"
          className="inline-block bg-yellow-400 hover:bg-yellow-500 text-indigo-900 font-semibold px-12 py-4 rounded-2xl shadow-lg transition-all"
        >
          Get Started
        </a>
      </section>
    </div>
  );
};

export default Community;
