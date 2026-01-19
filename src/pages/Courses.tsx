import React from 'react';
import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';

const Courses: React.FC = () => {
  const courses = [
    {
      id: 1,
      title: "Build Text to image SaaS App in React JS",
      author: "Richard James",
      rating: 4.5,
      reviews: 122,
      price: 10.99,
      image: "https://placehold.co/600x400?text=React+SaaS",
      category: "Web Development"
    },
    {
      id: 2,
      title: "React Router Complete Course in One Video",
      author: "Richard James",
      rating: 4.5,
      reviews: 122,
      price: 10.99,
      image: "https://placehold.co/600x400?text=React+Router",
      category: "Web Development"
    },
    {
      id: 3,
      title: "Build AI BG Removal SaaS App in React JS",
      author: "Richard James",
      rating: 4.5,
      reviews: 122,
      price: 10.99,
      image: "https://placehold.co/600x400?text=AI+App",
      category: "Web Development"
    },
    {
      id: 4,
      title: "Build Full Stack E-Commerce App in React JS",
      author: "Richard James",
      rating: 4.5,
      reviews: 122,
      price: 10.99,
      image: "https://placehold.co/600x400?text=E-Commerce",
      category: "Web Development"
    },
    {
      id: 5,
      title: "The Complete 2024 Web Development Bootcamp",
      author: "Dr. Angela Yu",
      rating: 4.8,
      reviews: 345,
      price: 12.99,
      image: "https://placehold.co/600x400?text=Web+Bootcamp",
      category: "Web Development"
    },
    {
      id: 6,
      title: "Machine Learning A-Z: AI, Python & R + ChatGPT",
      author: "Kirill Eremenko",
      rating: 4.6,
      reviews: 890,
      price: 14.99,
      image: "https://placehold.co/600x400?text=Machine+Learning",
      category: "Data Science"
    },
    {
      id: 7,
      title: "Ultimate AWS Certified Solutions Architect Associate",
      author: "Stephane Maarek",
      rating: 4.7,
      reviews: 560,
      price: 11.99,
      image: "https://placehold.co/600x400?text=AWS",
      category: "Cloud Computing"
    },
    {
      id: 8,
      title: "Complete Python Bootcamp: Go from zero to hero in Python 3",
      author: "Jose Portilla",
      rating: 4.6,
      reviews: 1200,
      price: 9.99,
      image: "https://placehold.co/600x400?text=Python",
      category: "Programming"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">All Courses</h1>
            <nav className="flex text-sm text-gray-500 mt-2">
              <Link to="/" className="hover:text-[#5052EA]">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">Course List</span>
            </nav>
          </div>
          
          <div className="mt-4 md:mt-0 flex gap-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Search courses..." 
                className="pl-4 pr-10 py-2 border border-gray-300 rounded-md focus:ring-[#5052EA] focus:border-[#5052EA]"
              />
              <button className="absolute right-0 top-0 h-full px-3 text-gray-500 hover:text-[#5052EA]">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => (
            <Link key={course.id} to={`/course/₹{course.id}`} className="group">
              <div className="bg-white rounded-lg shadow-sm overflow-hidden border border-gray-200 hover:shadow-md transition-shadow h-full flex flex-col">
                <div className="aspect-w-16 aspect-h-9 bg-gray-200 relative">
                  <img src={course.image} alt={course.title} className="object-cover w-full h-48" />
                  <div className="absolute top-2 right-2 bg-white px-2 py-1 rounded text-xs font-bold text-gray-700 shadow-sm">
                    {course.category}
                  </div>
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <h3 className="text-lg font-semibold text-gray-900 group-hover:text-[#5052EA] line-clamp-2 mb-2">
                    {course.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-auto">{course.author}</p>
                  <div className="flex items-center mt-3 mb-3">
                    <span className="text-yellow-400 font-bold mr-1">{course.rating}</span>
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < Math.floor(course.rating) ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <span className="text-gray-400 text-xs ml-2">({course.reviews})</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <span className="text-xl font-bold text-gray-900">₹{course.price}</span>
                    <span className="text-xs font-medium text-[#5052EA] bg-blue-50 px-2 py-1 rounded">Best Seller</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <button className="px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
            Load more courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default Courses;
