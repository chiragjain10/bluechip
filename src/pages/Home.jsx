import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Helmet } from "react-helmet";

// Import components
import Hero from '../components/Hero/Hero';
import AboutSection from '../components/About/AboutSection';
import NumbersSection from '../components/Numbers/NumbersSection';
import CoursesSection from '../components/Courses/CoursesSection';
import Testimonials from '../components/Testimonials/Testimonials';
import CTA from '../components/common/CTA';
import BlogSection from '../components/Blog/BlogSection';

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <div className="overflow-hidden">
      <Helmet>
        <title>Bluechip Computer Center Indore | IT & Data Science Courses</title>
        <meta name="description" content="Join Bluechip Computer Center, Indore for Python, Data Analytics, Data Science, AI, Full Stack Development, and Digital Marketing courses with live projects." />
        <link rel="canonical" href="https://yourdomain.com/" />
        <meta name="robots" content="index, follow" />

        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "name": "Bluechip Computer Center",
            "url": "https://yourdomain.com",
            "logo": "https://yourdomain.com/logo.png",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Your Street Address",
              "addressLocality": "Indore",
              "postalCode": "452009",
              "addressRegion": "Madhya Pradesh",
              "addressCountry": "India"
            },
            "sameAs": [
              "https://facebook.com/bluechip",
              "https://instagram.com/bluechip"
            ]
          }
        `}
        </script>
      </Helmet>

      {/* Hero Section */}
      <Hero />

      {/* Featured Courses */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <span className="text-primary-600 font-semibold">Our Courses</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">Popular Courses</h2>
            <div className="w-20 h-1 bg-primary-600 mx-auto"></div>
          </div>
          <CoursesSection limit={4} />
          <div className="text-center mt-10">
            <Link
              to="/courses"
              className="inline-block bg-primary-600 text-white hover:text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors"
            >
              View All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Numbers Section */}
      <NumbersSection />

      {/* About Section */}
      <AboutSection />

      {/* Testimonials */}
      <Testimonials />

      {/* Blog Section */}
      <BlogSection />

      {/* CTA Section */}
      <CTA
        title="Ready to start your journey?"
        description="Join thousands of students who have transformed their careers with our industry-relevant courses."
        buttonText="Enroll Now"
        interest="General Inquiry"
      />
    </div>
  );
};

export default Home;
