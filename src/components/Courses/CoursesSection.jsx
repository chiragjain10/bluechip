import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaChartLine, FaMobileAlt, FaShieldAlt, FaLanguage, FaGraduationCap } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const CoursesSection = ({ limit = 0 }) => {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', name: 'All Courses', icon: <FaGraduationCap className="mr-2" /> },
    { id: 'programming', name: 'Programming', icon: <FaLaptopCode className="mr-2" /> },
    { id: 'data-science', name: 'Data Science', icon: <FaChartLine className="mr-2" /> },
    { id: 'web-dev', name: 'Web Development', icon: <FaMobileAlt className="mr-2" /> },
    { id: 'cyber-security', name: 'Cyber Security', icon: <FaShieldAlt className="mr-2" /> },
    { id: 'computer', name: 'Computer', icon: <FaShieldAlt className="mr-2" /> },
    { id: 'language', name: 'Language', icon: <FaLanguage className="mr-2" /> },
  ];

  const courses = [
    {
      id: 1,
      title: 'Python Programming',
      description: 'Master Python from basics to advanced concepts with hands-on projects.',
      duration: '3 Months',
      level: 'Beginner',
      category: 'programming',
      rating: 4.8,
      students: 1250,
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    },
    {
      id: 2,
      title: 'Data Science with Python',
      description: 'Learn data analysis, visualization, and machine learning with Python.',
      duration: '6 Months',
      level: 'Intermediate',
      category: 'data-science',
      rating: 4.9,
      students: 980,
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    },
    {
      id: 3,
      title: 'Full Stack Web Development',
      description: 'Become a full-stack developer with MERN stack (MongoDB, Express, React, Node.js).',
      duration: '6 Months',
      level: 'Beginner',
      category: 'web-dev',
      rating: 4.7,
      students: 1560,
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1472&q=80',
    },
    {
      id: 4,
      title: 'Ethical Hacking',
      description: 'Learn ethical hacking and penetration testing from scratch.',
      duration: '4 Months',
      level: 'Advanced',
      category: 'cyber-security',
      rating: 4.9,
      students: 780,
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    },
    {
      id: 5,
      title: 'Spoken English',
      description: 'Improve your English speaking, listening, and communication skills.',
      duration: '3 Months',
      level: 'All Levels',
      category: 'language',
      rating: 4.6,
      students: 2300,
      image: 'https://images.unsplash.com/photo-1754407050892-98589c2efe3d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 6,
      title: 'Artificial Intelligence',
      description: 'Dive into AI, machine learning, and deep learning concepts and applications.',
      duration: '6 Months',
      level: 'Advanced',
      category: 'data-science',
      rating: 4.9,
      students: 650,
      image: 'https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?q=80&w=996&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 7,
      title: 'MS Office',
      description: 'Learn MS Word, Excel, and PowerPoint with practical business applications.',
      duration: '2 Months',
      level: 'Beginner',
      category: 'computer',
      rating: 4.7,
      students: 1800,
      image: 'https://images.unsplash.com/photo-1658203897339-0b8c64a42fba?q=80&w=1162&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 8,
      title: 'Basic Computer',
      description: 'Start from scratch and learn the fundamentals of computer usage and internet.',
      duration: '2 Months',
      level: 'Beginner',
      category: 'computer',
      rating: 4.6,
      students: 2100,
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
    },
    {
      id: 9,
      title: 'Tally with Taxation',
      description: 'Master Tally ERP with GST, payroll, and taxation for real-world accounting.',
      duration: '3 Months',
      level: 'Intermediate',
      category: 'computer',
      rating: 4.8,
      students: 1450,
      image: 'https://www.smartsight.in/wp-content/uploads/2020/03/Tally-ERP-9.jpg',
    },
    {
      id: 10,
      title: 'Python for 8th Class',
      description: 'Learn Python in a fun and simple way with projects designed for school students.',
      duration: '3 Months',
      level: 'Beginner',
      category: 'programming',
      rating: 4.8,
      students: 900,
      image: 'https://images.unsplash.com/photo-1649180556628-9ba704115795?q=80&w=1162&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 11,
      title: 'Python for College Students',
      description: 'Advanced Python course designed to help college students build academic and real projects.',
      duration: '4 Months',
      level: 'Intermediate',
      category: 'programming',
      rating: 4.8,
      students: 1200,
      image: 'https://plus.unsplash.com/premium_photo-1678565999332-1cde462f7b24?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 12,
      title: 'Python with DSA',
      description: 'Master Python with Data Structures and Algorithms for placements and coding interviews.',
      duration: '5 Months',
      level: 'Intermediate to Advanced',
      category: 'programming',
      rating: 4.9,
      students: 1100,
      image: 'https://www.raystec.com/assets/img/rays/dsa-str.png',
    },
    {
      id: 13,
      title: 'C++ with DSA',
      description: 'Learn C++ programming and Data Structures to prepare for competitive coding and placements.',
      duration: '5 Months',
      level: 'Intermediate to Advanced',
      category: 'programming',
      rating: 4.9,
      students: 1050,
      image: 'https://miro.medium.com/1*sry4hlaNn4c3JUFNu4uSBQ.png',
    },
  ];


  const filteredCourses = activeTab === 'all'
    ? courses
    : courses.filter(course => course.category === activeTab);

  const displayedCourses = limit > 0 ? filteredCourses.slice(0, 3) : filteredCourses;

  return (
    <div className="w-full">
      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveTab(category.id)}
            className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeTab === category.id
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
          >
            {category.icon} {category.name}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedCourses.map((course, index) => (
          <motion.div
            key={course.id}
            className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={course.image}
                alt={course.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
              <div className="absolute top-4 right-4 bg-primary-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
                {course.level}
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-xl font-bold text-gray-900">{course.title}</h3>
                <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2.5 py-0.5 rounded">
                  {course.duration}
                </span>
              </div>
              <p className="text-gray-600 mb-4">{course.description}</p>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center">
                  <div className="flex items-center text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(course.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="text-gray-600 text-sm ml-2">{course.rating}</span>
                  </div>
                </div>
                <span className="text-sm text-gray-500">{course.students}+ students</span>
              </div>

              <div className="flex justify-end items-center pt-4 border-t border-gray-100">
                <Link
                  to={`/courses/${course.id}`}
                  className="text-primary-600 hover:text-primary-800 font-medium flex items-center"
                >
                  Learn More
                  <svg
                    className="w-4 h-4 ml-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    ></path>
                  </svg>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CoursesSection;
