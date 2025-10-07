import React from 'react';
import AboutSection from '../components/About/AboutSection';
import { Helmet } from "react-helmet";

const About = () => {
  return (
    <div className="pt-28" data-aos="fade-up" data-aos-duration="800">
      <Helmet>
        <title>About Bluechip Computer Center | Leading IT Institute in Indore</title>
        <meta name="description" content="Learn more about Bluechip Computer Center, Indore's trusted IT training institute with 20+ years of expertise in Data Science, AI, Python, and Full Stack courses." />
        <link rel="canonical" href="https://yourdomain.com/about" />

        <script type="application/ld+json">{`
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "name": "About Bluechip Computer Center",
      "description": "Bluechip Computer Center provides IT training in Indore including Data Science, AI, Python, Full Stack Development, and Digital Marketing."
    }
  `}</script>
      </Helmet>
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <h1 className="text-4xl font-bold mb-6">About Us</h1>
        <p className="text-gray-600 max-w-3xl">
          Blue Chip Computer and Spoken English Institute has been a trusted name for 25+ years. We bridge the gap between academics and industry by providing practical, project-based learning.
        </p>
      </div>
      <AboutSection />
    </div>
  );
};

export default About;
