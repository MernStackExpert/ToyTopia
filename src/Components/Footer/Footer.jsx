import React from "react";
import { Link } from "react-router";
import { FaLinkedin, FaGithub, FaFacebook } from "react-icons/fa";

const Footer = () => {
  return (
    <footer
      className="bg-gray-100 text-gray-800 p-10 mt-16 shadow-inner"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {/* Logo & Description */}
        <div className="flex flex-col gap-2">
          <img className="w-35" src="/toytopiaimg.png" alt="Logo" />

          <p className="text-gray-600 text-sm">
            Your Local Toy Marketplace.
            <br />© 2025 ToyTopia. All rights reserved.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h6 className="font-semibold mb-2 text-gray-700">Quick Links</h6>
          <ul className="space-y-1">
            <li>
              <Link
                to="/"
                className="link link-hover hover:text-indigo-600 transition"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/community"
                className="link link-hover hover:text-indigo-600 transition"
              >
                Community
              </Link>
            </li>
            <li>
              <Link
                to="/all-toys"
                className="link link-hover hover:text-indigo-600 transition"
              >
                All Toys
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h6 className="font-semibold mb-2 text-gray-700">Connect With Me</h6>
          <div className="flex space-x-4 mt-2 text-2xl text-gray-700">
            <a
              href="https://www.linkedin.com/in/mdnirobsarkar/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700 transition"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/MernStackExpert"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black transition"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.facebook.com/MernStackExpert"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition"
            >
              <FaFacebook />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
