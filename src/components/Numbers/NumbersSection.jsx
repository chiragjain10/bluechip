import React, { useState, useEffect } from 'react';
import CountUp from 'react-countup';
import { FaUserGraduate, FaBriefcase, FaChalkboardTeacher, FaLaptopCode } from 'react-icons/fa';
import { useEnrollmentModal } from '../common/EnrollmentModalContext';

const NumbersSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);
  const { openModal } = useEnrollmentModal();

  useEffect(() => {
    const handleScroll = () => {
      const element = document.getElementById('numbers-section');
      if (element && !hasAnimated) {
        const rect = element.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight - 100 && rect.bottom >= 0;
        if (isInView) {
          setIsVisible(true);
          setHasAnimated(true);
          window.removeEventListener('scroll', handleScroll);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on initial render

    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasAnimated]);

  const stats = [
    {
      icon: <FaUserGraduate className="text-4xl mb-4 text-primary-600" />,
      number: 10000,
      suffix: '+',
      label: 'Students Trained',
      duration: 3
    },
    {
      icon: <FaBriefcase className="text-4xl mb-4 text-yellow-500" />,
      number: 5000,
      suffix: '+',
      label: 'Successful Placements',
      duration: 3
    },
    {
      icon: <FaChalkboardTeacher className="text-4xl mb-4 text-green-500" />,
      number: 50,
      suffix: '+',
      label: 'Expert Trainers',
      duration: 2
    },
    {
      icon: <FaLaptopCode className="text-4xl mb-4 text-purple-500" />,
      number: 25,
      suffix: '+',
      label: 'Years of Excellence',
      duration: 2
    }
  ];

  return (
    <section id="numbers-section" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-primary-600 font-semibold">Our Achievements</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2">By The Numbers</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className="bg-white p-8 rounded-xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="flex justify-center">
                {stat.icon}
              </div>
              <div className="mt-4">
                <h3 className="text-4xl font-bold text-gray-900 mb-2">
                  {isVisible ? (
                    <CountUp 
                      end={stat.number} 
                      duration={stat.duration} 
                      separator="," 
                      className="inline-block"
                    />
                  ) : '0'}
                  {stat.suffix}
                </h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-8 md:p-12 text-white">
            <div className="md:w-2/3 mb-6 md:mb-0 md:pr-8">
              <h3 className="text-2xl md:text-3xl font-bold mb-3" style={{color:'#fff'}}>Ready to start your learning journey?</h3>
              <p className="text-primary-100">Join thousands of students who have transformed their careers with our industry-relevant courses.</p>
            </div>
            <div className="flex justify-center mt-3">
              <button
                onClick={() => openModal('General Inquiry')}
                className="bg-white text-primary-700 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors duration-300 transform hover:scale-105"
              >
                Enroll Now
              </button>
            </div>
          </div>
        </div>
    </section>
  );
};

export default NumbersSection;
