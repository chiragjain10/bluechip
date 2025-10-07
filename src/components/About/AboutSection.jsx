import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaUserTie, FaAward, FaUsers } from 'react-icons/fa';

const AboutSection = () => {
  const stats = [
    { icon: <FaGraduationCap className="text-3xl" />, number: '10,000+', label: 'Students Trained' },
    { icon: <FaUserTie className="text-3xl" />, number: '5,000+', label: 'Placements' },
    { icon: <FaAward className="text-3xl" />, number: '25+', label: 'Years Experience' },
    { icon: <FaUsers className="text-3xl" />, number: '50+', label: 'Expert Trainers' },
  ];

  const features = [
    'Industry Expert Trainers',
    'Practical Hands-on Training',
    '100% Job Placement Assistance',
    'Affordable Fees with EMI Options',
    'Flexible Batch Timings',
    'Certified Courses',
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center">
          {/* Image Section */}
          <div className="lg:w-1/2 mb-12 lg:mb-0 lg:pr-10" data-aos="fade-right">
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
                  alt="BlueChip Computer Institute"
                  className="w-full h-auto rounded-2xl transform hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary-600 rounded-2xl -z-10"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-yellow-400 rounded-2xl -z-10"></div>
              
              {/* Experience Badge */}
              <div className="absolute -bottom-6 right-10 bg-white p-4 rounded-xl shadow-lg flex items-center" data-aos="fade-up" data-aos-delay="300">
                <div className="bg-primary-100 p-3 rounded-lg mr-4">
                  <FaAward className="text-4xl text-primary-600" />
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-gray-900">25+</h4>
                  <p className="text-gray-600 text-sm">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="lg:w-1/2 lg:pl-10" data-aos="fade-left">
            <span className="inline-block text-primary-600 font-semibold mb-4">About Us</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Empowering Careers Since 1999</h2>
            <p className="text-gray-600 mb-6">
              BlueChip Computer and Spoken English Institute has been a trusted name in the field of IT education for more than two decades. 
              Our mission is to bridge the gap between academic knowledge and real-world industry requirements.
            </p>
            <p className="text-gray-600 mb-8">
              We focus on <span className="font-semibold text-gray-800">hands-on learning, updated curriculum, and personalized mentoring</span> that empower students to achieve their career goals. 
              Our institute offers a wide range of programs in Python, Artificial Intelligence, Data Analytics, Digital Marketing, Web Development, and Spoken English.
            </p>
            
            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <div className="bg-primary-100 p-1 rounded-full mr-3 mt-1">
                    <div className="w-1.5 h-1.5 bg-primary-600 rounded-full"></div>
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  className="text-center p-4 bg-gray-50 rounded-xl hover:bg-primary-50 transition-colors"
                  whileHover={{ y: -5 }}
                >
                  <div className="text-primary-600 flex justify-center mb-2">
                    {stat.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{stat.number}</h3>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
