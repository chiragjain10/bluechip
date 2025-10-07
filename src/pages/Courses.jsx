import React from 'react';
import CoursesSection from '../components/Courses/CoursesSection';
import { Helmet } from 'react-helmet';


const Courses = () => {
  return (
    <>
      <Helmet>
        <title>IT Courses in Indore | Python, Data Analytics, Data Science, AI</title>
        <meta name="description" content="Explore top IT courses in Indore at Bluechip: Python, Data Analytics, Data Science, AI, Full Stack, Flutter, and Digital Marketing with live projects." />
        <link rel="canonical" href="https://yourdomain.com/courses" />

        <script type="application/ld+json">{`
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "name": "Courses offered at Bluechip Computer Center",
      "itemListElement": [
        {
          "@type": "Course",
          "name": "Python Coaching in Indore",
          "url": "https://yourdomain.com/courses/python-coaching-indore"
        },
        {
          "@type": "Course",
          "name": "Data Science Course in Indore",
          "url": "https://yourdomain.com/courses/data-science-indore"
        },
        {
          "@type": "Course",
          "name": "Data Analytics Coaching in Indore",
          "url": "https://yourdomain.com/courses/data-analytics-indore"
        }
      ]
    }
  `}</script>
      </Helmet>

      <div className="pt-28 container" data-aos="fade-up" data-aos-duration="800">
        <h1 className="text-4xl font-bold mb-6" data-aos="fade-up" data-aos-delay="50">All Courses</h1>
        <p className="text-gray-600 mb-10 max-w-3xl" data-aos="fade-up" data-aos-delay="100">Explore our career-oriented programs designed with industry experts, covering Python, AI, Data Science, Web Development, Digital Marketing, Cyber Security, and more.</p>
        <CoursesSection />
      </div></>
  );
};

export default Courses;
