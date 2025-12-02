import { useContext } from "react";
import { AuthContext } from "../../Contexts/AuthContext";
import Swal from "sweetalert2";

const ContactUs = () => {
  const { user } = useContext(AuthContext);

  const handleSendMessage = (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const subject = form.subject.value;
    const message = form.message.value;

    Swal.fire({
      position: "center",
      icon: "success",
      title: "Your Message Has Been Submited",
      showConfirmButton: false,
      timer: 1500,
    });

    form.reset()
  };

  return (
    <div className="bg-gray-50 py-10 md:py-10 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 mb-4">
            Get in <span className="text-indigo-600">Touch</span>
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Have questions about our toys? We'd love to hear from you. Send us a
            message and we'll respond as soon as possible.
          </p>
          <div className="w-20 h-1 bg-indigo-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-0 bg-white rounded-2xl shadow-2xl overflow-hidden max-w-6xl mx-auto">
          <div className="lg:w-5/12 bg-indigo-600 text-white p-10 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500 rounded-full opacity-50"></div>
            <div className="absolute top-10 right-10 w-20 h-20 bg-indigo-500 rounded-full opacity-50"></div>

            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
              <p className="text-indigo-100 mb-8">
                Fill up the form and our Team will get back to you within 24
                hours.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-indigo-100 text-sm">+880 1908716502</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-indigo-100 text-sm">
                      mdnirob30k@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="font-semibold">Location</p>
                    <p className="text-indigo-100 text-sm">
                      Rajshahi , Bangladesh
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-7/12 p-10 bg-white">
            <form onSubmit={handleSendMessage} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input
                  type="text"
                  name="name"
                  defaultValue={user?.displayName || ""}
                  placeholder="Your Name"
                  className="input input-bordered w-full focus:outline-none focus:border-indigo-600 bg-gray-50"
                  required
                />
                <input
                  type="email"
                  name="email"
                  defaultValue={user?.email || ""}
                  placeholder="Your Email"
                  className="input input-bordered w-full focus:outline-none focus:border-indigo-600 bg-gray-50"
                  required
                />
              </div>
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                className="input input-bordered w-full focus:outline-none focus:border-indigo-600 bg-gray-50"
                required
              />
              <textarea
                name="message"
                placeholder="Write your message here..."
                className="textarea textarea-bordered h-32 w-full focus:outline-none focus:border-indigo-600 bg-gray-50"
                required
              ></textarea>
          
                <button
                type="submit"
                className="btn w-full bg-indigo-600 hover:bg-indigo-700 text-white border-none px-8 "
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
