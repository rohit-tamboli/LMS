import React from "react";
import { Link } from "react-router-dom";
import { Star, Search } from "lucide-react";

const Home: React.FC = () => {
  const courses = [
    {
      id: 1,
      title: "Build Text to image SaaS App in React JS",
      author: "Richard James",
      rating: 4.5,
      reviews: 122,
      price: 10.99,
      image: "https://placehold.co/600x400?text=React+SaaS",
      category: "Web Development",
    },
    {
      id: 2,
      title: "React Router Complete Course in One Video",
      author: "Richard James",
      rating: 4.5,
      reviews: 122,
      price: 10.99,
      image: "https://placehold.co/600x400?text=React+Router",
      category: "Web Development",
    },
    {
      id: 3,
      title: "Build AI BG Removal SaaS App in React JS",
      author: "Richard James",
      rating: 4.5,
      reviews: 122,
      price: 10.99,
      image: "https://placehold.co/600x400?text=AI+App",
      category: "Web Development",
    },
    {
      id: 4,
      title: "Build Full Stack E-Commerce App in React JS",
      author: "Richard James",
      rating: 4.5,
      reviews: 122,
      price: 10.99,
      image: "https://placehold.co/600x400?text=E-Commerce",
      category: "Web Development",
    },
  ];

  const testimonials = [
    {
      id: 1,
      text: "I've been using Edemy for nearly two years, primarily for Instagram, and it has been incredibly user-friendly, making my work much easier.",
      author: "Donald Jackman",
      role: "SWE 1 @ Amazon",
      image: "https://placehold.co/100x100?text=DJ",
    },
    {
      id: 2,
      text: "I've been using Edemy for nearly two years, primarily for Instagram, and it has been incredibly user-friendly, making my work much easier.",
      author: "Richard Nelson",
      role: "SWE 2 @ Samsung",
      image: "https://placehold.co/100x100?text=RN",
    },
    {
      id: 3,
      text: "I've been using Edemy for nearly two years, primarily for Instagram, and it has been incredibly user-friendly, making my work much easier.",
      author: "James Washington",
      role: "SWE 2 @ Google",
      image: "https://placehold.co/100x100?text=JW",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-20">
              <div className="sm:text-center lg:text-center">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Learn from the best</span>{" "}
                  <span className="block text-[#5052EA] xl:inline">
                    instructors
                  </span>
                </h1>
                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl ">
                  We bring together world-class instructors, interactive
                  content, and a supportive community to help you achieve your
                  personal and professional goals.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-center">
                  <div className="rounded-md shadow">
                    <div className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-[#5052EA] hover:bg-[#3a3ccf] md:py-4 md:text-lg md:px-10">
                      Get started
                    </div>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <div className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-[#5052EA] bg-blue-100 hover:bg-blue-200 md:py-4 md:text-lg md:px-10">
                      Learn more
                    </div>
                  </div>
                </div>

                {/* Search Box in Hero */}
                <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-center ">
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className="focus:ring-[#5052EA] focus:border-[#5052EA] block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-3"
                      placeholder="Search for courses"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center">
                      <button className="h-full px-4 py-2 bg-[#5052EA] text-white rounded-r-md hover:bg-[#3a3ccf]">
                        Search
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>

        <div className=" bg-gray-50 flex items-center justify-center">
          <img
            className="h-56 w-full object-cover sm:h-72 md:h-96 "
            src="https://placehold.co/800x600?text=Learning+Platform"
            alt="Student learning"
          />
        </div>
      </section>

      {/* Trusted By Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-base font-semibold text-gray-500 tracking-wider uppercase">
            Trusted by learners from
          </p>
          <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-5 lg:grid-cols-5">
            <div className="col-span-1 flex justify-center md:col-span-1">
              <span className="text-2xl font-bold text-gray-400">
                Microsoft
              </span>
            </div>
            <div className="col-span-1 flex justify-center md:col-span-1">
              <span className="text-2xl font-bold text-gray-400">Walmart</span>
            </div>
            <div className="col-span-1 flex justify-center md:col-span-1">
              <span className="text-2xl font-bold text-gray-400">
                Accenture
              </span>
            </div>
            <div className="col-span-1 flex justify-center md:col-span-1">
              <span className="text-2xl font-bold text-gray-400">PayPal</span>
            </div>
            <div className="col-span-1 flex justify-center md:col-span-1">
              <span className="text-2xl font-bold text-gray-400">Adobe</span>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Discover our top-rated courses
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              From coding and design to business and wellness, our courses are
              crafted to deliver results.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {courses.map((course) => (
              <Link
                key={course.id}
                to={`/course/₹{course.id}`}
                className="group"
              >
                <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-shadow">
                  <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="object-cover w-full h-48"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900 group-hover:text-[#5052EA] line-clamp-2 h-14">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {course.author}
                    </p>
                    <div className="flex items-center mt-2">
                      <span className="text-yellow-400 font-bold mr-1">
                        {course.rating}
                      </span>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            fill={
                              i < Math.floor(course.rating)
                                ? "currentColor"
                                : "none"
                            }
                          />
                        ))}
                      </div>
                      <span className="text-gray-400 text-xs ml-2">
                        ({course.reviews})
                      </span>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="text-xl font-bold text-gray-900">
                        ₹{course.price}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/courses"
              className="inline-flex items-center px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              Show all courses
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Testimonials
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Hear from our learners as they share their journeys of
              transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white p-6 rounded-lg shadow-sm border border-gray-100"
              >
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center">
                  <img
                    className="h-10 w-10 rounded-full"
                    src={testimonial.image}
                    alt={testimonial.author}
                  />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">
                      {testimonial.author}
                    </p>
                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#5052EA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl mb-4">
            Learn anything, anytime, anywhere
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Empower your future with the courses designed to fit your choice.
          </p>
          <button className="bg-white text-[#5052EA] px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
            Get Started
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
