import React from 'react';
import { useParams } from 'react-router-dom';
import { Star, Clock, BookOpen, PlayCircle, CheckCircle, Globe, Award, FileText } from 'lucide-react';

const CourseDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  // Mock data - in a real app, fetch based on ID
  const course = {
    id: id,
    title: "Master MERN Stack by building a Full Stack AI Text to Image SaaS App",
    subtitle: "Build Text to image SaaS App in React JS, Mongodb, Node js, Express js and Stripe Payment",
    author: "Richard James",
    rating: 4.5,
    reviews: 122,
    students: 21,
    price: 10.99,
    originalPrice: 19.99,
    discount: "50% off",
    lastUpdated: "11/2024",
    language: "English",
    image: "https://placehold.co/800x450?text=MERN+Stack+Course",
    description: "JavaScript is currently the most popular programming language in the world. If you are an aspiring web developer or full stack developer, JavaScript is a must to learn. It also helps you to get high-paying jobs all over the world. This is the most comprehensive and in-depth JavaScript course with 30 JavaScript projects.",
    whatYouWillLearn: [
      "Tailwind Setup",
      "Payment Integration",
      "Backend Project",
      "Frontend Project",
      "Project Deployment",
      "Authentication"
    ],
    content: [
      { title: "Project Introduction", lectures: 3, duration: "45m" },
      { title: "Project Setup and configuration", lectures: 4, duration: "45m" },
      { title: "Authentication Implementation", lectures: 5, duration: "1h 10m" },
      { title: "Frontend Development", lectures: 8, duration: "2h 30m" },
      { title: "Backend API Development", lectures: 6, duration: "1h 45m" }
    ]
  };

  return (
    <div className="bg-white min-h-screen pb-12">
      {/* Header Section */}
      <div className="bg-[#1C1D1F] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:w-2/3">
            <div className="flex items-center gap-2 text-[#CEC0FC] text-sm font-medium mb-4">
              <span>Development</span>
              <span>{'>'}</span>
              <span>Web Development</span>
              <span>{'>'}</span>
              <span>React</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              {course.title}
            </h1>
            <p className="text-lg text-gray-300 mb-6">
              {course.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-6 text-sm">
              <span className="bg-[#ECEB98] text-[#3D3C0A] px-2 py-1 font-bold text-xs rounded-sm">Bestseller</span>
              <div className="flex items-center text-[#E59819]">
                <span className="font-bold mr-1">{course.rating}</span>
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(course.rating) ? "currentColor" : "none"} />
                  ))}
                </div>
              </div>
              <span className="text-[#C0C4FC] underline">({course.reviews} ratings)</span>
              <span className="text-white">{course.students} students</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-white">
              <span>Created by <a href="#" className="text-[#C0C4FC] underline hover:text-white">{course.author}</a></span>
              <div className="flex items-center gap-1">
                <Globe size={14} />
                <span>{course.language}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="lg:grid lg:grid-cols-3 lg:gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* What you'll learn */}
            <div className="border border-gray-300 p-6 rounded-lg mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">What you'll learn</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {course.whatYouWillLearn.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-gray-900 mt-1 flex-shrink-0" size={16} />
                    <span className="text-gray-700 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Course Content */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Content</h2>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <span>22 sections</span> • <span>54 lectures</span> • <span>27h 25m total length</span>
              </div>
              <div className="border border-gray-200 rounded-lg divide-y divide-gray-200">
                {course.content.map((section, index) => (
                  <div key={index} className="bg-gray-50 p-4 flex justify-between items-center hover:bg-gray-100 cursor-pointer">
                    <div className="flex items-center gap-3">
                      <PlayCircle size={16} className="text-gray-500" />
                      <span className="font-medium text-gray-900">{section.title}</span>
                    </div>
                    <span className="text-sm text-gray-500">{section.lectures} lectures • {section.duration}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Description</h2>
              <div className="prose max-w-none text-gray-700">
                <p>{course.description}</p>
                <p className="mt-4">
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-white border border-gray-200 shadow-lg rounded-lg overflow-hidden">
              <div className="relative">
                <img src={course.image} alt={course.title} className="w-full h-48 object-cover" />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                  <PlayCircle size={64} className="text-white opacity-80 hover:opacity-100 cursor-pointer" />
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl font-bold text-gray-900">₹{course.price}</span>
                  <span className="text-lg text-gray-500 line-through">₹{course.originalPrice}</span>
                  <span className="text-sm font-medium text-gray-900">{course.discount}</span>
                </div>
                <div className="text-red-600 text-sm font-medium mb-4 flex items-center gap-1">
                  <Clock size={16} />
                  <span>5 days left at this price!</span>
                </div>
                <button className="w-full bg-[#5052EA] text-white font-bold py-3 px-4 rounded-md hover:bg-[#3a3ccf] mb-3 transition-colors">
                  Add to cart
                </button>
                <button className="w-full bg-white border border-gray-300 text-gray-900 font-bold py-3 px-4 rounded-md hover:bg-gray-50 mb-6 transition-colors">
                  Buy now
                </button>
                <p className="text-center text-xs text-gray-500 mb-4">30-Day Money-Back Guarantee</p>
                
                <div className="space-y-3">
                  <h4 className="font-bold text-gray-900 text-sm">This course includes:</h4>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <PlayCircle size={16} />
                    <span>30 hours on-demand video</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <FileText size={16} />
                    <span>5 articles</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <BookOpen size={16} />
                    <span>Downloadable resources</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Globe size={16} />
                    <span>Full lifetime access</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Award size={16} />
                    <span>Certificate of completion</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetails;
